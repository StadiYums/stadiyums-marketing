"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { ArrowIcon } from "./ArrowIcon";
import { hubspot, hubspotConfigured, site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

const VENUE_TYPES = [
  "Minor League Baseball",
  "Collegiate Baseball",
  "Independent League",
  "Major League Stadium",
  "Soccer / Multi-Sport",
];

export function ReplyForm({ compact = false }: { compact?: boolean }) {
  const formId = useId();
  const configured = hubspotConfigured();
  const [selectedVenueType, setSelectedVenueType] = useState(VENUE_TYPES[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const [mailtoLink, setMailtoLink] = useState("");
  const venueRef = useRef<HTMLInputElement>(null);

  // Prefill the venue typed into the homepage search bar (/demo/?venue=...)
  useEffect(() => {
    const venue = new URLSearchParams(window.location.search).get("venue")?.trim();
    if (venue && venueRef.current && !venueRef.current.value) {
      venueRef.current.value = venue;
    }
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const venue = String(data.get("venue") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    const sport = String(data.get("sport") ?? "").trim();
    const size = String(data.get("size") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();

    if (!name || !email || !venue) {
      setStatus("error");
      setMessage("Please enter your name, work email, and venue name.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    // Construct pre-formatted email for Marco and Alex
    const recipients = "marcode.chavez.jr@gmail.com,alex.treas@gmail.com";
    const subject = `StadiYums Demo Request — ${venue} (${name})`;
    const bodyLines = [
      `Hi Marco & Alex,`,
      ``,
      `I would like to request a StadiYums demonstration for our venue. Here are our details:`,
      ``,
      `• Name: ${name}`,
      `• Work Email: ${email}`,
      `• Stadium / Venue: ${venue}`,
      `• Venue Type: ${selectedVenueType}`,
      `• Job Title: ${role || "N/A"}`,
      `• Primary Sport: ${sport || "Baseball"}`,
      `• Seating Capacity: ${size || "N/A"}`,
      `• Phone: ${phone || "N/A"}`,
      ``,
      `Please let us know when your team is available for a live product walkthrough.`,
      ``,
      `Thank you,`,
      `${name}`,
    ];
    const generatedMailto = `mailto:${recipients}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    setMailtoLink(generatedMailto);

    // If HubSpot is configured, also post to the CRM endpoint
    if (configured) {
      const payload = {
        fields: [
          { name: "firstname", value: name },
          { name: "email", value: email },
          { name: "company", value: venue },
          { name: "jobtitle", value: role },
          { name: "phone", value: phone },
          {
            name: "message",
            value: [
              `Venue Type: ${selectedVenueType}`,
              `Sport: ${sport || "Baseball"}`,
              `Venue Capacity: ${size || "—"}`,
            ].join("\n"),
          },
        ],
        context: {
          pageUri: window.location.href,
          pageName: `${site.name} Product Demonstration Request`,
        },
      };

      try {
        await fetch(
          `https://api.hsforms.com/submissions/v3/integration/submit/${hubspot.portalId}/${hubspot.formId}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          },
        );
      } catch {
        // Fallback continues to mailto client
      }
    }

    // Trigger the email client
    try {
      window.location.href = generatedMailto;
    } catch {
      // Handled via the fallback button below
    }

    setStatus("success");
    setMessage("Your demonstration request email is ready. If your email app did not open automatically, click the button below to send your request directly to Marco & Alex.");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      {/* Venue Type Selector */}
      <fieldset>
        <legend className="text-sm font-bold text-navy">Venue type</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {VENUE_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedVenueType(type)}
              aria-pressed={selectedVenueType === type}
              className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm transition-colors ${
                selectedVenueType === type
                  ? "border-navy bg-navy font-bold text-white"
                  : "border-line-strong bg-paper font-semibold text-navy hover:border-navy"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </fieldset>

      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <Field id={`${formId}-name`} name="name" label="Your name" autoComplete="name" required placeholder="Alex Morgan" />
        <Field id={`${formId}-email`} name="email" label="Work email" type="email" autoComplete="email" required placeholder="alex@ballparkops.com" />
        <Field id={`${formId}-venue`} name="venue" label="Stadium or venue" autoComplete="organization" required placeholder="Chukchansi Park" inputRef={venueRef} />
        <Field id={`${formId}-role`} name="role" label="Job title" autoComplete="organization-title" placeholder="Director of Concessions" />
        <Field id={`${formId}-sport`} name="sport" label="Primary sport" placeholder="Baseball, Soccer, Multi-Sport" />
        <Field id={`${formId}-size`} name="size" label="Seating capacity" placeholder="10,500 seats" />
        <Field id={`${formId}-phone`} name="phone" label="Phone (optional)" type="tel" autoComplete="tel" className="sm:col-span-2" placeholder="(555) 000-0000" />
      </div>

      {message ? (
        <div
          role="status"
          className={
            status === "success"
              ? "space-y-3 rounded-2xl bg-green/10 p-4 text-sm font-medium text-navy"
              : status === "unconfigured"
                ? "rounded-2xl border border-dashed border-navy bg-surface p-4 text-sm text-navy"
                : "rounded-2xl bg-orange-tint p-4 text-sm font-semibold text-navy"
          }
        >
          <p>{message}</p>
          {status === "success" && mailtoLink ? (
            <div>
              <a
                href={mailtoLink}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-bold text-white transition-colors hover:bg-navy-2"
              >
                <span>Open email app now →</span>
              </a>
            </div>
          ) : null}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-orange px-6 text-base font-bold text-navy transition-colors hover:bg-orange-2 disabled:opacity-60"
      >
        <span>{status === "submitting" ? "Preparing your request…" : "Request my demo"}</span>
        <span className="transition-transform duration-150 group-hover:translate-x-1">
          <ArrowIcon />
        </span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <span>Goes straight to founders Marco and Alex.</span>
        {hubspot.meetingsUrl ? (
          <a href={hubspot.meetingsUrl} className="font-bold text-orange-deep hover:underline">
            Book a time directly →
          </a>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  required,
  placeholder,
  className = "",
  inputRef,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  return (
    <label className={`grid gap-2 ${className}`} htmlFor={id}>
      <span className="text-sm font-bold text-navy">
        {label}
        {required ? <span className="text-orange-deep"> *</span> : null}
      </span>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
        className="h-13 rounded-[14px] border border-line bg-surface px-4 text-base font-medium text-navy transition-colors placeholder:text-[#6B7380] focus:border-orange focus:bg-paper focus:outline-none"
      />
    </label>
  );
}


