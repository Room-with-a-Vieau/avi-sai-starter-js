'use client';
import type { JSX } from 'react';

const FIELDS = [
  { name: 'firstName', label: 'First name', autoComplete: 'given-name' },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name' },
  { name: 'email', label: 'Email', autoComplete: 'email', type: 'email' },
];

/** The name and email inputs shared by the registration and contact forms. */
const VisitorFields = (): JSX.Element => (
  <>
    {FIELDS.map(({ name, label, autoComplete, type = 'text' }) => (
      <label key={name}>
        {label}
        <input name={name} type={type} autoComplete={autoComplete} required />
      </label>
    ))}
  </>
);

export const readVisitor = (form: HTMLFormElement) => {
  const data = new FormData(form);
  const read = (name: string) => (data.get(name) ?? '').toString().trim();

  return { email: read('email'), firstName: read('firstName'), lastName: read('lastName') };
};

export default VisitorFields;
