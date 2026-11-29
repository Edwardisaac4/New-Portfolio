import { useEffect } from "react"

/** The live site's address, for canonical links. */
export const SITE_URL = "https://new-portfolio-opal-five.vercel.app"

/** Finds the <head> element matching `selector`, creating it from `attrs` if missing. */
const headElement = (selector, tag, attrs) => {
    let el = document.head.querySelector(selector)
    if (!el) {
        el = document.createElement(tag)
        Object.entries(attrs).forEach(([name, value]) => el.setAttribute(name, value))
        document.head.append(el)
    }
    return el
}

/**
 * Sets the page's title, meta description and canonical link, so search results
 * and browser tabs show the right page rather than the home page's details from
 * index.html. Pages that shouldn't be indexed (the 404) get a robots noindex tag
 * and no canonical link.
 *
 * Link-preview crawlers don't run JavaScript, so shared links still use the
 * index.html preview tags; Google does run it and picks these up.
 *
 * @param {object} meta
 * @param {string} meta.title Full document title.
 * @param {string} meta.description One or two sentences about the page.
 * @param {string} [meta.path] Route path, e.g. "/work". Omit for noindex pages.
 * @param {boolean} [meta.noindex] Keep the page out of search results.
 */
const usePageMeta = ({ title, description, path, noindex = false }) => {
    useEffect(() => {
        document.title = title
        headElement('meta[name="description"]', "meta", { name: "description" }).setAttribute("content", description)

        const canonical = document.head.querySelector('link[rel="canonical"]')
        const robots = document.head.querySelector('meta[name="robots"]')
        if (noindex) {
            canonical?.remove()
            headElement('meta[name="robots"]', "meta", { name: "robots", content: "noindex" })
        } else {
            robots?.remove()
            headElement('link[rel="canonical"]', "link", { rel: "canonical" }).setAttribute("href", SITE_URL + path)
        }
    }, [title, description, path, noindex])
}

export default usePageMeta
