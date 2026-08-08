import { cn } from "~/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
} from "../components/Accordion";

const getTier = (score: number) => {
  if (score > 69) return { label: "Strong", color: "#254d4a" };
  if (score > 39) return { label: "Fair", color: "#73321b" };
  return { label: "Weak", color: "#752522" };
};

const CheckIcon = ({ className = "size-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const FlagIcon = ({ className = "size-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v5M12 16.5h.01" />
    <circle cx="12" cy="12" r="9" />
  </svg>
);

const ScoreTag = ({ score }: { score: number }) => {
  const tier = getTier(score);
  return (
      <div
          className="flex flex-row gap-2 items-center px-2 py-0.5 border font-mono text-xs uppercase tracking-widest"
          style={{ color: tier.color, borderColor: tier.color }}
      >
        {score > 69 ? <CheckIcon className="size-3" /> : <FlagIcon className="size-3" />}
        <p>{score}/100 · {tier.label}</p>
      </div>
  );
};

const CategoryHeader = ({
                          title,
                          categoryScore,
                        }: {
  title: string;
  categoryScore: number;
}) => {
  return (
      <div className="flex flex-row gap-4 items-center py-2">
        <p className="text-xl font-display italic font-medium text-ink-900">{title}</p>
        <ScoreTag score={categoryScore} />
      </div>
  );
};

const CategoryContent = ({
                           tips,
                         }: {
  tips: { type: "good" | "improve"; tip: string; explanation: string }[];
}) => {
  return (
      <div className="flex flex-col gap-4 items-center w-full">
        <div className="bg-paper-dim border border-line w-full px-5 py-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tips.map((tip, index) => (
              <div className="flex flex-row gap-2 items-start" key={index}>
                <span style={{ color: tip.type === "good" ? "#254d4a" : "#73321b" }}>
                  {tip.type === "good" ? <CheckIcon /> : <FlagIcon />}
                </span>
                <p className="text-sm text-ink-600">{tip.tip}</p>
              </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 w-full">
          {tips.map((tip, index) => (
              <div
                  key={index + tip.tip}
                  className="flex flex-col gap-2 border p-4"
                  style={{
                    borderColor: tip.type === "good" ? "#254d4a" : "#73321b",
                    color: tip.type === "good" ? "#254d4a" : "#73321b",
                  }}
              >
                <div className="flex flex-row gap-2 items-center">
                  {tip.type === "good" ? <CheckIcon /> : <FlagIcon />}
                  <p className="text-sm font-semibold">{tip.tip}</p>
                </div>
                <p className="text-sm">{tip.explanation}</p>
              </div>
          ))}
        </div>
      </div>
  );
};

const Details = ({ feedback }: { feedback: Feedback }) => {
  return (
      <div className="flex flex-col gap-4 w-full">
        <Accordion>
          <AccordionItem id="tone-style">
            <AccordionHeader itemId="tone-style">
              <CategoryHeader
                  title="Tone & Style"
                  categoryScore={feedback.toneAndStyle.score}
              />
            </AccordionHeader>
            <AccordionContent itemId="tone-style">
              <CategoryContent tips={feedback.toneAndStyle.tips} />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem id="content">
            <AccordionHeader itemId="content">
              <CategoryHeader
                  title="Content"
                  categoryScore={feedback.content.score}
              />
            </AccordionHeader>
            <AccordionContent itemId="content">
              <CategoryContent tips={feedback.content.tips} />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem id="structure">
            <AccordionHeader itemId="structure">
              <CategoryHeader
                  title="Structure"
                  categoryScore={feedback.structure.score}
              />
            </AccordionHeader>
            <AccordionContent itemId="structure">
              <CategoryContent tips={feedback.structure.tips} />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem id="skills">
            <AccordionHeader itemId="skills">
              <CategoryHeader
                  title="Skills"
                  categoryScore={feedback.skills.score}
              />
            </AccordionHeader>
            <AccordionContent itemId="skills">
              <CategoryContent tips={feedback.skills.tips} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
  );
};

export default Details;
