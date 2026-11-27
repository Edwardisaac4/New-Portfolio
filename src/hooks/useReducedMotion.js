import { useSyncExternalStore } from "react"

const REDUCE = "(prefers-reduced-motion: reduce)"

/**
 * Media query for visitors who haven't asked for less motion. Animations go
 * inside `gsap.matchMedia().add(MOTION_OK, ...)` so they only run for them, and
 * GSAP reverts them by itself if the visitor turns the setting on mid-visit.
 */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"

/** Whether the device is set to reduce motion right now (for event handlers). */
export const prefersReducedMotion = () => window.matchMedia(REDUCE).matches

const subscribe = (onChange) => {
    const query = window.matchMedia(REDUCE)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
}

/**
 * True while the visitor's device is set to reduce motion, for components that
 * render differently (the 3D scenes, the flip cards). Updates live if they
 * change the setting.
 */
const useReducedMotion = () => useSyncExternalStore(subscribe, prefersReducedMotion)

export default useReducedMotion
