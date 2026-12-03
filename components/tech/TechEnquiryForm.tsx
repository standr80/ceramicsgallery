"use client";

import { useFormState, useFormStatus } from "react-dom";
import { sendTechEnquiry } from "@/app/actions/tech";
import { TECH_SERVICES, type TechService } from "@/lib/tech-services";

function Submit() {
  const { pending } = useFormStatus();
  return <button className="btn-primary py-3.5 text-base disabled:opacity-50" disabled={pending}>{pending ? "Sending…" : "Book a Call"}</button>;
}

export function TechEnquiryForm({ service }: { service?: TechService }) {
  const [state, action] = useFormState(sendTechEnquiry, null);
  if (state?.ok) {
    return (
      <div role="status" className="card p-7">
        <p className="font-display text-3xl text-ink">Thanks, we&apos;ve got it.</p>
        <p className="text-ink/70 mt-2">We&apos;ll be in touch to arrange your call.</p>
      </div>
    );
  }
  const label = "block text-sm font-medium mb-1.5";
  return (
    <form action={action} className="card p-6 sm:p-7 flex flex-col gap-4">
      <div>
        <label htmlFor="tech-service" className={label}>What are you interested in?</label>
        {/* Keyed so an offer's button updates the choice without clearing the other fields. */}
        <select key={service ?? "none"} id="tech-service" name="service" required defaultValue={service ?? ""} className="input-field">
          <option value="" disabled>Choose one</option>
          {Object.entries(TECH_SERVICES).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="tech-name" className={label}>Your name</label>
          <input id="tech-name" name="name" required maxLength={120} autoComplete="name" className="input-field" />
        </div>
        <div>
          <label htmlFor="tech-email" className={label}>Your email</label>
          <input id="tech-email" name="email" type="email" required maxLength={254} autoComplete="email" className="input-field" />
        </div>
      </div>
      <div>
        <label htmlFor="tech-phone" className={label}>Your phone number</label>
        <input id="tech-phone" name="phone" type="tel" required maxLength={40} autoComplete="tel" className="input-field" />
      </div>
      <div>
        <label htmlFor="tech-site" className={label}>Your current website, if you have one</label>
        <input id="tech-site" name="current_site" maxLength={300} autoComplete="url" className="input-field" />
      </div>
      <div>
        <label htmlFor="tech-message" className={label}>Good times to call, or anything we should know (optional)</label>
        <textarea id="tech-message" name="message" rows={4} maxLength={4000} className="input-field resize-y" />
      </div>
      <input name="fax" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      <Submit />
    </form>
  );
}
