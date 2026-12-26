import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AboutPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="mx-auto max-w-4xl flex-1 px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-sidebar">About Bechedaw.com</h1>
      <p className="mt-4 text-base leading-relaxed text-text-muted">
        Bechedaw.com replaces fragmented social-media buy-and-sell groups with a verified, structured, and trustworthy marketplace for pre-owned goods across Bangladesh. Every seller is manually reviewed, listings undergo moderation before appearing publicly, and online payments are verified server-side.
      </p>
    </main>
    <Footer />
  </div>
);

export default AboutPage;