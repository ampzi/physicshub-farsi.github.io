import { Metadata } from "next";

const description =
  "نظریه فیزیک به‌صورت تعاملی: راهنماهای روشن و تصویری درباره مکانیک، موج، گرانش و بیشتر — هرکدام همراه شبیه‌سازی تعاملی فیزیک‌هاب.";

// `absolute` sets this index page's own <title>; `template` is what cascades to
// the /blog/[slug] articles (a plain-string title here would break that chain,
// leaving articles with no " | PhysicsHub" suffix). OG/Twitter titles keep the
// full brand inline — the template doesn't touch those.
export const metadata: Metadata = {
  title: {
    absolute: "وبلاگ فیزیک — نظریه تعاملی و راهنمای تصویری | فیزیک‌هاب",
    template: "%s | فیزیک‌هاب",
  },
  description,
  alternates: {
    canonical: "/blog",
    types: { "application/atom+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    url: "https://physicshub.github.io/blog",
    title: "وبلاگ فیزیک — نظریه تعاملی و راهنمای تصویری | فیزیک‌هاب",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "وبلاگ فیزیک — نظریه تعاملی و راهنمای تصویری | فیزیک‌هاب",
    description,
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
