"use client";

import { useState } from "react";
import { DEMO_SUMMARY } from "@/lib/demo";
import type { ApiErrorResponse, SummaryResponse } from "@/lib/types";
import SummaryResult from "@/components/SummaryResult";

export default function SummaryForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<SummaryResponse | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSummary(null);
    setLoading(true);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = (await response.json()) as SummaryResponse | ApiErrorResponse;

      if (!response.ok) {
        const apiError = data as ApiErrorResponse;
        throw new Error(apiError.error || "Failed to summarize video.");
      }

      setSummary(data as SummaryResponse);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Failed to summarize video. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleDemo() {
    setError(null);
    setSummary(DEMO_SUMMARY);
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label htmlFor="youtube-url" className="block text-sm font-medium text-slate-700">
          YouTube URL
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="youtube-url"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            disabled={loading}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {loading ? "Summarizing..." : "Summarize"}
          </button>
        </div>
        <button
          type="button"
          onClick={handleDemo}
          disabled={loading}
          className="text-sm font-medium text-blue-600 transition hover:text-blue-700 disabled:text-slate-400"
        >
          See example output (demo)
        </button>
      </form>

      {loading && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 text-slate-700">
            <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
            <p>Fetching transcript and generating summary. This may take a moment.</p>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800"
        >
          <p className="font-medium">Could not summarize this video</p>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      )}

      {summary && <SummaryResult summary={summary} />}
    </div>
  );
}
