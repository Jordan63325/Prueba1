"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const topics = ["Order status", "Sizing advice", "Returns & exchanges", "Repairs", "Wholesale", "Other"] as const;

const contactDetails = [
  { icon: Mail, label: "Email", value: "hello@jacketmasters.example" },
  { icon: Phone, label: "Phone", value: "+34 900 000 000" },
  { icon: MapPin, label: "Studio", value: "Calle Inventada 12, 48001 Bilbao, Spain" },
  { icon: Clock, label: "Hours", value: "Mon–Fri, 9:00–18:00 (CET)" },
];

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Orders ship within 1–2 working days. Delivery takes 2–4 days in Spain and 4–7 days to the rest of Europe. Shipping is free on every order.",
  },
  {
    q: "What is your return policy?",
    a: "You have 30 days to return unworn pieces with their tags attached. Exchanges for a different size are free.",
  },
  {
    q: "Which size should I choose?",
    a: "Our puffers have a relaxed fit. Size 36 fits chest 86–90 cm, 38 fits 91–96 cm and 40 fits 97–102 cm. If you are between sizes and like to layer, size up.",
  },
  {
    q: "How do repairs work?",
    a: "Send us a message with a photo of the damage. We'll email you a prepaid label, fix the jacket in our studio and send it back free of charge.",
  },
];

interface FormValues {
  name: string;
  email: string;
  topic: (typeof topics)[number];
  order: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = { name: "", email: "", topic: topics[0], order: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Your message should be at least 10 characters.";
  return errors;
}

const fieldClass =
  "w-full rounded-2xl border bg-black/25 px-4 py-3 text-base text-white placeholder:text-white/40 backdrop-blur-md transition focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none sm:text-sm";

export function ContactView() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    // Tienda de demostración: no hay backend, se simula el envío.
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setStatus("idle");
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        description="Questions about sizing, an order or a repair? Send us a message and our team will get back to you within one working day."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section
          aria-label="Contact form"
          className="rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur-md sm:p-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center"
                role="status"
              >
                <CheckCircle2 className="size-14 text-emerald-300" />
                <h2 className="text-2xl font-semibold">Thanks, {values.name.trim().split(" ")[0]}!</h2>
                <p className="max-w-sm text-sm text-white/70">
                  This is a demo store, so your message about &ldquo;{values.topic.toLowerCase()}&rdquo;
                  wasn&apos;t actually sent anywhere.
                </p>
                <Button onClick={reset}>Send another message</Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-5 sm:grid-cols-2"
              >
                <Field id="contact-name" label="Name" error={errors.name}>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => update("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Alex García"
                    className={cn(fieldClass, errors.name ? "border-red-300/70" : "border-white/10")}
                  />
                </Field>
                <Field id="contact-email" label="Email" error={errors.email}>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => update("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="alex@example.com"
                    className={cn(fieldClass, errors.email ? "border-red-300/70" : "border-white/10")}
                  />
                </Field>
                <Field id="contact-topic" label="Topic">
                  <select
                    id="contact-topic"
                    name="topic"
                    value={values.topic}
                    onChange={(e) => update("topic", e.target.value as FormValues["topic"])}
                    className={cn(fieldClass, "cursor-pointer border-white/10")}
                  >
                    {topics.map((t) => (
                      <option key={t} value={t} className="bg-neutral-900">
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="contact-order" label="Order number (optional)">
                  <input
                    id="contact-order"
                    name="order"
                    value={values.order}
                    onChange={(e) => update("order", e.target.value)}
                    placeholder="JM-10234"
                    className={cn(fieldClass, "border-white/10")}
                  />
                </Field>
                <Field id="contact-message" label="Message" error={errors.message} className="sm:col-span-2">
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    placeholder="How can we help?"
                    className={cn(fieldClass, "resize-y", errors.message ? "border-red-300/70" : "border-white/10")}
                  />
                </Field>
                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-white/50">Demo form: messages are not sent.</p>
                  <Button type="submit" size="lg" disabled={status === "sending"}>
                    {status === "sending" ? <Loader2 className="animate-spin" /> : <Send />}
                    {status === "sending" ? "Sending…" : "Send message"}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </section>

        <aside className="flex flex-col gap-5">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-start gap-4 bg-black/30 p-5 backdrop-blur-md">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-neutral-900">
                  <Icon className="size-4" />
                </span>
                <div>
                  <p className="text-xs text-white/60">{label}</p>
                  <p className="text-sm font-medium break-words">{value}</p>
                </div>
              </li>
            ))}
          </ul>

          <section aria-labelledby="faq-title" className="rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur-md">
            <h2 id="faq-title" className="text-lg font-semibold">
              Frequently asked
            </h2>
            <div className="mt-3 divide-y divide-white/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown className="size-4 shrink-0 text-white/60 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </PageTransition>
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-white/85">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-200">
          {error}
        </p>
      )}
    </div>
  );
}
