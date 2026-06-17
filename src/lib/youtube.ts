import {
  YoutubeTranscript,
  YoutubeTranscriptDisabledError,
  YoutubeTranscriptNotAvailableError,
  YoutubeTranscriptVideoUnavailableError,
} from "youtube-transcript";

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "www.youtu.be",
]);

export function isValidYouTubeUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();

    if (!YOUTUBE_HOSTS.has(host)) {
      return false;
    }

    if (host.includes("youtu.be")) {
      return parsed.pathname.length > 1;
    }

    const videoId = parsed.searchParams.get("v");
    if (videoId) {
      return true;
    }

    return (
      parsed.pathname.startsWith("/embed/") ||
      parsed.pathname.startsWith("/shorts/")
    );
  } catch {
    return false;
  }
}

export function extractVideoId(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();

    if (host.includes("youtu.be")) {
      return parsed.pathname.slice(1).split("/")[0] || null;
    }

    const fromQuery = parsed.searchParams.get("v");
    if (fromQuery) {
      return fromQuery;
    }

    const pathMatch = parsed.pathname.match(/\/(embed|shorts)\/([^/?]+)/);
    if (pathMatch) {
      return pathMatch[2];
    }

    return null;
  } catch {
    return null;
  }
}

export async function fetchVideoTitle(url: string): Promise<string | null> {
  try {
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
    const response = await fetch(oembedUrl);

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { title?: string };
    return data.title ?? null;
  } catch {
    return null;
  }
}

export async function fetchTranscript(videoId: string): Promise<string> {
  try {
    const segments = await YoutubeTranscript.fetchTranscript(videoId);

    if (!segments.length) {
      throw new Error("No transcript content found for this video.");
    }

    return segments.map((segment) => segment.text).join(" ");
  } catch (error) {
    if (error instanceof YoutubeTranscriptDisabledError) {
      throw new Error("Transcripts are disabled for this video.");
    }

    if (error instanceof YoutubeTranscriptNotAvailableError) {
      throw new Error("No transcript is available for this video.");
    }

    if (error instanceof YoutubeTranscriptVideoUnavailableError) {
      throw new Error("This video is unavailable or could not be found.");
    }

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Failed to fetch transcript for this video.");
  }
}
