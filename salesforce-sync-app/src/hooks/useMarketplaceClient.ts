"use client";

import { ClientSDK } from "@sitecore-marketplace-sdk/client";
import { XMC } from "@sitecore-marketplace-sdk/xmc";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface MarketplaceResourceAccess {
  resourceId?: string;
  tenantId?: string;
  tenantName?: string | null;
  tenantDisplayName?: string | null;
  context?: {
    preview?: string;
    live?: string;
  };
}

export interface MarketplaceAppContext {
  id?: string;
  name?: string;
  type?: string;
  url?: string;
  state?: string;
  installationId?: string;
  organizationId?: string;
  resourceAccess?: MarketplaceResourceAccess[];
}

export interface MarketplaceClientState {
  client: ClientSDK | null;
  appContext: MarketplaceAppContext | null;
  sitecoreContextId: string | null;
  tenantDisplayName: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  isStandalonePreview: boolean;
  error: Error | null;
}

let cachedClient: ClientSDK | undefined;

async function initMarketplaceClient(): Promise<ClientSDK> {
  if (cachedClient) {
    return cachedClient;
  }

  // If opened directly in a top-level browser tab (outside Sitecore Cloud Portal iframe),
  // fail fast so the app seamlessly switches to Standalone Preview Mode.
  if (typeof window === "undefined" || window.parent === window) {
    throw new Error("NOT_IN_SITECORE_HOST");
  }

  const client = await ClientSDK.init({
    target: window.parent,
    modules: [XMC],
    timeout: 30000,
  });

  cachedClient = client;
  return client;
}

export function useMarketplaceClient() {
  const [state, setState] = useState<MarketplaceClientState>({
    client: null,
    appContext: null,
    sitecoreContextId: null,
    tenantDisplayName: null,
    isLoading: true,
    isInitialized: false,
    isStandalonePreview: false,
    error: null,
  });

  const isInitializingRef = useRef(false);

  const initialize = useCallback(async () => {
    if (isInitializingRef.current) return;
    isInitializingRef.current = true;

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const client = await initMarketplaceClient();
      const contextRes = await client.query("application.context");
      const appContext = (contextRes?.data ?? null) as MarketplaceAppContext | null;

      const primaryAccess = appContext?.resourceAccess?.[0];
      const sitecoreContextId =
        primaryAccess?.context?.live ?? primaryAccess?.context?.preview ?? null;
      const tenantDisplayName =
        primaryAccess?.tenantDisplayName ?? primaryAccess?.tenantName ?? null;

      setState({
        client,
        appContext,
        sitecoreContextId,
        tenantDisplayName,
        isLoading: false,
        isInitialized: true,
        isStandalonePreview: false,
        error: null,
      });
    } catch (err) {
      const error =
        err instanceof Error ? err : new Error("Failed to connect to Sitecore Marketplace host");
      setState({
        client: null,
        appContext: null,
        sitecoreContextId: null,
        tenantDisplayName: null,
        isLoading: false,
        isInitialized: false,
        isStandalonePreview: true,
        error: error.message === "NOT_IN_SITECORE_HOST" ? null : error,
      });
    } finally {
      isInitializingRef.current = false;
    }
  }, []);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  return useMemo(
    () => ({
      ...state,
      reconnect: initialize,
    }),
    [state, initialize]
  );
}
