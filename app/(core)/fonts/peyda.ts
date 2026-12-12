import localFont from "next/font/local";

// Peyda is the Persian UI face. The app exposes the family as
// `--font-peyda`; styles/base/fonts.css switches `--font-body` to it only
// when the document is in Persian (html[data-lang="fa"]), so English
// visitors never download the files.
//
// preload: false keeps the four woff2 files out of the initial request. They
// are only fetched when a rule actually uses the family.
export const peyda = localFont({
  src: [
    { path: "./PeydaWeb-Regular.woff2", weight: "400", style: "normal" },
    { path: "./PeydaWeb-Medium.woff2", weight: "500", style: "normal" },
    { path: "./PeydaWeb-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./PeydaWeb-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-peyda",
  display: "swap",
  preload: false,
  fallback: ["Tahoma", "Segoe UI", "sans-serif"],
});

export default peyda;
