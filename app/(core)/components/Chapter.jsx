// app/components/Chapter.jsx
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faAtom,
  faBookOpen,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import Tag from "./Tag.jsx";
import Link from "next/link.js";
import useTranslation from "../hooks/useTranslation.ts";
import useCurriculum from "../hooks/useCurriculum.ts";
import { COLORS, LEVELS, DIFFICULTIES } from "../data/tags.js";
import { localizeTags } from "../data/curricula.js";

function Chapter(props) {
  const { t, meta } = useTranslation();
  const { curriculumId } = useCurriculum();
  const isCompleted = meta?.completed || false;
  const isBlog = props.isABlog;
  // The school level and difficulty are not shown on the Persian cards.
  const tags = isBlog
    ? localizeTags(props.tags, props, curriculumId)
    : props.tags;
  const primaryTag = tags?.[0];
  const secondaryTag = tags?.[1];
  const primaryColor = COLORS[primaryTag?.color]?.primary || "#00e6e6";
  const secondaryColor = COLORS[secondaryTag?.color]?.secondary || "#7dd3fc";

  return (
    <section
      id={props.id}
      className={`chapter-card ${isBlog ? "chapter-card--blog" : ""} ${
        props.detailed ? "chapter-card--detailed" : ""
      } ${isCompleted ? "notranslate" : ""}`}
    >
      {/* Stage */}
      <div
        className="chapter-card-stage"
        style={{
          "--chapter-accent": primaryColor,
          "--chapter-accent-2": secondaryColor,
        }}
      >
        {props.thumbnail ? (
          // Cards can use local or arbitrary external article images.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={props.thumbnail}
            alt={`${t(props.name)} thumbnail`}
            className="chapter-card-stage-img"
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="chapter-card-stage-fallback">
            <div className="chapter-card-generated-orbit chapter-card-generated-orbit--outer" />
            <div className="chapter-card-generated-orbit chapter-card-generated-orbit--inner" />
            <FontAwesomeIcon
              icon={faAtom}
              className="chapter-card-generated-icon"
            />
          </div>
        )}
        <div className="chapter-card-stage-grid" />
        <div className="chapter-card-stage-scan" />
        <div className="chapter-card-stage-glow" />
      </div>

      {/* Body */}
      <div className="chapter-card-body">
        <span className="chapter-card-eyebrow">
          {t(primaryTag?.name || "Physics")}
        </span>

        <h2>{t(props.name)}</h2>

        <p>{t(props.desc)}</p>

        {(!isBlog || props.detailed) && (
          <div className="chapter-card-meta">
            {props.readingTime > 0 && (
              <div className="chapter-card-metric">
                <FontAwesomeIcon icon={faClock} />
                <span className="chapter-card-metric-label">
                  {t("Read time")}
                </span>
                <span className="chapter-card-metric-value">
                  {props.readingTime} {t("min")}
                </span>
              </div>
            )}
            {props.relatedBlogSlug && (
              <div className="chapter-card-metric">
                <FontAwesomeIcon icon={faBookOpen} />
                <span className="chapter-card-metric-label">{t("Theory")}</span>
                <span className="chapter-card-metric-value">
                  {t("Available")}
                </span>
              </div>
            )}
          </div>
        )}

        {isBlog &&
          (() => {
            // Blog entries carry a long tag array (topics + level + difficulty).
            // Showing all of them turns the card into confetti — cap the card to
            // the first few and roll the rest into a count.
            const MAX_TAGS = 4;
            // School-level and difficulty tags are not categories here.
            const bodyTags = tags
              .slice(1)
              .filter((tag) => !LEVELS[tag.id] && !DIFFICULTIES[tag.id]);
            const shown = bodyTags.slice(0, MAX_TAGS);
            const overflow = bodyTags.length - shown.length;
            return (
              <div className="chapter-card-tags">
                {shown.map((tag, idx) => (
                  <Tag tag={tag} key={tag.id || idx} />
                ))}
                {overflow > 0 && (
                  <span className="chapter-card-tags-more">+{overflow}</span>
                )}
              </div>
            );
          })()}

        <Link href={isBlog ? `/blog/${props.slug}` : props.link}>
          {isBlog ? t("Go to blog") : t("Go to simulation")}
          <FontAwesomeIcon icon={faArrowRight} style={{ marginLeft: "10px" }} />
        </Link>
      </div>
    </section>
  );
}

export default Chapter;
