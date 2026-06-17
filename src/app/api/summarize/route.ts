import { NextResponse } from "next/server";
import { summarizeTranscript } from "@/lib/openai";
import type { ApiErrorResponse, SummarizeRequest } from "@/lib/types";
import {
  extractVideoId,
  fetchTranscript,
  fetchVideoTitle,
  isValidYouTubeUrl,
} from "@/lib/youtube";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SummarizeRequest;
    const url = body.url?.trim();

    if (!url) {
      return NextResponse.json<ApiErrorResponse>(
        { error: "Please enter a YouTube URL." },
        { status: 400 },
      );
    }

    if (!isValidYouTubeUrl(url)) {
      return NextResponse.json<ApiErrorResponse>(
        { error: "Please enter a valid YouTube video URL." },
        { status: 400 },
      );
    }

    const videoId = extractVideoId(url);

    if (!videoId) {
      return NextResponse.json<ApiErrorResponse>(
        { error: "Could not extract a video ID from that URL." },
        { status: 400 },
      );
    }

    const [transcript, videoTitle] = await Promise.all([
      fetchTranscript(videoId),
      fetchVideoTitle(url),
    ]);

    const summary = await summarizeTranscript(transcript, videoTitle);

    return NextResponse.json(summary);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Something went wrong while summarizing the video.";

    const status = message.includes("OPENAI_API_KEY") ? 500 : 400;

    return NextResponse.json<ApiErrorResponse>({ error: message }, { status });
  }
}
