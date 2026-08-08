import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";
import Navbar from "~/components/Navbar";

const WipeApp = () => {
    const { auth, isLoading, error, fs, kv } = usePuterStore();
    const navigate = useNavigate();
    const [files, setFiles] = useState<FSItem[]>([]);
    const [confirming, setConfirming] = useState(false);
    const [wiping, setWiping] = useState(false);

    
    useEffect(() => {
        if (!import.meta.env.DEV) {
            navigate("/", { replace: true });
        }
    }, []);

    const loadFiles = async () => {
        const files = (await fs.readDir("./")) as FSItem[];
        setFiles(files || []);
    };

    useEffect(() => {
        loadFiles();
    }, []);

    useEffect(() => {
        if (!isLoading && !auth.isAuthenticated) {
            navigate("/auth?next=/wipe");
        }
    }, [isLoading]);

    const handleDelete = async () => {
        setWiping(true);
        await Promise.all(files.map((file) => fs.delete(file.path)));
        await kv.flush();
        await loadFiles();
        setWiping(false);
        setConfirming(false);
    };

    if (isLoading) {
        return <div className="p-8 font-mono text-sm text-ink-600">Loading...</div>;
    }
    if (error) {
        return <div className="p-8 font-mono text-sm text-badge-red-text">Error: {error}</div>;
    }

    return (
        <main className="bg-[url('/images/bg-small.svg')] bg-cover min-h-screen">
            <Navbar />
            <section className="main-section max-w-2xl">
                <div className="page-heading py-12">
                    <span className="eyebrow">Dev Utility</span>
                    <h1>Clear the ledger.</h1>
                    <h2>Signed in as {auth.user?.username} — this deletes every file and entry in this Puter account.</h2>
                </div>

                <div className="w-full bg-white border border-line p-6">
                    <p className="eyebrow pb-3">Files on record ({files.length})</p>
                    <div className="flex flex-col divide-y divide-line max-h-64 overflow-y-auto">
                        {files.length === 0 ? (
                            <p className="text-sm text-ink-400 py-3">Nothing stored — you're already clean.</p>
                        ) : (
                            files.map((file) => (
                                <p key={file.id} className="text-sm font-mono text-ink-600 py-2">
                                    {file.name}
                                </p>
                            ))
                        )}
                    </div>
                </div>

                <div className="w-full flex flex-col items-start gap-3 mt-6">
                    {!confirming ? (
                        <button
                            className="font-mono text-xs uppercase tracking-widest text-badge-red-text border border-badge-red-text px-5 py-3 hover:bg-badge-red transition-colors"
                            onClick={() => setConfirming(true)}
                            disabled={files.length === 0}
                        >
                            Wipe App Data
                        </button>
                    ) : (
                        <div className="flex flex-col gap-3 w-full border border-badge-red-text p-4">
                            <p className="text-sm text-badge-red-text">
                                This permanently deletes {files.length} file(s) and every saved resume entry. This can't be undone.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    className="font-mono text-xs uppercase tracking-widest bg-badge-red-text text-white px-4 py-2"
                                    onClick={handleDelete}
                                    disabled={wiping}
                                >
                                    {wiping ? "Wiping..." : "Yes, wipe everything"}
                                </button>
                                <button
                                    className="font-mono text-xs uppercase tracking-widest border border-line px-4 py-2"
                                    onClick={() => setConfirming(false)}
                                    disabled={wiping}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};
export default WipeApp;
