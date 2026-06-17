import SummaryForm from "@/components/SummaryForm";

export default function Home() {
  return (
    <div className="min-h-full bg-slate-50">
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        <header className="mb-10 space-y-4 text-center sm:text-left">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
            ScienceTube Summarizer
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Understand science videos in minutes
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Paste a YouTube link to a scientific or educational video. We extract
            the transcript, summarize it with AI, and return a clear structured
            breakdown so you do not have to watch the full video.
          </p>
        </header>

        <SummaryForm />
      </main>
    </div>
  );
}
