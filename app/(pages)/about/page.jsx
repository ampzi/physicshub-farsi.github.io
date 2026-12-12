"use client";
import React from "react";
import Button from "../../(core)/components/Button";
import useTranslation from "../../(core)/hooks/useTranslation.ts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSliders,
  faSquareRootVariable,
  faMoon,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";
import chaptersData from "../../(core)/data/chapters.js";
import { formulas } from "../../(core)/data/formulas/index.js";

// Physics-only About page: what the site is, how it works and what it covers.
// No repo stats, no Discord, no community calls to action.
export default function About() {
  const { t, meta } = useTranslation();
  const isCompleted = meta?.completed || false;

  const principles = [
    { icon: faSliders, text: t("Live controls & theory side-by-side") },
    { icon: faSquareRootVariable, text: t("Math-accurate physics engines") },
    { icon: faMoon, text: t("Light/Dark mode native support") },
    { icon: faBookOpen, text: t("Visuals over Formulas:") },
  ];

  const chaptersCount = Array.isArray(chaptersData)
    ? chaptersData.length
    : chaptersData && typeof chaptersData === "object"
      ? Object.keys(chaptersData).length
      : 0;

  const stats = [
    {
      label: t("Interactive Simulations"),
      value: chaptersCount,
      helper: t("Hands-on experiments across physics topics."),
    },
    {
      label: t("Formulas"),
      value: formulas.length,
      helper: t(
        "Every formula used in our simulations and articles, each with its own identity card: what every symbol means, when the formula holds, a calculator, and where to see it in action."
      ),
    },
  ];

  return (
    <div className={`about-page ${isCompleted ? "notranslate" : ""}`}>
      <section className="about-hero">
        <div className="about-hero__text">
          <p className="about-eyebrow">{t("PhysicsHub community")}</p>
          <h1 className="title text-2xl">
            {t("Stop memorizing formulas.")} <br />{" "}
            {t("Start visualizing them.")}
          </h1>
          <p>
            <strong>{t("PhysicsHub")}</strong>{" "}
            {t(
              "turns abstract equations into reactive simulations. We are an open-source sandbox where students pull levers, change variables, and immediately see how the math behaves."
            )}
          </p>
          <p>
            {t(
              "Experience physics in real time, uncover the concepts behind the formulas, and instantly see how they apply to the real world."
            )}
          </p>
          <div className="about-cta">
            <Button link="/simulations" content={t("Explore simulations")} />
          </div>
        </div>

        <div className="about-stats-grid">
          {stats.map((stat) => (
            <div className="about-stat" key={stat.label}>
              <span className="about-stat__value">{stat.value}</span>
              <span className="about-stat__label">{stat.label}</span>
              <p>{stat.helper}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-panels">
        <article className="about-panel">
          <h2 className="text-2xl">{t("Why we built this")}</h2>
          <p>
            {t(
              "Most high-quality physics software is locked behind paywalls or stuck in old interfaces. PhysicsHub exists to deliver a modern, performant, and"
            )}{" "}
            <strong>{t("completely free")}</strong>{" "}
            {t("library that belongs to the community, not a corporation.")}
          </p>
          <ul className="about-list">
            <li>
              <strong>{t("Visuals over Formulas:")}</strong>{" "}
              {t("We prioritize interactive canvases.")}
            </li>
            <li>
              <strong>{t("Theory")}:</strong>{" "}
              {t("Write theory about simulations")}
            </li>
          </ul>
        </article>

        <article className="about-panel">
          <h2 className="text-2xl">{t("Built for accuracy")}</h2>
          <p>
            {t(
              "We don't just draw animations; we simulate the math. Every lab runs on a real-time physics engine to ensure that what you see on screen matches the reality of the equation."
            )}
          </p>
          <div className="about-chip-grid">
            {principles.map((principle) => (
              <span className="about-chip" key={principle.text}>
                <FontAwesomeIcon icon={principle.icon} /> {principle.text}
              </span>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
