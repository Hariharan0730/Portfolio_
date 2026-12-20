
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import "../styles/components/navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { name: "Home", path: "/", end: true },
        { name: "About", path: "/about" },
        { name: "Skills", path: "/skills" },
        { name: "Projects", path: "/projects" },
        { name: "Connect", path: "/contact" },
    ];

    const activeItem =
        navItems.find((item) =>
            item.end
                ? location.pathname === item.path
                : location.pathname.startsWith(item.path)
        ) || navItems[0];

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    return (
        <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
            <nav className="nav-container">
                <Link
                    to="/"
                    className="footer-logo"
                    onClick={() => setMenuOpen(false)}
                >
                    <span>PORTFOLIO</span>
                    <sup>®</sup>
                </Link>

                <ul className="nav-links">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink to={item.path} end={item.end}>
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    className={`mobile-menu-toggle ${
                        menuOpen ? "toggle-active" : ""
                    }`}
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <RxCross2 size={22} /> : <RxHamburgerMenu size={22}/>}
                </button>
            </nav>

            <div
                id="mobile-navigation"
                className={`mobile-nav-panel ${
                    menuOpen ? "panel-visible" : ""
                }`}
                aria-hidden={!menuOpen}
            >
                <div className="spotlight-content">
                    <span className="spotlight-label">
                        FOCUS / NAVIGATION
                    </span>

                    <h2 className="spotlight-current">
                        {activeItem.name}
                    </h2>

                    <div className="spotlight-links">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                tabIndex={menuOpen ? 0 : -1}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `spotlight-link ${
                                        isActive ? "spotlight-active" : ""
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </div>

                    <span className="spotlight-destination">
                        YOUR NEXT DESTINATION
                    </span>
                </div>

                <div className="spotlight-hint">
                    TAP MENU TO OPEN · {activeItem.name.toUpperCase()}
                </div>
            </div>

            <div
                className={`mobile-nav-backdrop ${
                    menuOpen ? "backdrop-visible" : ""
                }`}
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
            />
        </header>
    );
}

export default Navbar;
