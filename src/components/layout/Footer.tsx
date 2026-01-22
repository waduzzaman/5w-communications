import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Careers", href: "/contact" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "PR Strategy", href: "/services" },
    { label: "Corporate Communications", href: "/services" },
    { label: "Crisis Management", href: "/services" },
    { label: "Digital PR", href: "/services" },
  ],
  resources: [
    { label: "Blog", href: "/blog" },
    { label: "Case Studies", href: "/blog" },
    { label: "News", href: "/blog" },
    { label: "Media Kit", href: "/contact" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="bg-cobalt-deep text-white">
      <div className="container-custom section-padding !py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-logo text-4xl text-mulberry">5w</span>
              <span className="block text-sm font-semibold tracking-widest uppercase text-white/70 mt-1">
                Communications
              </span>
            </Link>
            <p className="text-white/70 mb-6 max-w-sm leading-relaxed">
              Strategic communications and public relations agency helping brands 
              tell their stories and build lasting reputations across the globe.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:border-mulberry hover:bg-mulberry hover:text-white"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-sans text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-mulberry transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-mulberry transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-mulberry transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Office Locations */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-mulberry mt-1 flex-shrink-0" />
              <div>
                <h5 className="font-semibold mb-1">Dhaka, Bangladesh</h5>
                <p className="text-white/70 text-sm">
                  House 42, Road 11, Banani<br />
                  Dhaka 1213, Bangladesh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-mulberry mt-1 flex-shrink-0" />
              <div>
                <h5 className="font-semibold mb-1">Toronto, Canada</h5>
                <p className="text-white/70 text-sm">
                  100 King Street West, Suite 5600<br />
                  Toronto, ON M5X 1C9
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@5wcommunications.com"
                className="flex items-center gap-3 text-white/70 hover:text-mulberry transition-colors"
              >
                <Mail size={20} className="text-mulberry flex-shrink-0" />
                hello@5wcommunications.com
              </a>
              <a
                href="tel:+8801700000000"
                className="flex items-center gap-3 text-white/70 hover:text-mulberry transition-colors"
              >
                <Phone size={20} className="text-mulberry flex-shrink-0" />
                +880 1700 000 000
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} 5W Communications. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <Link to="/privacy" className="hover:text-mulberry transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-mulberry transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
