export default function Footer() {
  return (
    <footer className="py-8 bg-black text-cream/40 text-sm">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 madpix. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cream transition-colors">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}