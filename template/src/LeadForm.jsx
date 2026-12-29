import { useState } from "react";
import { useMutation } from "convex/react";
import { anyApi } from "convex/server";

// Saves to the Convex `leads` table (convex/leads.ts). anyApi works before `npx convex dev` has generated types.
function ConnectedForm() {
  const submit = useMutation(anyApi.leads.submit);
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError("");
    try {
      await submit({ name: data.name, email: data.email, message: data.message || undefined, source: location.pathname });
      setState("done");
    } catch (err) {
      setError(err?.data || "Something went wrong. Please try again, or write to us directly.");
      setState("error");
    }
  }

  if (state === "done") return <p role="status" className="form-done">Thanks, we got it. MISSING: what happens next and when.</p>;
  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <label>Name<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <label>Message (optional)<textarea name="message" rows={4} maxLength={2000} /></label>
      {state === "error" && <p role="alert" className="form-error">{error}</p>}
      <button className="button" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "MISSING: button text"}
      </button>
    </form>
  );
}

export default function LeadForm({ backend }) {
  if (!backend)
    return (
      <p role="alert" className="form-error">
        This form is not connected yet. Run <code>npx convex dev</code> in the project folder, then restart the dev server.
      </p>
    );
  return <ConnectedForm />;
}
