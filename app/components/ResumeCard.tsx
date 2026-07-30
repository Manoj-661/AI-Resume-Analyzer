import { Link } from "react-router"
import ScoreCircle from "./ScoreCircle"

const ResumeCard = ({ resume: {id, companyName, jobTitle, feedback, imagePath} }: { resume: any }) => {
  return (
    <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-500">
      <div className="resume-card-header">
        <div className="flex flex-col gap-1 items-start">
          <span className="eyebrow">Application</span>
          <h2 className="!text-black font-display italic font-medium text-2xl break-words">
            {companyName}
          </h2>
          <h3 className="text-sm break-words text-ink-600 font-mono">{jobTitle}</h3>
        </div>

        <div className="flex-shrink-0">
          <ScoreCircle score={feedback.overallScore} />
        </div>
      </div>

      <div className="w-full h-[320px] overflow-hidden">
        <img
          src={imagePath}
          alt="resume"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </Link>
  )
}

export default ResumeCard
