import Main from "@/components/Main";
import { getHomeContent, languageAlternates } from "@/lib/homeContent";

const content = getHomeContent("us");
const title = content.metadata.title;
const description = content.metadata.description;
const socialImage = {
  url: "/home-images/About-AI-Coin-Identifier.png",
  width: 2402,
  height: 1422,
  alt: content.metadata.socialImageAlt,
};

export const metadata = {
  title,
  description,
  alternates: {
    canonical: "/",
    languages: languageAlternates,
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Coinora",
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export default function HomePage() {
  return <Main />;
}
