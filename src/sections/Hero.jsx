import { lazy, Suspense } from "react"
import Button from "../components/Button.jsx"
import { cvPath, words } from "../constants/index.js"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import AnimatedCounter from "../components/AnimatedCounter.jsx"
import useIdleAfterLoad from "../hooks/useIdleAfterLoad.js"
import { MOTION_OK } from "../hooks/useReducedMotion.js"
import CanvasErrorBoundary from "../components/CanvasErrorBoundary.jsx"

// Three.js, React Three Fiber and the post-processing stack are ~1 MB of JS.
// Keeping them out of the entry bundle lets the headline paint without waiting on them.
const HeroExperience = lazy(() => import("../components/HeroModels/HeroExperience.jsx"))

/**
 * The Hero section of the portfolio.
 * Displays a 3D animated room model, a marquee of words, and introductory text.
 */
const Hero = () => {
    // Boot the 3D scene once the page has loaded and the main thread is free
    const show3D = useIdleAfterLoad()

    useGSAP(() => {
        // With reduced motion the hero simply appears, and the 3D figure stays still
        const mm = gsap.matchMedia()
        mm.add(MOTION_OK, () => {
            // Master timeline — all clips start invisible
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            // 1. Background: zoom back from slightly enlarged
            tl.from(".hero-bg", {
                scale: 1.12,
                opacity: 0,
                duration: 1.6,
            })

                // 2. Headline lines: clip-path slide-up reveal, staggered
                .from(".hero-text .hero-line", {
                    y: 80,
                    opacity: 0,
                    clipPath: "inset(100% 0% 0% 0%)",
                    stagger: 0.18,
                    duration: 1,
                    ease: "power4.out",
                }, "-=1.0")

                // 3. Subtitle paragraph: gentle drift up + fade
                .from(".hero-subtitle", {
                    y: 24,
                    opacity: 0,
                    duration: 0.75,
                }, "-=0.5")

                // 4. CTA Button: scale + fade with a satisfying snap
                .from("#button", {
                    scale: 0.78,
                    opacity: 0,
                    duration: 0.55,
                    ease: "back.out(1.7)",
                }, "-=0.35")

                // 5. CV link fades in alongside the CTA
                .from(".hero-cv", { opacity: 0, duration: 0.55 }, "<");

            // Subtle continuous float on the 3D canvas figure
            gsap.to(".hero-3d-layout", {
                y: -12,
                duration: 3.5,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
            });
        })
        return () => mm.revert()
    });

    return (
        <section id="hero" className="relative overflow-hidden">
            <div className="hero-bg absolute top-0 z-10 left-0">
                {/* Decorative, and usually the LCP element: preloaded in index.html */}
                <img src="/images/bg.webp" alt="" width={418} height={327} fetchPriority="high" />
            </div>

            <div className="hero-layout">
                {/*LEFT CONTENT OF THE HERO SECTION*/}
                <header className="flex flex-col md:w-full desktop:w-1/2 justify-center w-screen md:px-18 desktop:pr-6 px-4">
                    <div className="flex flex-col gap-5">
                        <div className="hero-text">
                            {/* One heading for the page, shown as three lines. The label
                                gives screen readers one sentence instead of all eight
                                rotating words. */}
                            <h1 aria-label="Shaping ideas into real projects that deliver results">
                                <span className="hero-line block">Shaping
                                    <span className="slide">
                                        <span className="wrapper">
                                            {words.map((word) => (
                                                <span key={word.text} className="flex items-center md:gap-2.5 gap-0.5 pb-1">
                                                    <img
                                                        src={word.imgPath}
                                                        alt=""
                                                        className="desktop:size-[0.667em] md:size-8 size-6 md:p-1.5 p-1 rounded-full bg-white-50"
                                                    />
                                                    <span>{word.text}</span>
                                                </span>
                                            ))}
                                        </span>
                                    </span>
                                </span>
                                <span className="hero-line block">Into Real Projects</span>
                                <span className="hero-line block">That Deliver Results</span>
                            </h1>
                        </div>

                        <p className="hero-subtitle pointer-events-none text-white-50 relative z-9 md:text-xl desktop:text-[length:clamp(16px,1.6vw,20px)] text-lg">
                            I'm Isaac, a Full Stack Developer with a passion for <br />building innovative and user-friendly web applications
                        </p>

                        {/* Under md the CTA's face is ~15px taller than its h-10 box, hence the bigger row gap */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-8 md:gap-y-4">
                            <Button
                                className="md:w-78 md:h-14 w-57 h-10"
                                id="button"
                                text="See My Work"
                                to="/work"
                                scrollTarget="work"
                            />
                            <a
                                href={cvPath}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hero-cv relative z-20 flex items-center rounded-lg border border-white/25 px-5 md:h-14 h-10 text-white-50 md:text-base text-sm transition-colors duration-300 hover:border-white/60 hover:text-white"
                            >
                                Download CV
                            </a>
                        </div>
                    </div>
                </header>

                {/*RIGHT CONTENT OF THE HERO SECTION*/}
                <figure className="hero-3d-layout">
                    {show3D && (
                        <CanvasErrorBoundary>
                            <Suspense fallback={null}>
                                <HeroExperience />
                            </Suspense>
                        </CanvasErrorBoundary>
                    )}
                </figure>
            </div>

            <AnimatedCounter />
        </section>
    )
}

export default Hero
