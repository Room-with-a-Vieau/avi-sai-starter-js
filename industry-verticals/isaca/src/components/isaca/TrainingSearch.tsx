'use client';

import type { ChangeEvent, FormEvent, JSX } from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Field, RichText, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { useInfiniteSearch } from '@sitecore-content-sdk/nextjs/search';
import type { FacetRequest, SearchDocument } from '@sitecore-content-sdk/search';

// SitecoreAI Search over an indexed search source (here: an API crawler over the events feed).
// The `search` field holds the search source configuration written in Pages or by the
// Search Configuration Manager: { "searchIndex": "<index id>", "fieldsMapping": { ... } }.

interface TrainingSearchFields {
  Title?: Field<string>;
  Text?: Field<string>;
  search?: Field<string>;
}

export type TrainingSearchProps = {
  params: { [key: string]: string };
  fields: TrainingSearchFields;
};

type FieldsMapping = {
  title?: string;
  description?: string;
  images?: string;
  link?: string;
  type?: string;
  dates?: string;
};

type SearchConfig = { searchIndex?: string; fieldsMapping?: FieldsMapping };

type Result = {
  id: string;
  title: string;
  description: string;
  image: string;
  url: string;
  type: string;
  dates: string;
};

const PAGE_SIZE = 9;

const readConfig = (value?: string): SearchConfig => {
  const raw = value?.trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw) as SearchConfig;
  } catch {
    return {};
  }
};

const pick = (doc: SearchDocument, keys: Array<string | undefined>): string => {
  for (const key of keys) {
    if (!key) continue;
    const v = (doc as Record<string, unknown>)[key];
    if (typeof v === 'string' && v.trim()) return v.trim();
    if (Array.isArray(v) && typeof v[0] === 'string' && v[0].trim()) return v[0].trim();
  }
  return '';
};

const toResult = (doc: SearchDocument, m: FieldsMapping, i: number): Result => {
  const title = pick(doc, [m.title, 'title', 'name']);
  return {
    id: pick(doc, ['id', 'sc_item_id']) || `${title}-${i}`,
    title,
    description: pick(doc, [m.description, 'summary', 'description']),
    image: pick(doc, [m.images, 'image', 'image_url']),
    url: pick(doc, [m.link, 'url', 'link']),
    type: pick(doc, [m.type, 'type']),
    dates: pick(doc, [m.dates, 'dates']),
  };
};

const TrainingSearchView = ({
  props,
  client,
}: {
  props: TrainingSearchProps;
  client: boolean;
}): JSX.Element => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const id = props.params?.RenderingIdentifier;
  const styles = props.params?.styles || '';

  const config = useMemo(() => readConfig(f?.search?.value), [f?.search?.value]);
  const searchIndexId = config.searchIndex?.trim() || '';
  const mapping = useMemo(() => config.fieldsMapping ?? {}, [config.fieldsMapping]);

  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [facetName, setFacetName] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  // search as the visitor types (short debounce)
  useEffect(() => {
    const t = setTimeout(() => setQuery(input.trim()), 300);
    return () => clearTimeout(t);
  }, [input]);

  const facet = useMemo<FacetRequest>(
    () => ({
      all: true,
      ...(facetName && selected.length
        ? { fields: [{ name: facetName, filters: [{ operator: 'eq' as const, value: selected }] }] }
        : {}),
    }),
    [facetName, selected]
  );

  const { results, total, facets, loadMore, hasNextPage, isLoading, isLoadingMore, isError } =
    useInfiniteSearch<SearchDocument>({
      searchIndexId,
      query,
      pageSize: PAGE_SIZE,
      enabled: Boolean(searchIndexId),
      facet,
    });

  // filter chips: the mapped type facet, else the first facet the index returns
  const typeFacet = useMemo(
    () =>
      facets?.find((g) => g.name === mapping.type) ??
      facets?.find((g) => g.name === 'type') ??
      facets?.[0],
    [facets, mapping.type]
  );

  const items = useMemo(
    () => results.map((d, i) => toResult(d, mapping, i)),
    [results, mapping]
  );

  const onSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setQuery(input.trim());
    },
    [input]
  );

  const toggle = useCallback(
    (name: string, value: string) => {
      setFacetName(name);
      setSelected((prev) =>
        name !== facetName ? [value] : prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
      );
    },
    [facetName]
  );

  return (
    <div
      className={`component training-search ${client ? 'training-search--isaca' : ''} ${styles}`}
      id={id || undefined}
    >
      <div className="container">
        {(f?.Title?.value || isEditing) && (
          <Text tag="h2" className="training-search__title" field={f?.Title} />
        )}
        {(f?.Text?.value || isEditing) && (
          <RichText className="training-search__text" field={f?.Text} />
        )}

        <form className="training-search__form" role="search" onSubmit={onSubmit}>
          <input
            className="training-search__input"
            type="search"
            name="q"
            value={input}
            autoComplete="off"
            placeholder="Search training and events"
            aria-label="Search training and events"
            onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          />
          <button className="training-search__submit" type="submit">
            Search
          </button>
        </form>

        {!searchIndexId && (
          <p className="training-search__status">
            {isEditing
              ? 'Choose a search source for this component (its search field holds the index ID and field mapping).'
              : 'Search is not available right now.'}
          </p>
        )}

        {searchIndexId && (
          <>
            {typeFacet && typeFacet.value.length > 0 && (
              <div className="training-search__chips" aria-label="Filter by type">
                <button
                  type="button"
                  className={`training-search__chip ${selected.length === 0 ? 'is-active' : ''}`}
                  onClick={() => setSelected([])}
                >
                  All
                </button>
                {typeFacet.value.map((v) => {
                  const label = String(v.text);
                  const active = facetName === typeFacet.name && selected.includes(label);
                  return (
                    <button
                      key={label}
                      type="button"
                      className={`training-search__chip ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => toggle(typeFacet.name, label)}
                    >
                      {label} <span className="training-search__count">({v.count})</span>
                    </button>
                  );
                })}
              </div>
            )}

            <p className="training-search__status" aria-live="polite">
              {isError
                ? 'Search is not available right now.'
                : isLoading && items.length === 0
                  ? 'Searching…'
                  : `${total} result${total === 1 ? '' : 's'}${query ? ` for “${query}”` : ''}`}
            </p>

            <ul className="training-search__items">
              {items.map((r) => (
                <li key={r.id} className="training-search__card">
                  <a className="training-search__link" href={r.url || undefined}>
                    {r.image && (
                      <span className="training-search__media">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={r.image} alt="" loading="lazy" />
                      </span>
                    )}
                    <span className="training-search__body">
                      {r.type && <span className="training-search__eyebrow">{r.type}</span>}
                      <span className="training-search__card-title">{r.title}</span>
                      {r.description && (
                        <span className="training-search__summary">{r.description}</span>
                      )}
                      {r.dates && <span className="training-search__dates">{r.dates}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {hasNextPage && (
              <div className="training-search__more">
                <button
                  type="button"
                  className="training-search__more-button"
                  disabled={isLoadingMore}
                  onClick={() => loadMore()}
                >
                  {isLoadingMore ? 'Loading…' : 'Load more'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export const Default = (props: TrainingSearchProps): JSX.Element => (
  <TrainingSearchView props={props} client={false} />
);

export const Isaca = (props: TrainingSearchProps): JSX.Element => (
  <TrainingSearchView props={props} client={true} />
);
