# ScienceTube Summarizer

A minimal Next.js app that turns scientific and educational YouTube videos into structured AI summaries.

## Features

- Paste a YouTube URL and get a structured summary
- Transcript extraction via `youtube-transcript`
- Summarization via the OpenAI API
- Mobile-friendly UI with loading and error states

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- OpenAI API
- youtube-transcript

## Install

```bash
npm install
```

## Environment Variables

Copy the example env file and add your OpenAI API key:

```bash
cp .env.example .env.local
```

Set:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

## Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
src/
  app/
    page.tsx
    api/summarize/route.ts
  components/
    SummaryForm.tsx
    SummaryResult.tsx
  lib/
    youtube.ts
    openai.ts
    types.ts
```

## Required Packages

- `next`, `react`, `react-dom` — app framework
- `openai` — LLM summarization
- `youtube-transcript` — transcript extraction
- `tailwindcss` — styling

## Notes

- Videos without captions/transcripts will fail with a readable error.
- Only YouTube URLs are accepted.
- No auth, database, or user accounts in this MVP.

## Next Improvements

- Cache summaries by video ID
- Support multiple transcript languages
- Add copy/export summary actions
- Rate limiting and request validation middleware
- Streaming partial summary output
- Video duration and channel metadata in the UI
