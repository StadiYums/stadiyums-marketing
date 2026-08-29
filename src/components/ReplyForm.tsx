"use client";

import { FormEvent, useId, useState } from "react";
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

    if (!configured) {
      setStatus("unconfigured");
      setMessage(
        "Demonstration request ready. (HubSpot integration keys are not configured in this environment).",
      );
      return;
    }

    setStatus("submitting");
    setMessage("");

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
      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${hubspot.portalId}/${hubspot.formId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      if (!response.ok) {
        throw new Error("HubSpot submission rejected");
      }
      setStatus("success");
      setMessage("Thank you. Our team will contact you to schedule your product demonstration.");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
      setMessage("The request could not be sent. Please check your network connection and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      {/* Venue Type Selector */}
      <div>
        <label className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">
          Venue Type
        </label>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {VENUE_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedVenueType(type)}
              className={`font-display px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                selectedVenueType === type
                  ? "bg-navy text-cream shadow-xs"
                  : "border border-line bg-cream text-navy hover:border-navy"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <Field id={`${formId}-name`} name="name" label="Your Name" autoComplete="name" required placeholder="Alex Morgan" />
        <Field id={`${formId}-email`} name="email" label="Work Email" type="email" autoComplete="email" required placeholder="alex@ballparkops.com" />
        <Field id={`${formId}-venue`} name="venue" label="Stadium / Venue Name" autoComplete="organization" required placeholder="e.g. Chukchansi Park" />
        <Field id={`${formId}-role`} name="role" label="Job Title" autoComplete="organization-title" placeholder="Director of Concessions" />
        <Field id={`${formId}-sport`} name="sport" label="Primary Sport" placeholder="Baseball, Soccer, Multi-Sport" />
        <Field id={`${formId}-size`} name="size" label="Approx. Seating Capacity" placeholder="e.g. 10,500 seats" />
        <Field id={`${formId}-phone`} name="phone" label="Phone Number (Optional)" type="tel" autoComplete="tel" className="sm:col-span-2" placeholder="(555) 000-0000" />
      </div>

      {message ? (
        <div
          role="status"
          className={
            status === "success"
              ? "border-l-4 border-green bg-green/10 p-3.5 text-xs font-medium text-navy"
              : status === "unconfigured"
                ? "border border-dashed border-navy bg-navy/5 p-3.5 text-xs text-navy"
                : "border-l-4 border-orange bg-orange/10 p-3.5 text-xs font-medium text-navy"
          }
        >
          {message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex items-center justify-between bg-orange px-6 py-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-navy transition-all hover:bg-orange-2 disabled:opacity-60 cursor-pointer"
      >
        <span>{status === "submitting" ? "Sending Request…" : "Request a Product Demonstration"}</span>
        <span className="transition-transform duration-150 group-hover:translate-x-1">
          <ArrowIcon />
        </span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[color:var(--muted-on-cream)]">
        <span>No commitment required. We will demonstrate mobile ordering, kitchen printing, and runner queuing.</span>
        {hubspot.meetingsUrl ? (
          <a href={hubspot.meetingsUrl} className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange">
            Direct Calendar Booking &rarr;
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
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={`grid gap-2 ${className}`} htmlFor={id}>
      <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">
        {label}
        {required ? <span className="text-orange"> *</span> : null}
      </span>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
        className="border-0 border-b border-navy bg-transparent py-2.5 text-base text-navy placeholder:text-navy/35 focus:border-b-2 focus:border-orange focus:outline-none transition-colors"
      />
    </label>
  );
}


