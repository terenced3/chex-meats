import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Link as ScrollLink } from "react-scroll";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
    { name: "Ecosystem", to: "ecosystem" },
    { name: "Sustainability", to: "sustainability" },
    { name: "Roadmap", to: "roadmap" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            {/* Logo could be an image, using text for now */}
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
              C
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-xl leading-none ${isScrolled ? "text-foreground" : "text-white"}`}>
                Chex Meats
              </span>
              <span className={`text-xs tracking-wider ${isScrolled ? "text-muted-foreground" : "text-white/80"}`}>
                PRIVATE LIMITED
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              className={`text-sm font-medium cursor-pointer transition-colors hover:text-secondary ${
                isScrolled ? "text-foreground/80" : "text-white/90"
              }`}
            >
              {link.name}
            </ScrollLink>
          ))}
          <ScrollLink to="contact" smooth={true} duration={500}>
            <Button 
              size="sm" 
              className={`${
                isScrolled 
                  ? "bg-primary text-white hover:bg-primary/90" 
                  : "bg-white text-primary hover:bg-white/90"
              }`}
            >
              Contact Us
            </Button>
          </ScrollLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? "text-foreground" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-foreground" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-border p-4 shadow-lg md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium py-2 px-4 hover:bg-muted rounded-lg text-foreground cursor-pointer"
            >
              {link.name}
            </ScrollLink>
          ))}
          <ScrollLink 
            to="contact" 
            smooth={true} 
            duration={500}
            onClick={() => setMobileMenuOpen(false)}
            className="w-full"
          >
            <Button className="w-full">Contact Us</Button>
          </ScrollLink>
        </div>
      )}
    </nav>
  );
}
