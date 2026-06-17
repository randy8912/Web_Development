import type { SummaryResponse } from "@/lib/types";

interface SummaryResultProps {
  summary: SummaryResponse;
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <div className="mt-3 text-slate-700">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function SummaryResult({ summary }: SummaryResultProps) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
        <p className="text-sm font-medium uppercase tracking-wide text-blue-700">
          Video Summary
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">{summary.title}</h2>
      </div>

      <Section title="5-Point Summary">
        <BulletList items={summary.shortSummary} />
      </Section>

      <Section title="Key Scientific Concepts">
        <BulletList items={summary.keyConcepts} />
      </Section>

      <Section title="Beginner Explanation">
        <p className="leading-7">{summary.beginnerExplanation}</p>
      </Section>

      <Section title="Important Claims">
        <BulletList items={summary.importantClaims} />
      </Section>

      <Section title="Practical Takeaways">
        <BulletList items={summary.practicalTakeaways} />
      </Section>

      <Section title="Caveats & Uncertainty">
        <BulletList items={summary.caveats} />
      </Section>

      <Section title="Explain to a Friend">
        <p className="leading-7">{summary.friendExplanation}</p>
      </Section>
    </div>
  );
}
