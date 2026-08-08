import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import {usePuterStore} from "~/lib/puter";
import {Link, useNavigate} from "react-router";
import {useEffect, useState} from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  const { auth, kv } = usePuterStore();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  useEffect(() => {
    if(!auth.isAuthenticated) navigate('/auth?next=/');
  }, [auth.isAuthenticated])

  useEffect(() => {
    const loadResumes = async () => {
      setLoadingResumes(true);
      const resumes = (await kv.list('resume:*', true)) as KVItem[];
      const parsedResumes = resumes?.map((resume) => (
          JSON.parse(resume.value) as Resume
      ))
      // Only show entries where the AI analysis actually completed.
      // Interrupted/failed uploads leave behind a record with feedback: ''
      // (saved as a checkpoint before the AI call runs) — filter those out.
      const completeResumes = (parsedResumes || []).filter(
          (resume) => resume.feedback && typeof resume.feedback === 'object'
      );
      setResumes(completeResumes);
      setLoadingResumes(false);
    }
    loadResumes()
  }, []);

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar />
    <section className="main-section">
      <div className="page-heading py-16">
        <span className="eyebrow">Application Log</span>
        {!loadingResumes && resumes?.length === 0 ? (
            <>
              <h1>Nothing on the books yet.</h1>
              <h2>Upload your first resume and we'll open a case file for it.</h2>
            </>
        ): (
          <>
            <h1>Every submission, scored and on record.</h1>
            <h2>Review past entries or add a new one to see where it stands.</h2>
          </>
        )}
      </div>

      {loadingResumes && (
          <div className="flex flex-col items-center justify-center gap-3">
            <img src="/images/resume-scan-2.gif" className="w-[200px]" />
            <span className="eyebrow">Pulling the log...</span>
          </div>
      )}

      {!loadingResumes && resumes.length > 0 && (
        <div className="resumes-section">
          {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      )}

      {!loadingResumes && resumes?.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-6 gap-4 border border-dashed border-line py-16 px-8 w-full max-w-lg">
            <span className="eyebrow">Log is empty</span>
            <Link to="/upload" className="primary-button w-fit">
              + New Entry
            </Link>
          </div>
      )}
    </section>
  </main>
}

