/**
 * Book-order form state and wording, shared by the browser checkout dialog and the server.
 * Kept free of server code (no node:crypto), like lib/contact/form-state.ts.
 */

export const orderFields = ["slug", "format", "quantity", "name", "email", "phone", "address", "notes"] as const;
export type OrderField = (typeof orderFields)[number];

export type OrderFormValues = Partial<Record<OrderField, string>>;

export type OrderFormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | {
      status: "invalid" | "error";
      message: string;
      fieldErrors?: Partial<Record<OrderField, string>>;
      values: OrderFormValues;
    };

export const initialOrderState: OrderFormState = { status: "idle" };

export const orderMessages = {
  success: "Thank you! Your order has been sent. We will contact you shortly to confirm the price, payment and delivery.",
  invalid: "Please check the highlighted fields.",
  failure: "Sorry, your order could not be sent. Please try again, or order on WhatsApp.",
  tooFast: "That was very fast. Please check your details and send the order again.",
  rateLimited: "Too many orders have been sent from your connection. Please try again later, or order on WhatsApp.",
  required: "This field is required.",
  invalidValue: "Please enter a valid value.",
  invalidEmail: "Please enter a valid email address.",
  invalidPhone: "Please enter a valid phone number.",
  addressRequired: "A delivery address is needed for a hardcopy.",
  unknownBook: "This book could not be found.",
  unavailable: "This format is not available for this book.",
} as const;
