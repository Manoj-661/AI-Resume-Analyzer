import ResumeCard from "~/components/ResumeCard";
import Navbar from "../components/Navbar";
import type { Route } from "./+types/home";
import { resumes } from "../../constants";
import { usePuterStore } from "~/lib/puter";
import { useNavigate } from "react-router";
import { useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Resume Analyzer" },
    { name: "description", content: "Upload your resume and get instant AI-powered feedback on ATS compatibility, formatting, and content — helping you land more interviews." },
  ];
}

export default function Home() {

  const {auth} = usePuterStore();
  const navigate = useNavigate();

  useEffect( () => {
    if(!auth.isAuthenticated) navigate("/auth?next=/");
  }, [auth.isAuthenticated, navigate]);

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">

    <Navbar />

    <section className="main-section">
      <div className="page-heading">
        <span className="eyebrow">Application Log</span>
        <h1>Every submission, scored and on record.</h1>
        <h2>Review past entries or add a new one to see where it stands.</h2>
      </div>

      { resumes.length > 0 ? (
        <div className="resumes-section">
          {resumes.map((resume) => (
            <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 border border-dashed border-line py-16 px-8 w-full max-w-lg">
          <span className="eyebrow">Log is empty</span>
          <p className="text-ink-600 text-center text-sm">
            Nothing on record yet — upload a resume to open your first entry.
          </p>
        </div>
      )}
    </section>
  </main>
}

