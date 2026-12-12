// app/(pages)/simulations/layout.tsx
import { Metadata } from "next";

const description =
  "یک آزمایشگاه فیزیک آنلاین و رایگان: شبیه‌سازی تعاملی و بی‌درنگ آونگ، پرتابه، فنر، گرانش، برخورد و بیشتر را اجرا کنید. متغیرها را تغییر دهید و پاسخ ریاضیات را ببینید.";

// Applies to the /simulations index. Each /simulations/[id] page overrides
// title, description, canonical and robots in its own generateMetadata.
// `absolute` sets this index page's own <title>; `template` is what cascades to
// the /simulations/[id] pages (a plain-string title here would break that chain).
// OG/Twitter titles keep the full brand inline — the template doesn't touch those.
export const metadata: Metadata = {
  title: {
    absolute: "شبیه‌سازی‌های تعاملی فیزیک | فیزیک‌هاب",
    template: "%s | فیزیک‌هاب",
  },
  description,
  alternates: { canonical: "/simulations" },
  openGraph: {
    type: "website",
    url: "https://physicshub.github.io/simulations",
    title: "شبیه‌سازی‌های تعاملی فیزیک | فیزیک‌هاب",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "شبیه‌سازی‌های تعاملی فیزیک | فیزیک‌هاب",
    description,
  },
};

export default function SimulationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
