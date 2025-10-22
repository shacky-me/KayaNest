import {
  Home,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    properties: [
      { label: "Buy Property", href: "#" },
      { label: "Rent Property", href: "#" },
      { label: "Commercial Spaces", href: "#" },
      { label: "Land for Sale", href: "#" },
      { label: "Affordable Housing", href: "#" },
    ],
    locations: [
      { label: "Nairobi Properties", href: "#" },
      { label: "Mombasa Properties", href: "#" },
      { label: "Kisumu Properties", href: "#" },
      { label: "Nakuru Properties", href: "#" },
      { label: "All Counties", href: "#" },
    ],
    company: [
      { label: "About Us", href: "#" },
      { label: "How It Works", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
    resources: [
      { label: "Property Guides", href: "#" },
      { label: "Legal Help", href: "#" },
      { label: "Financing Options", href: "#" },
      { label: "Market Insights", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-stone-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Home className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold">KayaNest</span>
            </div>
            <p className="text-stone-400 mb-6 leading-relaxed">
              Kenya&apos;s trusted property platform connecting thousands of
              buyers, renters, and sellers across all 47 counties.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-stone-400">
                <Phone className="w-4 h-4 shrink-0" />
                <span className="text-sm">+254 700 123 456</span>
              </div>
              <div className="flex items-center gap-3 text-stone-400">
                <Mail className="w-4 h-4 shrink-0" />
                <span className="text-sm">hello@kayanest.co.ke</span>
              </div>
              <div className="flex items-start gap-3 text-stone-400">
                <MapPin className="w-4 h-4 shrink-0 mt-1" />
                <span className="text-sm">Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          {/* Properties Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Properties</h3>
            <ul className="space-y-2">
              {footerLinks.properties.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Popular Locations</h3>
            <ul className="space-y-2">
              {footerLinks.locations.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-stone-800 pt-12 mb-12">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
            <p className="text-stone-400 mb-6">
              Get the latest property listings, market insights, and exclusive
              deals delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-stone-800 border border-stone-700 rounded-lg text-white placeholder:text-stone-500 focus:outline-none focus:border-white transition-colors"
              />
              <button className="px-6 py-3 bg-white hover:bg-stone-100 text-stone-900 font-semibold rounded-lg transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="border-t border-stone-800 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-stone-800 hover:bg-white rounded-full flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="w-5 h-5 text-white group-hover:text-stone-900" />
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-stone-400">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-400">
            <p>© {currentYear} KayaNest. All rights reserved.</p>
            <p>Made with care for Kenyans, by shacky</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
