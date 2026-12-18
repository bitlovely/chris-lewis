"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { buildBrief, buildMailto } from "@/lib/brief"
import {
  engagementById,
  formatPrice,
  inquiries,
  inquiryById,
} from "@/lib/services"
import { inbox } from "@/lib/site"
import { cn } from "cn"
import { useSearchParams } from "next/navigation"
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react"

type Fields = {
  name: string
  email: string
  company: string
  need: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = {
  name: "",
  email: "",
  company: "",
  need: "",
  message: "",
}

const fieldClass =
  "h-12 rounded-md bg-card px-3 text-base md:text-base aria-invalid:border-destructive"

export function ContactFormFromQuery() {
  const params = useSearchParams()
  const intent = params.get("intent") ?? ""
  const offer = params.get("offer") ?? ""
  return (
    <ContactForm key={`${intent}:${offer}`} intent={intent} offer={offer} />
  )
}

export function ContactForm({
  intent = "",
  offer = "",
}: {
  intent?: string
  offer?: string
}) {
  const selectedOffer = engagementById(offer)
  const offerLine = selectedOffer
    ? `${selectedOffer.title} (${formatPrice(selectedOffer.price, selectedOffer.unit)})`
    : ""
  const formId = useId()
  const [fields, setFields] = useState<Fields>(() => ({
    ...empty,
    need:
      inquiryById(intent)?.id ??
      (selectedOffer ? selectedOffer.intent : ""),
  }))
  const [errors, setErrors] = useState<Errors>({})
  const [ready, setReady] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const needRef = useRef<HTMLSelectElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const address = inbox()

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function validate(values: Fields) {
    const next: Errors = {}
    if (values.name.trim().length < 2) next.name = "Add your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = values.email.trim()
        ? "That email doesn’t look complete."
        : "Add an email address you can be reached at."
    }
    if (!inquiryById(values.need)) {
      next.need = "Choose what you need, even if it’s “something else.”"
    }
    if (values.message.trim().length < 24) {
      next.message = "Say a little more — a few sentences is enough."
    } else if (values.message.trim().length > 2000) {
      next.message = "Keep the note under 2,000 characters."
    }
    return next
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate(fields)
    setErrors(next)
    const first = Object.keys(next)[0] as keyof Fields | undefined
    if (first) {
      const refs = {
        name: nameRef,
        email: emailRef,
        company: nameRef,
        need: needRef,
        message: messageRef,
      }
      refs[first].current?.focus()
      return
    }
    setCopied(false)
    setReady(buildBrief({ ...fields, offer: offerLine || undefined }))
  }

  async function copyBrief() {
    if (!ready) return
    try {
      await navigator.clipboard.writeText(ready)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  if (ready) {
    const mailto = address ? buildMailto(address, ready, fields.need) : ""
    return (
      <div role="status" aria-live="polite" className="border border-ink bg-card">
        <div className="flex items-baseline justify-between gap-4 border-b border-rule px-5 py-4">
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-verdigris uppercase">
            Project brief
          </p>
          <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">
            Ready to send
          </p>
        </div>
        <pre className="px-5 py-5 font-mono text-sm leading-relaxed whitespace-pre-wrap text-ink">
          {ready}
        </pre>
        <div className="flex flex-col gap-3 border-t border-rule px-5 py-5 sm:flex-row">
          {mailto ? (
            <a
              href={mailto}
              className="inline-flex h-12 items-center justify-center bg-ink px-5 text-[0.95rem] text-paper hover:bg-verdigris"
            >
              Open in your email app
            </a>
          ) : null}
          <Button
            type="button"
            variant={mailto ? "outline" : "default"}
            className="h-12 rounded-md px-5 text-[0.95rem]"
            onClick={copyBrief}
          >
            {copied ? "Copied" : "Copy brief"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-12 px-5 text-[0.95rem]"
            onClick={() => setReady(null)}
          >
            Edit
          </Button>
        </div>
        <p className="border-t border-rule px-5 py-4 text-sm leading-relaxed text-muted-foreground">
          {mailto
            ? "Nothing is stored on this site. Your email app sends the note."
            : "Nothing is stored on this site. Copy the brief and send it to the practice."}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {offerLine ? (
        <p className="border border-rule bg-card px-4 py-3 text-sm leading-relaxed text-ink">
          Starting point: {offerLine}. Describe the environment and I’ll
          confirm whether this engagement fits.
        </p>
      ) : null}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id={`${formId}-name`}
          label="Name"
          error={errors.name}
        >
          <Input
            ref={nameRef}
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            className={fieldClass}
            maxLength={80}
          />
        </Field>
        <Field
          id={`${formId}-email`}
          label="Email"
          error={errors.email}
        >
          <Input
            ref={emailRef}
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? `${formId}-email-error` : undefined
            }
            className={fieldClass}
            maxLength={120}
          />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${formId}-company`} label="Company" hint="Optional">
          <Input
            id={`${formId}-company`}
            name="company"
            autoComplete="organization"
            value={fields.company}
            onChange={(event) => update("company", event.target.value)}
            className={fieldClass}
            maxLength={80}
          />
        </Field>
        <Field id={`${formId}-need`} label="What you need" error={errors.need}>
          <select
            ref={needRef}
            id={`${formId}-need`}
            name="need"
            value={fields.need}
            onChange={(event) => update("need", event.target.value)}
            aria-invalid={Boolean(errors.need)}
            aria-describedby={errors.need ? `${formId}-need-error` : undefined}
            className={cn(
              "field-select w-full min-w-0 max-w-full border border-input",
              fieldClass,
            )}
          >
            <option value="">Select one</option>
            {inquiries.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field
        id={`${formId}-message`}
        label="The situation"
        error={errors.message}
        note="The environment, what’s in the way, and what done looks like."
      >
        <Textarea
          ref={messageRef}
          id={`${formId}-message`}
          name="message"
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? `${formId}-message-error` : undefined
          }
          className="min-h-40 resize-y rounded-md bg-card px-3 py-3 text-base md:text-base"
          maxLength={2000}
        />
      </Field>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          className="h-12 rounded-md px-5 text-[0.95rem] hover:bg-verdigris"
        >
          Prepare my brief
        </Button>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          Nothing is stored on this site.
          {address
            ? " The next step opens your email app."
            : " You’ll get a brief you can copy and send."}
        </p>
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  hint,
  note,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  note?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        {hint && !error ? (
          <span className="text-xs text-muted-foreground">{hint}</span>
        ) : null}
      </div>
      {note && !error ? (
        <p className="-mt-1 text-sm text-muted-foreground">{note}</p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
