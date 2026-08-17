"use client";

import { useState } from "react";
import { OCCASIONS } from "@/types";

interface CallbackFormProps {
  venueId: string;
  venueSlug: string;
  venueName: string;
}

export default function CallbackForm({ venueId, venueSlug, venueName }: CallbackFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    setStatus("loading");
    setErrorMsg("");

    const form = new FormData(formElement);
    const body = {
      venue_id: venueId,
      venue_slug: venueSlug,
      customer_name: form.get("customer_name") as string,
      customer_phone: form.get("customer_phone") as string,
      preferred_date: form.get("preferred_date") as string,
      occasion: form.get("occasion") as string,
      message: (form.get("message") as string) || undefined,
    };

    try {
      const res = await fetch("/api/callback-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-lg font-semibold text-green-800">Request submitted!</p>
        <p className="mt-2 text-sm text-green-700">
          We&apos;ll call you back within 24 hours about {venueName}.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm text-brand-600 hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="customer_name" className="mb-1 block text-sm font-medium text-gray-700">
          Your name *
        </label>
        <input
          id="customer_name"
          name="customer_name"
          type="text"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          placeholder="Full name"
        />
      </div>

      <div>
        <label htmlFor="customer_phone" className="mb-1 block text-sm font-medium text-gray-700">
          Phone number *
        </label>
        <input
          id="customer_phone"
          name="customer_phone"
          type="tel"
          required
          pattern="[0-9+\s-]{10,15}"
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          placeholder="+91 98765 43210"
        />
      </div>

      <div>
        <label htmlFor="preferred_date" className="mb-1 block text-sm font-medium text-gray-700">
          Preferred date *
        </label>
        <input
          id="preferred_date"
          name="preferred_date"
          type="date"
          required
          min={new Date().toISOString().split("T")[0]}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
        />
      </div>

      <div>
        <label htmlFor="occasion" className="mb-1 block text-sm font-medium text-gray-700">
          Occasion *
        </label>
        <select
          id="occasion"
          name="occasion"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
        >
          <option value="">Select occasion</option>
          {OCCASIONS.map((occ) => (
            <option key={occ} value={occ}>
              {occ.charAt(0).toUpperCase() + occ.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">
          Message (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          placeholder="Any special requirements..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {status === "loading" ? "Submitting..." : "Request a callback"}
      </button>
    </form>
  );
}
