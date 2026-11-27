import { Link } from "react-router-dom"
import { prefersReducedMotion } from "../hooks/useReducedMotion.js"

/**
 * A call-to-action link that smoothly scrolls to a section of the current page.
 *
 * It is a real link to `to`, so opening it in a new tab works, and so does a
 * click before the target section has been added to the page. Once the section
 * with the id `scrollTarget` is on the page, a plain click scrolls to it instead,
 * stopping just below the fixed navbar.
 *
 * @param {Object} props - Component properties.
 * @param {string} props.className - Additional CSS classes.
 * @param {string} props.id - The link's own id (the hero animates it as #button).
 * @param {string} props.text - The text to display inside the button.
 * @param {string} props.to - The page to go to when the section isn't available.
 * @param {string} props.scrollTarget - The id of the section to scroll to.
 */
const Button = ({ className, id, text, to, scrollTarget }) => {
    const handleClick = (e) => {
        // Leave new-tab and new-window clicks to the browser
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return

        const target = document.getElementById(scrollTarget)
        if (!target) return // Not on the page yet, so follow the link instead

        e.preventDefault()
        const navbarHeight = document.querySelector(".navbar")?.offsetHeight ?? 0
        window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - navbarHeight,
            behavior: prefersReducedMotion() ? "instant" : "smooth",
        })
    }

    return (
        <Link to={to} id={id} onClick={handleClick} className={`${className ?? ''} cta-wrapper`}>
            <div className="cta-button group">
                <div className="bg-circle" />
                <p className="text">{text}</p>
                <div className="arrow-wrapper">
                    <img src="/images/arrow-down.svg" alt="" width={20} height={20} />
                </div>
            </div>
        </Link>
    )
}

export default Button
