export default function Footer() {
  return (
    <footer className="bg-surface-dark py-10 border-t border-white/8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-heading font-bold text-sm text-[hsl(var(--surface-dark-foreground))]">
          GOPI <span className="text-gradient-amber">Trading</span> & Transporting
        </div>
        <div className="text-white/40 text-xs text-center">
          GSTIN: 19ABCFG5050H1ZH · MSME: UDYAM-WB-10-0185362 · DPIIT Recognized
        </div>
        <div className="text-white/40 text-xs">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
