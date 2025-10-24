import { Heart } from 'lucide-react';

const footerLinks = {
  navigation: [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ],
  sections: [
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
  ],
};

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-chart-2/5 opacity-50"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Meera Arthi Sri
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              UI/UX Designer passionate about creating beautiful, user-centered digital experiences.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors hover-elevate active-elevate-2 px-2 py-1 -mx-2 rounded-md"
                    data-testid={`footer-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Sections</h4>
            <ul className="space-y-3">
              {footerLinks.sections.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors hover-elevate active-elevate-2 px-2 py-1 -mx-2 rounded-md"
                    data-testid={`footer-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
            © 2025 Meera Arthi Sri. Crafted with
            <Heart className="h-4 w-4 text-primary fill-primary animate-pulse" />
            and creativity.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <polygon points="100,20 150,60 140,120 60,120 50,60" className="fill-chart-2" />
          <polygon points="100,40 130,70 125,110 75,110 70,70" className="fill-primary" />
        </svg>
      </div>
    </footer>
  );
}
