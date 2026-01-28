import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import TrustedBySection from "@/components/trusted-by-section";
import AboutSection from "@/components/about-section";
import CompaniesSection from "@/components/companies-section";
import PortfolioSection from "@/components/portfolio-section";
import TalksSection from "@/components/talks-section";
import BlogSection from "@/components/blog-section";
import Footer from "@/components/footer";
import ScrollFadeWrapper from "@/components/scroll-fade-wrapper";

// Example articles data - replace with your own articles or fetch from an API
const sampleArticles = [
  {
    title: "Building Better Digital Products",
    link: "https://your-blog.com/article-1",
    pubDate: "2024-01-15",
    description:
      "Learn the fundamentals of creating user-centered digital products that scale.",
    image: "/images/portfolio/project-1.png",
  },
  {
    title: "The Future of UX Design",
    link: "https://your-blog.com/article-2",
    pubDate: "2024-01-10",
    description:
      "Exploring emerging trends and technologies shaping the future of user experience.",
    image: "/images/portfolio/project-2.png",
  },
  {
    title: "Growth Strategies for Startups",
    link: "https://your-blog.com/article-3",
    pubDate: "2024-01-05",
    description:
      "Practical growth tactics for early-stage startups looking to scale.",
    image: "/images/portfolio/project-3.png",
  },
  // Add more articles or fetch from your blog/CMS
];

export default function Home() {
  return (
    <main className="min-h-screen bg-linear-to-b from-gray-900 via-black to-gray-900">
      <Navbar />

      <ScrollFadeWrapper delay={100}>
        <HeroSection />
      </ScrollFadeWrapper>

      <ScrollFadeWrapper delay={200} id="trusted-by">
        <TrustedBySection />
      </ScrollFadeWrapper>

      <ScrollFadeWrapper delay={300}>
        <AboutSection />
      </ScrollFadeWrapper>

      {/* <ScrollFadeWrapper delay={350}>
        <CompaniesSection />
      </ScrollFadeWrapper> */}

      <ScrollFadeWrapper delay={400}>
        <PortfolioSection />
      </ScrollFadeWrapper>

      {/* <ScrollFadeWrapper delay={500}>
        <TalksSection />
      </ScrollFadeWrapper> */}

      <ScrollFadeWrapper delay={600}>
        <BlogSection
          articles={sampleArticles}
          showSection={sampleArticles.length > 0}
        />
      </ScrollFadeWrapper>

      <ScrollFadeWrapper delay={700}>
        <Footer />
      </ScrollFadeWrapper>
    </main>
  );
}
