import {Link} from "react-router";
import ScoreCircle from "~/components/ScoreCircle";
import {useEffect, useState} from "react";
import {usePuterStore} from "~/lib/puter";

const ResumeCard = ({ resume: { id, companyName, jobTitle, feedback, imagePath } }: { resume: Resume }) => {
    const { fs } = usePuterStore();
    const [resumeUrl, setResumeUrl] = useState('');

    useEffect(() => {
        const loadResume = async () => {
            const blob = await fs.read(imagePath);
            if(!blob) return;
            let url = URL.createObjectURL(blob);
            setResumeUrl(url);
        }
        loadResume();
    }, [imagePath]);

    // Defensive fallback: if an incomplete entry (feedback still '') ever
    // reaches this component, show 0 instead of throwing on .overallScore.
    const overallScore = feedback && typeof feedback === "object" ? feedback.overallScore : 0;

    return (
        <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-1000">
            <div className="resume-card-header">
                <div className="flex flex-col gap-1 items-start">
                    <span className="eyebrow">Application</span>
                    {companyName && (
                        <h2 className="!text-black font-display italic font-medium text-2xl break-words">
                            {companyName}
                        </h2>
                    )}
                    {jobTitle && <h3 className="text-sm break-words text-ink-600 font-mono">{jobTitle}</h3>}
                    {!companyName && !jobTitle && (
                        <h2 className="!text-black font-display italic font-medium text-2xl">
                            Untitled Entry
                        </h2>
                    )}
                </div>
                <div className="flex-shrink-0">
                    <ScoreCircle score={overallScore} />
                </div>
            </div>

            {resumeUrl ? (
                <div className="w-full h-[350px] max-sm:h-[200px] overflow-hidden animate-in fade-in duration-1000">
                    <img
                        src={resumeUrl}
                        alt="resume"
                        className="w-full h-full object-cover object-top"
                    />
                </div>
            ) : (
                <div className="w-full h-[350px] max-sm:h-[200px] bg-paper-dim flex items-center justify-center">
                    <span className="eyebrow">Loading page...</span>
                </div>
            )}
        </Link>
    )
}
export default ResumeCard
