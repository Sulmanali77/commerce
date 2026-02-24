import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, PackageOpen } from "lucide-react";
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
    { name: "Home", href: "#" },
    { name: "Categories", href: "#categories" },
    { name: "Partnerships", href: "#process" },
    { name: "FAQ", href: "#faq" },
    { name: "About Us", href: "#about" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-dark-slate/95 backdrop-blur-md shadow-lg py-3" : "bg-dark-slate py-5"
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-dark-slate group-hover:scale-105 transition-transform">
              <PackageOpen size={24} strokeWidth={2.5} />
            </div>
            <span className="text-white font-display font-bold text-xl tracking-tight">
              Distri<span className="text-primary">Prime</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-primary text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <Button className="bg-primary text-dark-slate hover:bg-primary/90 font-bold rounded-full px-6">
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-dark-slate border-t border-gray-800 shadow-xl py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white hover:text-primary text-lg font-medium p-2 rounded-md hover:bg-white/5 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <Button className="bg-primary text-dark-slate w-full font-bold mt-2">
            Contact Us
          </Button>
        </div>
      )}
    </nav>
  );
}
