"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { HIRE_ME_CONFIG } from "@/config/hireMeConfig";

type Field = "name" | "email" | "message";
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FALLBACK_ERROR = `Your message could not be sent. Please try again, or email ${HIRE_ME_CONFIG.RECIPIENT_EMAIL} directly.`;

function validate(values: Record<Field, string>) {
  const errors: Partial<Record<Field, string>> = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(values.email.trim())) errors.email = "Enter a valid email address, like name@example.com.";
  if (!values.message.trim()) errors.message = "Write a short message.";
  else if (values.message.trim().length < 10) errors.message = "Add a little more detail (10 characters or more).";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const lastSubmitRef = useRef(0);

  const update = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const checkField = (field: Field) => {
    const message = validate(values)[field];
    setErrors((current) => ({ ...current, [field]: message }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Bots fill the hidden field; pretend it worked and send nothing.
    if (honeypotRef.current?.value) {
      setStatus("success");
      return;
    }

    if (Date.now() - lastSubmitRef.current < 5000) {
      setFeedback("Please wait a few seconds before sending again.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setFeedback("");
    lastSubmitRef.current = Date.now();

    try {
      const response = await fetch(HIRE_ME_CONFIG.API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          _subject: `New portfolio message from ${values.name.trim()}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === true || data.success === "true")) {
        setStatus("success");
        setValues({ name: "", email: "", message: "" });
      } else {
        setFeedback(FALLBACK_ERROR);
        setStatus("error");
      }
    } catch {
      setFeedback(FALLBACK_ERROR);
      setStatus("error");
    }
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    required: true,
    "aria-invalid": errors[field] ? (true as const) : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    onBlur: () => values[field] && checkField(field),
    className: "field mt-2",
  });

  const error = (field: Field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-accent">
        <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
        {errors[field]}
      </p>
    );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input ref={honeypotRef} id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="contact-name" className="text-[0.9375rem] font-medium">
          Name
        </label>
        <input
          {...fieldProps("name")}
          type="text"
          autoComplete="name"
          onChange={(event) => update("name", event.target.value)}
        />
        {error("name")}
      </div>

      <div>
        <label htmlFor="contact-email" className="text-[0.9375rem] font-medium">
          Email
        </label>
        <input
          {...fieldProps("email")}
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          onChange={(event) => update("email", event.target.value)}
        />
        {error("email")}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-[0.9375rem] font-medium">
          Message
        </label>
        <textarea
          {...fieldProps("message")}
          rows={5}
          placeholder="The role, project or question you have in mind"
          onChange={(event) => update("message", event.target.value)}
          className="field mt-2 min-h-[8.5rem] resize-y"
        />
        {error("message")}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <button type="submit" disabled={status === "submitting"} className="btn-primary disabled:opacity-60">
          {status === "submitting" ? "Sending…" : "Send message"}
          {status !== "submitting" && <Icon name="arrow-right" />}
        </button>
        <p className="text-sm text-muted">Goes straight to my inbox.</p>
      </div>

      <div role="status" aria-live="polite">
        {status === "success" && (
          <p className="flex items-start gap-2.5 border-l-2 border-foreground py-1 pl-4">
            <Icon name="check" className="mt-1 shrink-0" />
            <span>
              <span className="block font-medium">Message sent.</span>
              <span className="block text-muted">Thanks for reaching out. I&apos;ll reply by email.</span>
            </span>
          </p>
        )}
        {status === "error" && (
          <p className="flex items-start gap-2.5 border-l-2 border-accent py-1 pl-4">
            <Icon name="alert" className="mt-1 shrink-0 text-accent" />
            <span>{feedback}</span>
          </p>
        )}
      </div>
    </form>
  );
}
