/**
 * Contact page (/contact) and form wording.
 * Source: reference/pages/index_php_contact_view_contact_id_1_contact_catid_4/ and reference/states/
 * (Joomla's own validation messages, captured from the live form without submitting it).
 */
export const contactPage = {
  /** Banner title and breadcrumb of the working original page (?view=contact&id=1:contact&catid=4). */
  bannerTitle: "Contact Us",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact" },
    // "Uncategorised" linked to a bare Joomla contact-category list, which is not reconstructed.
    { label: "Uncategorised", href: "/contact" },
    { label: "Contact", href: null },
  ],
  heading: "Contact",
  formHeading: "Contact Form",
  formLegend: "Send an Email",
  requiredNote: "Required field",
} as const;

export const contactForm = {
  fields: {
    name: { label: "Name", maxLength: 100 },
    email: { label: "Email", maxLength: 254 },
    subject: { label: "Subject", maxLength: 200 },
    message: { label: "Message", maxLength: 5000 },
  },
  consent: {
    legend: "Privacy Note",
    label: "By submitting this form you agree to the Privacy Policy of this website and the storing of the submitted information.",
  },
  submit: "Send Email",

  messages: {
    // --- Original Joomla wording (observed on the live form) ---
    required: "Please fill in this field",
    invalid: "This value is not valid",
    consentRequired: "One of the options must be selected",
    formInvalid: ["The form cannot be submitted as it's missing required data.", "Please correct the marked fields and try again."],
    // --- Joomla com_contact's standard confirmation string (COM_CONTACT_EMAIL_THANKS) ---
    success: "Thank you for your email.",
    // --- New wording (the original's failure states could not be observed without sending mail) ---
    sending: "Sending…",
    failure: "Your message could not be sent. Please try again later, or email us directly at info@vineyardttc.co.ke.",
    tooFast: "Please wait a moment before submitting the form.",
    rateLimited: "Too many messages have been sent from your connection. Please try again later.",
  },
} as const;
