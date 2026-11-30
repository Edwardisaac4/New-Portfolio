import { Link, useLocation } from "react-router-dom";
import NavBar from "../components/NavBar";
import usePageMeta from "../hooks/usePageMeta.js";

/**
 * Shown for any URL that doesn't match a route. vercel.json sends every path
 * to index.html, so without this a mistyped link showed an empty black page.
 */
const NotFoundPage = () => {
    usePageMeta({
        title: "Page not found | Isaac Edward",
        description: "This page doesn't exist on Isaac Edward's portfolio.",
        noindex: true,
    });

    const { pathname } = useLocation();

    return (
        <div className="bg-black text-white min-h-screen flex flex-col overflow-hidden">
            <NavBar />

            <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
                <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] text-blue-400 mb-3">
                    Error 404
                </p>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white-50 to-blue-400 bg-clip-text text-transparent mb-6">
                    Page not found
                </h1>
                <p className="text-base sm:text-lg text-white-500 leading-relaxed max-w-xl mb-10">
                    There's nothing at <span className="font-mono text-white/80 break-all">{pathname}</span>.
                    It may have moved, or the link may have a typo.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base tracking-wide transition-all duration-300 shadow-[0_0_30px_rgba(59,130,246,0.35)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)]"
                    >
                        ← Back to Home
                    </Link>
                    <Link
                        to="/work"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-bold text-sm sm:text-base tracking-wide transition-all duration-300"
                    >
                        See My Work →
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default NotFoundPage;
