import { navLinks, menuLinks, cvPath } from "../constants";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

/**
 * Main navigation bar component.
 * Tracks scroll position to apply a blurred, semi-transparent background when scrolled down.
 * Below the `lg` breakpoint the page links move into a menu that the toggle button opens.
 */
const NavBar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleRef = useRef(null);
    const { pathname } = useLocation();

    // Close the menu whenever the page changes, including with the back and forward buttons
    const [menuPath, setMenuPath] = useState(pathname);
    if (menuPath !== pathname) {
        setMenuPath(pathname);
        setMenuOpen(false);
    }

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            if (scrollTop > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Escape closes the menu and puts focus back on the toggle
    useEffect(() => {
        if (!menuOpen) return;
        const handleKey = (e) => {
            if (e.key !== "Escape") return;
            setMenuOpen(false);
            toggleRef.current?.focus();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            {/* Dims the page behind the open menu; tapping it closes the menu */}
            {menuOpen && <div className="nav-backdrop" onClick={closeMenu} aria-hidden="true" />}

            <header className={`navbar ${scrolled ? 'scrolled' : 'not-scrolled'} ${menuOpen ? 'menu-open' : ''}`}>
                <div className="nav-container relative z-50">
                    <Link to="/" className="logo">
                        Isaac Edward
                    </Link>

                    <nav className="desktop" aria-label="Main">
                        <ul>
                            {navLinks.map(({link, name}) => {
                                const isActive = pathname === link;
                                return (
                                    <li key={name} className="group">
                                        <Link
                                            to={link}
                                            aria-current={isActive ? "page" : undefined}
                                            className={isActive ? 'text-blue-400 font-semibold' : ''}
                                        >
                                            <span>{name}</span>
                                            <span className={`underline ${isActive ? 'w-full bg-blue-400' : ''}`} />
                                        </Link>
                                    </li>
                                );
                            })}
                            {/* A plain link: the PDF isn't a route */}
                            <li className="group">
                                <a href={cvPath} target="_blank" rel="noopener noreferrer">
                                    <span>CV</span>
                                    <span className="underline" />
                                </a>
                            </li>
                        </ul>
                    </nav>

                    <div className="nav-actions">
                        <Link to="/contact" className="contact-btn group flex">
                            <div className="contact-inner">
                                <span>Let's Talk</span>
                            </div>
                        </Link>

                        <button
                            ref={toggleRef}
                            type="button"
                            className="menu-toggle"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-menu"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            onClick={() => setMenuOpen((open) => !open)}
                        >
                            {/* Three lines that turn into an X when the menu is open */}
                            <span className={`menu-line ${menuOpen ? 'rotate-45' : '-translate-y-1.5'}`} />
                            <span className={`menu-line ${menuOpen ? 'opacity-0' : ''}`} />
                            <span className={`menu-line ${menuOpen ? '-rotate-45' : 'translate-y-1.5'}`} />
                        </button>
                    </div>
                </div>

                <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                    <nav aria-label="Mobile">
                        <ul>
                            {menuLinks.map(({ link, name }) => {
                                const isActive = pathname === link;
                                return (
                                    <li key={name}>
                                        <Link
                                            to={link}
                                            onClick={closeMenu}
                                            aria-current={isActive ? "page" : undefined}
                                            className={isActive ? 'active' : ''}
                                        >
                                            {name}
                                        </Link>
                                    </li>
                                );
                            })}
                            <li>
                                <a href={cvPath} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                                    Download CV (PDF)
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    )
}

export default NavBar;
