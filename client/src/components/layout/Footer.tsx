import { PackageOpen, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-dark-slate">
                <PackageOpen size={20} strokeWidth={2.5} />
              </div>
              <span className="text-dark-slate font-display font-bold text-xl tracking-tight">
                Distri<span className="text-primary">Prime</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mt-2">
              Your trusted partner in authorized marketplace distribution. We protect your brand while maximizing your reach across top ecommerce channels.
            </p>
            <div className="flex gap-4 mt-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-dark-slate transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-dark-slate mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {['Home', 'About Us', 'Brand Partnerships', 'Distribution Network', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-dark-slate mb-6 uppercase tracking-wider text-sm">Categories</h4>
            <ul className="flex flex-col gap-3">
              {['Health & Wellness', 'Beauty & Care', 'Pet Supplies', 'Electronics', 'Home Goods'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-dark-slate mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">1234 Distribution Way, Suite 100<br/>Commerce City, CA 90022</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span className="text-muted-foreground text-sm">+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span className="text-muted-foreground text-sm">partners@distriprime.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} DistriPrime Marketplace Distribution. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-400 hover:text-dark-slate transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-400 hover:text-dark-slate transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
