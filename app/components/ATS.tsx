import React from 'react'

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}
interface ATSProps {
  score: number;
  suggestions: Suggestion[];
}

const getTier = (score: number) => {
  if (score > 69) return { label: "Clears most filters", color: "#254d4a" };
  if (score > 49) return { label: "Partial pass", color: "#73321b" };
  return { label: "Likely filtered out", color: "#752522" };
};

const CheckIcon = () => (
  <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const FlagIcon = () => (
  <svg className="w-4 h-4 mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M4.93 4.93l14.14 14.14" opacity="0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v5M12 16.5h.01" />
    <circle cx="12" cy="12" r="9" />
  </svg>
);

const ATS: React.FC<ATSProps> = ({ score, suggestions }) => {
  const tier = getTier(score);

  return (
    <div className="bg-white border border-line w-full p-6">
      <div className="flex items-center justify-between pb-6 border-b border-line">
        <div className="flex flex-col gap-1">
          <span className="eyebrow">ATS Compatibility</span>
          <h2 className="text-2xl font-display italic font-medium text-ink-900">
            Would this clear the filter?
          </h2>
        </div>
        <div className="text-right">
          <p className="font-mono text-3xl text-ink-900">{score}<span className="text-ink-400 text-base">/100</span></p>
          <span className="eyebrow" style={{ color: tier.color }}>{tier.label}</span>
        </div>
      </div>

      <p className="text-sm text-ink-600 py-4">
        Applicant Tracking Systems scan for structure and keywords before a human ever sees this resume.
        Here's what it picked up on.
      </p>

      <div className="flex flex-col divide-y divide-line">
        {suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-start gap-3 py-3">
            <span style={{ color: suggestion.type === "good" ? "#254d4a" : "#73321b" }}>
              {suggestion.type === "good" ? <CheckIcon /> : <FlagIcon />}
            </span>
            <p
              className="text-sm"
              style={{ color: suggestion.type === "good" ? "#254d4a" : "#73321b" }}
            >
              {suggestion.tip}
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-ink-400 italic pt-4 border-t border-line mt-4">
        Refine these points to move further through automated filters and into a recruiter's hands.
      </p>
    </div>
  )
}
export default ATS