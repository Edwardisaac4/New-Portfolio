import { useRef, useLayoutEffect, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TitleHeader from "../components/TitleHeader";
import ContactForm from "../components/ContactForm";
import { socialImgs } from "../constants";
import useInView from "../hooks/useInView";
import { MOTION_OK } from "../hooks/useReducedMotion";
import CanvasErrorBoundary from "../components/CanvasErrorBoundary";

gsap.registerPlugin(ScrollTrigger);

// ── 3D Background Element ──
// Loaded on demand: Three.js is only fetched once the section nears the viewport.
const WireframeGlobeCanvas = lazy(() => import("../components/Globes/WireframeGlobeCanvas.jsx"));

/**
 * The homepage Contact section.
 * Pairs the 3D globe and social links with the shared ContactForm, which owns
 * the EmailJS wiring. The full-page version lives at /contact.
 */
const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const globeContainerRef = useRef(null);
  // Create the globe's WebGL canvas only when it gets close, and pause it when scrolled away
  const { inView: globeInView, hasEntered: globeHasEntered } = useInView(globeContainerRef, { rootMargin: "200px" });

  // GSAP Animations. With reduced motion the section isn't pinned and nothing
  // slides in: the globe and form are simply there, and the button stays put.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Pinning the section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1500",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          pinReparent: true,
        },
      });

      // Globe parallax entrance
      tl.fromTo(
        globeContainerRef.current,
        { scale: 0.5, opacity: 0, x: -200 },
        { scale: 1, opacity: 1, x: 0, duration: 1, ease: "power3.out" }
      );

      // Form slide in
      tl.fromTo(
        formRef.current,
        { x: 300, opacity: 0, rotateY: 15 },
        { x: 0, opacity: 1, rotateY: 0, duration: 1, ease: "power3.out" },
        "-=0.6"
      );

      // Hold at end so the unpin doesn't snap immediately
      tl.to({}, { duration: 0.5 });

      // Magnetic Button effect for submit
      const btn = formRef.current?.querySelector(".magnetic-btn");
      if (btn) {
        const moveBtn = (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
          gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
        };
        const resetBtn = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        };
        btn.addEventListener("mousemove", moveBtn);
        btn.addEventListener("mouseleave", resetBtn);
        return () => {
          btn.removeEventListener("mousemove", moveBtn);
          btn.removeEventListener("mouseleave", resetBtn);
        };
      }
    }, sectionRef);

    return () => mm.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20 md:px-10 lg:flex-row lg:items-center lg:gap-20">

        {/* Left Side - 3D Globe & Socials */}
        <div className="relative z-10 flex w-full flex-col items-center justify-center lg:w-1/2 lg:items-start" style={{ height: "60vh" }}>

          <div className="mb-8 w-full text-center lg:text-left">
            <TitleHeader title="Let's Talk" sub="📬 Ready to innovate together?" />
          </div>

          <div ref={globeContainerRef} className="relative h-[400px] w-full md:h-[500px]">
            {/* Ambient background glow behind globe */}
            <div className="absolute inset-0 left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[100px]" />
            {globeHasEntered && (
              <CanvasErrorBoundary>
                <Suspense fallback={null}>
                  <WireframeGlobeCanvas active={globeInView} />
                </Suspense>
              </CanvasErrorBoundary>
            )}
          </div>

          {/* Social Links */}
          <div className="mt-8 flex w-full flex-wrap justify-center gap-4 sm:gap-6 lg:justify-start">
            {socialImgs.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith("http") ? "_blank" : undefined}
                rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                title={social.name}
                aria-label={social.name}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black-200/50 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:border-blue-400 hover:bg-blue-500/10 hover:shadow-[0_0_20px_rgba(82,174,255,0.4)]"
              >
                <img src={social.imgPath} alt="" width={20} height={20} loading="lazy" className="h-5 w-5 object-contain" style={{ filter: "invert(1) brightness(2)" }} />
              </a>
            ))}
          </div>

          {/* Link through to the dedicated contact page */}
          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-2 self-center font-mono text-xs uppercase tracking-[0.2em] text-white/50 transition-colors duration-300 hover:text-blue-400 lg:self-start"
          >
            Or view all contact options
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Right Side - Glassmorphism Contact Form */}
        <div className="relative z-20 mt-10 w-full lg:mt-0 lg:w-1/2" style={{ perspective: "1200px" }}>
          <ContactForm cardRef={formRef} />
        </div>

      </div>
    </section>
  );
};

export default Contact;
