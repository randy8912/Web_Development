import OpenAI from "openai";
import type { SummaryResponse } from "@/lib/types";

const SUMMARY_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string" },
    shortSummary: {
      type: "array",
      items: { type: "string" },
      minItems: 5,
      maxItems: 5,
    },
    keyConcepts: {
      type: "array",
      items: { type: "string" },
    },
    beginnerExplanation: { type: "string" },
    importantClaims: {
      type: "array",
      items: { type: "string" },
    },
    practicalTakeaways: {
      type: "array",
      items: { type: "string" },
    },
    caveats: {
      type: "array",
      items: { type: "string" },
    },
    friendExplanation: { type: "string" },
  },
  required: [
    "title",
    "shortSummary",
    "keyConcepts",
    "beginnerExplanation",
    "importantClaims",
    "practicalTakeaways",
    "caveats",
    "friendExplanation",
  ],
  additionalProperties: false,
} as const;

function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured on the server.");
  }

  return new OpenAI({ apiKey });
}

export async function summarizeTranscript(
  transcript: string,
  videoTitle?: string | null,
): Promise<SummaryResponse> {
  const client = getOpenAIClient();

  const titleHint = videoTitle
    ? `The video title is: "${videoTitle}". Use it for the title field when appropriate.`
    : "Infer a concise title from the transcript for the title field.";

  const systemPrompt = `You summarize scientific and educational YouTube videos for busy learners.
Return accurate, structured JSON only.
Use plain language, stay faithful to the transcript, and flag uncertainty when claims are speculative or not well supported.
${titleHint}`;

  const userPrompt = `Summarize this video transcript:

${transcript.slice(0, 120_000)}`;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "video_summary",
          strict: true,
          schema: SUMMARY_SCHEMA,
        },
      },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("OpenAI returned an empty response.");
    }

    const summary = JSON.parse(content) as SummaryResponse;

    if (videoTitle && (!summary.title || summary.title.trim() === "")) {
      summary.title = videoTitle;
    }

    return summary;
  } catch (error) {
    if (error instanceof OpenAI.APIError) {
      throw new Error(
        error.status === 401
          ? "Invalid OpenAI API key. Check your OPENAI_API_KEY."
          : `OpenAI request failed: ${error.message}`,
      );
    }

    if (error instanceof SyntaxError) {
      throw new Error("OpenAI returned malformed summary data.");
    }

    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Failed to generate summary with OpenAI.");
  }
}
