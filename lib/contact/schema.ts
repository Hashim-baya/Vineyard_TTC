import { z } from "zod";
import { contactForm } from "@/lib/content/contact";

// Zod 4 probes `new Function("")` to enable its JIT. The site's Content-Security-Policy (no 'unsafe-eval') blocks
// that, and Chrome reports a CSP violation on /contact (Stage 6 audit). The form is tiny, so the JIT is not needed.
z.config({ jitless: true });

const m = contactForm.messages;
const f = contactForm.fields;

/** Strip control characters (including CR/LF, so nothing can be smuggled into mail headers). */
const singleLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
/** Messages keep line breaks but lose other control characters. */
const multiLine = (s: string) => s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, " ").trim();

const required = (max: number, clean: (s: string) => string) =>
  z
    .string({ error: m.required })
    .transform(clean)
    .pipe(z.string().min(1, m.required).max(max, m.invalid));

/** Server-side validation of the visible fields. Mirrors the original's required fields and email check. */
export const contactSchema = z.object({
  name: required(f.name.maxLength, singleLine),
  email: z
    .string({ error: m.required })
    .transform(singleLine)
    .pipe(z.string().min(1, m.required).max(f.email.maxLength, m.invalid).pipe(z.email(m.invalid))),
  subject: required(f.subject.maxLength, singleLine),
  message: required(f.message.maxLength, multiLine),
  consent: z.literal("on", { error: m.consentRequired }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export const contactFields = ["name", "email", "subject", "message", "consent"] as const satisfies readonly ContactField[];
