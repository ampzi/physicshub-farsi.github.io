import { Metadata } from "next";

const description =
  "فیزیک‌هاب کتابخانه‌ای رایگان و متن‌باز از شبیه‌سازی‌های تعاملی فیزیک است که جامعه کاربران آن را می‌سازد. بخوانید چه کسانی آن را می‌سازند، چرا هست و موتور فیزیک چطور کار می‌کند.";

// The root layout's `title.template` appends " | PhysicsHub"; keep the brand out
// of this `title` to avoid "… PhysicsHub | PhysicsHub". OG/Twitter titles below
// are not templated, so they keep the standalone form.
export const metadata: Metadata = {
  title: "درباره ما — فیزیک تعاملی متن‌باز، ساخته‌شده با جامعه",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "https://physicshub.github.io/about",
    title: "درباره فیزیک‌هاب — فیزیک تعاملی متن‌باز",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "درباره فیزیک‌هاب — فیزیک تعاملی متن‌باز",
    description,
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
