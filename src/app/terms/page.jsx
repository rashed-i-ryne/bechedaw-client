import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="mx-auto max-w-4xl flex-1 space-y-4 px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-sidebar">Terms & Privacy</h1>
      <p className="text-sm leading-relaxed text-text-muted">All sellers on Bechedaw.com must pass admin verification before publishing items. Listings remain hidden until approved by moderation.</p>
      <p className="text-sm leading-relaxed text-text-muted">Online payments are processed securely through Stripe and verified server-side. Duplicate payments and duplicate reviews are strictly prevented.</p>
      <p className="text-sm leading-relaxed text-text-muted">Fraudulent, abusive, or misleading listings and reviews may be removed and accounts suspended without notice.</p>
    </main>
    <Footer />
  </div>
);

export default TermsPage;