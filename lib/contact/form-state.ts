import type { ContactField } from "./schema";

/**
 * Contact-form values and types shared by the browser form and the server.
 * Kept free of server code: spam.ts and submit.ts use node:crypto, and importing them into the client
 * component made the bundler ship a ~130 KB (gzip) crypto polyfill to the browser (Stage 6 performance audit).
 */

/** Name of the honeypot field (visually hidden; people never fill it in). */
export const HONEYPOT_FIELD = "website";

export type ContactFormValues = Partial<Record<Exclude<ContactField, "consent">, string>> & { consent?: boolean };

export type ContactFormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | {
      status: "invalid" | "error";
      message: string | readonly string[];
      fieldErrors?: Partial<Record<ContactField, string>>;
      /** Echo of what the visitor typed, so a non-JS re-render does not lose their message. */
      values: ContactFormValues;
    };

export const initialContactState: ContactFormState = { status: "idle" };
