import { useRef, useState, useEffect } from 'react'
import useReducedMotion from '../hooks/useReducedMotion.js'

/**
 * LazyVideo — defers binding the video `src` and `poster` until the element is near the viewport.
 * This prevents GTmetrix / Lighthouse from downloading the whole video set on initial paint.
 * Once loaded, the video auto-plays when visible and pauses when scrolled away.
 * With reduced motion it shows only its poster: nothing plays by itself, and the
 * video isn't downloaded.
 *
 * Shared by the homepage showcase (src/sections/ShowCase.jsx) and the
 * dedicated work page (src/pages/WorkPage.jsx), which renders every project at once.
 */
const LazyVideo = ({ src, poster, className }) => {
    const videoRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;
        if (reducedMotion) el.pause(); // the setting can change mid-visit

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // The poster shows until the first frame is ready. It's set here
                    // rather than as a prop so off-screen cards don't download theirs.
                    if (poster) el.poster = poster;
                    if (reducedMotion) return;

                    if (!isLoaded) {
                        el.src = src;
                        el.load();
                        setIsLoaded(true);
                    }
                    el.play().catch(() => {});
                } else {
                    el.pause();
                }
            },
            { rootMargin: '300px', threshold: 0.1 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [src, poster, isLoaded, reducedMotion]);

    return (
        <video
            ref={videoRef}
            loop
            playsInline
            muted
            preload="none"
            className={className}
        />
    );
};

export default LazyVideo;
