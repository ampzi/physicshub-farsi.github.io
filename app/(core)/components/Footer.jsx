"use client";
import Link from "next/link";
import BackToTopButton from "./BackToTop";
import { useFeedback } from "../context/FeedbackProvider";
import useTranslation from "../hooks/useTranslation";

// Persian build: site pages only. No contribute page, no GitHub or Discord.
const links = [
  { label: "Home", to: "/" },
  { label: "Simulations", to: "/simulations" },
  { label: "Blog", to: "/blog" },
  { label: /* i18n */ "Formulas", to: "/formulas" },
  { label: "About", to: "/about" },
  { label: "Privacy Policy", to: "/privacy" },
];

function Footer() {
  const year = new Date().getFullYear();
  const { openFeedback } = useFeedback();
  const { t, meta } = useTranslation();
  const isCompleted = meta?.completed || false;

  return (
    <footer className={isCompleted ? "notranslate" : ""}>
      <div className="footer-content">
        <div className="footer-section footer-about">
          <h3>PhysicsHub</h3>
          <p>
            {t(
              "A small web application to help student understand physics with cool interactive simulations and easily understandable theory."
            )}
          </p>
        </div>
        <div className="footer-section footer-links">
          <h3 className="footer-center">{t("Quick Links")}</h3>
          <ul>
            {links.map(({ to, label }) => (
              <li key={to}>
                <div className="footer-links-dot" />
                <Link href={to}>{t(label)}</Link>
              </li>
            ))}
            <li>
              <div className="footer-links-dot" />
              <a onClick={openFeedback} style={{ cursor: "pointer" }}>
                {t("Leave Feedback")}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        {/* dir="ltr": in an RTL page the © symbol would jump to the end. */}
        <p dir="ltr">&copy; {year} PhysicsHub</p>
        <BackToTopButton />
      </div>
    </footer>
  );
}

export default Footer;
