import ScoreCircle from "~/components/ScoreCircle";

const getTier = (score: number) => {
    if (score >= 80) return { label: "Strong", color: "#254d4a" };
    if (score >= 60) return { label: "Fair", color: "#73321b" };
    return { label: "Weak", color: "#752522" };
};

const Category = ({ title, score }: { title: string, score: number }) => {
    const tier = getTier(score);
    return (
        <div className="flex flex-row items-center justify-between py-4 border-t border-line">
            <div className="flex flex-col gap-1">
                <p className="text-lg text-ink-900">{title}</p>
                <span
                    className="eyebrow w-fit px-2 py-0.5 border"
                    style={{ color: tier.color, borderColor: tier.color }}
                >
                    {tier.label}
                </span>
            </div>
            <p className="font-mono text-xl text-ink-900">
                {score}<span className="text-ink-400 text-sm">/100</span>
            </p>
        </div>
    )
}

const Summary = ({ feedback }: { feedback: Feedback }) => {
    return (
        <div className="bg-white border border-line w-full">
            <div className="flex flex-row items-center p-6 gap-6 border-b border-line">
                <ScoreCircle score={feedback.overallScore} />
                <div className="flex flex-col gap-1 mt-2">
                    <span className="eyebrow">Overall Rating</span>
                    <h2 className="text-2xl font-display italic font-medium text-ink-900">
                        This is how the entry scored
                    </h2>
                    <p className="text-sm text-ink-600">
                        Based on tone, content, structure, and skills — weighted together below.
                    </p>
                </div>
            </div>
            <div className="px-6">
                <Category title="Tone & Style" score={feedback.toneAndStyle.score} />
                <Category title="Content" score={feedback.content.score} />
                <Category title="Structure" score={feedback.structure.score} />
                <Category title="Skills" score={feedback.skills.score} />
            </div>
        </div>
    )
}
export default Summary