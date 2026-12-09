import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

const linkClass = ({ isActive }) =>
  `${styles.link} ${isActive ? styles.active : ""}`;

export default function Navbar() {
  return (
    <aside className={styles.sidebar}>
      <NavLink
        to="/"
        end
        className={styles.brand}
        aria-label="RestoGo dashboard"
      >
        <span className={styles.brandMark} aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="16" cy="16" r="6.4" stroke="currentColor" strokeWidth="1.4" />
            <path d="M4 5v8m3-8v4.5a3 3 0 0 1-3 3M5.5 13v13" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
          </svg>
        </span>
        <span className={styles.brandWords}>
          <span className={styles.brandName}>Resto<span>Go</span></span>
          <span className={styles.brandNote}>RESTAURANT DESK</span>
        </span>
      </NavLink>

      <p className={styles.sectionLabel}>Workspace</p>
      <nav className={styles.links} aria-label="Main navigation">
        <NavLink to="/orders" end className={linkClass}>
          <span className={styles.linkIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M6 4.75h12a1.25 1.25 0 0 1 1.25 1.25v12A1.25 1.25 0 0 1 18 19.25H6A1.25 1.25 0 0 1 4.75 18V6A1.25 1.25 0 0 1 6 4.75Z" />
              <path d="M8.5 9h7m-7 3.5h7m-7 3.5h4" />
            </svg>
          </span>
          <span>Orders</span>
          <span className={styles.linkArrow} aria-hidden="true">↗</span>
        </NavLink>
        <NavLink to="/tables" end className={linkClass}>
          <span className={styles.linkIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="4.75" y="4.75" width="6" height="6" rx="1" />
              <rect x="13.25" y="4.75" width="6" height="6" rx="1" />
              <rect x="4.75" y="13.25" width="6" height="6" rx="1" />
              <rect x="13.25" y="13.25" width="6" height="6" rx="1" />
            </svg>
          </span>
          <span>Tables</span>
          <span className={styles.linkArrow} aria-hidden="true">↗</span>
        </NavLink>
        <NavLink to="/menu" end className={linkClass}>
          <span className={styles.linkIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 6.25h14M5 12h14M5 17.75h8" />
              <circle cx="18" cy="17.75" r="1.25" />
            </svg>
          </span>
          <span>Menu</span>
          <span className={styles.linkArrow} aria-hidden="true">↗</span>
        </NavLink>
        <NavLink to="/kitchen" className={linkClass}>
          <span className={styles.linkIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5.25 11.25h13.5l-1.1 7H6.35l-1.1-7Z" />
              <path d="M4 9.25h16M9 6.5c0-1 .75-1.25.75-2.25M14 6.5c0-1 .75-1.25.75-2.25" />
            </svg>
          </span>
          <span>Kitchen</span>
          <span className={styles.linkArrow} aria-hidden="true">↗</span>
        </NavLink>
        <NavLink to="/reports" className={linkClass}>
          <span className={styles.linkIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4.75 19.25h14.5" />
              <path d="M7.25 16V10m4.75 6V5.75m4.75 10.25v-4" />
            </svg>
          </span>
          <span>Reports</span>
          <span className={styles.linkArrow} aria-hidden="true">↗</span>
        </NavLink>
      </nav>

    </aside>
  );
}
