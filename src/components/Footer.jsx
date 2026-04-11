const Footer = () => (
  <footer className="border-t border-border bg-card/50">
    <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
      <p className="font-display text-lg font-semibold text-foreground">Inkwell</p>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Inkwell. Crafted with care.
      </p>
    </div>
  </footer>
);

export default Footer;
