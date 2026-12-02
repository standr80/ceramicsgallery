"use client";

import { useFormState, useFormStatus } from "react-dom";
import { joinLaunchList } from "@/app/actions/launch";

function Submit() {
  const { pending } = useFormStatus();
  return <button className="btn-secondary whitespace-nowrap" disabled={pending}>{pending ? "Adding…" : "Tell me"}</button>;
}

export function LaunchSignup() {
  const [state, action] = useFormState(joinLaunchList, null);
  if (state?.ok) return <p className="text-ink/75" role="status">Thanks. We&apos;ll email you when the gallery opens.</p>;
  return (
    <form action={action} className="flex flex-col gap-2 max-w-md">
      <label htmlFor="launch-email" className="text-sm text-ink/75">Buying, not making? Get one email when we open.</label>
      <div className="flex gap-2">
        <input id="launch-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="input-field flex-1 min-w-0" />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <Submit />
      </div>
      {state?.error && <p className="text-sm text-red-700" role="alert">{state.error}</p>}
    </form>
  );
}
