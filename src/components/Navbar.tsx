import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import ContactForm from './ContactForm';
import { useModal } from '../context/ModalContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isQuoteOpen, setIsQuoteOpen } = useModal();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname() ?? '/';

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Recover', path: '/capabilities/scrap' },
    { name: 'Access', path: '/capabilities/scaffolding' },
    { name: 'Supply', path: '/capabilities/steel' },
    {
      name: 'Capabilities',
      path: '/capabilities',
      dropdown: [
        { name: 'Fabrication & Civil', path: '/capabilities/fabrication' },
      ]
    },
    { name: 'Contact', path: '/quote' },
  ];

  const divisionPaths = ['/capabilities/scrap', '/capabilities/scaffolding', '/capabilities/steel'];
  const isActiveLink = (path: string) => {
    if (path === '/capabilities') {
      return pathname.startsWith('/capabilities') && !divisionPaths.includes(pathname);
    }
    return pathname === path;
  };
  const navFont = "[font-family:'Jost','Inter',system-ui,sans-serif]";
  const navItemBase = `relative flex items-center px-2 xl:px-4 py-2 text-[13px] xl:text-[14px] font-normal uppercase tracking-[0.08em] whitespace-nowrap transition-colors duration-300 ${navFont}`;

  return (
    <>
      {/* Main Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 lg:h-20 bg-[#061B30] border-b border-white/20 transition-shadow duration-500 ${
          isScrolled ? 'shadow-[0_6px_24px_rgba(0,0,0,0.35)]' : ''
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-full">
          <div className="flex justify-between items-center h-full">
            
            {/* Left: Logo */}
            <Link href="/" className="flex flex-col items-center gap-1.5 group shrink-0">
              <img
                src="/ironex-logo-light.png"
                alt="IRONEX"
                width={800}
                height={143}
                className="h-[25px] lg:h-[29px] xl:h-[34px] w-auto"
              />
              <span className={`text-[8.5px] lg:text-[9.5px] xl:text-[11px] leading-none font-medium uppercase tracking-[0.2em] text-[#F4F1EA] whitespace-nowrap ${navFont}`}>
                Steel &amp; Infra LLP
              </span>
            </Link>

            {/* Center: Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActiveLink(link.path);
                const activeCls = active ? 'text-[#E88A5C]' : 'text-[#F4F1EA] hover:text-[#E88A5C]';
                return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                  onMouseLeave={() => link.dropdown && setActiveDropdown(null)}
                >
                  {link.dropdown ? (
                    <Link
                      href={link.path}
                      className={`${navItemBase} gap-1 ${activeCls}`}
                    >
                      {link.name}
                      <ChevronDown size={12} className={`transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                      {active && <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 h-px w-7 bg-[#C66B45]" />}
                    </Link>
                  ) : (
                    <Link
                      href={link.path}
                      className={`${navItemBase} ${activeCls}`}
                    >
                      {link.name}
                      {active && <span className="absolute left-1/2 -translate-x-1/2 -bottom-1 h-px w-7 bg-[#C66B45]" />}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.dropdown && activeDropdown === link.name && (
                    <div className="absolute left-0 top-full pt-2 w-56 z-50">
                      <div className="bg-[#09131E] border border-white/[0.06] py-2 shadow-2xl">
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.path}
                            className={`block px-5 py-2 text-[12px] font-normal uppercase tracking-[0.06em] text-[#F4F1EA]/75 hover:text-[#C66B45] hover:bg-white/[0.03] transition-all duration-200 ${navFont}`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                );
              })}
            </nav>

            {/* Right: CTA */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/quote"
                className={`flex items-center gap-2 px-4 xl:px-6 py-2.5 text-[12px] xl:text-[13.5px] font-medium uppercase tracking-[0.07em] bg-gradient-to-b from-[#B4623C] to-[#7E3F24] border border-[#D98A62] text-white hover:brightness-110 transition duration-300 whitespace-nowrap ${navFont}`}
              >
                Discuss Your Requirement
                <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile: Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-[#F4F1EA] hover:text-[#C66B45] focus:outline-none p-1"
              aria-label="Menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-400 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#07101A]/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        
        {/* Drawer */}
        <div className={`absolute right-0 top-0 bottom-0 w-72 bg-[#09131E] border-l border-white/[0.06] flex flex-col transition-transform duration-400 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex justify-between items-center px-5 h-16 shrink-0 border-b border-white/[0.06]">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#F4F1EA]/75">Menu</span>
            <button onClick={() => setIsOpen(false)} className="text-[#F4F1EA]/75 hover:text-[#C66B45]">
              <X size={18} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4">
            {navLinks.map((link) => {
              const active = isActiveLink(link.path);
              const activeCls = active ? 'text-[#C66B45]' : 'text-[#F4F1EA]/85 hover:text-[#C66B45]';
              return (
              <div key={link.name}>
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                      className={`relative flex justify-between items-center w-full px-5 py-2.5 text-[12.5px] font-normal uppercase tracking-[0.06em] transition-colors ${activeCls} ${navFont}`}
                    >
                      {link.name}
                      <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
                      {active && <span className="absolute left-5 -bottom-1 h-px w-7 bg-[#C66B45]" />}
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${activeDropdown === link.name ? 'max-h-60' : 'max-h-0'}`}>
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.path}
                          onClick={() => setIsOpen(false)}
                          className={`block pl-8 pr-5 py-2 text-[11.5px] font-normal uppercase tracking-[0.06em] text-[#F4F1EA]/70 hover:text-[#C66B45] transition-colors ${navFont}`}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`relative block px-5 py-2.5 text-[12.5px] font-normal uppercase tracking-[0.06em] transition-colors border-b border-white/[0.04] ${activeCls} ${navFont}`}
                  >
                    {link.name}
                    {active && <span className="absolute left-5 -bottom-1 h-px w-7 bg-[#C66B45]" />}
                  </Link>
                )}
              </div>
              );
            })}
          </nav>

          <div className="px-5 py-5 border-t border-white/[0.06]">
            <Link
              href="/quote"
              onClick={() => setIsOpen(false)}
              className="block w-full py-3 text-center text-[10.5px] font-bold uppercase tracking-[0.12em] bg-[#AB5330] text-[#F4F1EA] hover:bg-[#BC5F39] transition-colors"
            >
              Discuss Your Requirement
            </Link>
          </div>
        </div>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-16 lg:h-20" />

      {/* Quote Modal */}
      {isQuoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#07101A]/80 backdrop-blur-sm transition-opacity" onClick={() => setIsQuoteOpen(false)} />
          <div className="bg-[#F3F0E9] shadow-2xl max-w-2xl w-full z-10 overflow-hidden relative border border-[#D5D0C7] flex flex-col max-h-[90vh]">
            <div className="bg-[#07101A] px-6 py-4 flex justify-between items-center border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-extrabold text-[#F4F1EA] uppercase tracking-[0.12em]">Get a Quote</h3>
                <p className="text-[11px] text-[#F4F1EA]/75 mt-1 tracking-wide">Share your project details and we will connect you with the right division.</p>
              </div>
              <button onClick={() => setIsQuoteOpen(false)} className="text-[#F4F1EA]/75 hover:text-[#C66B45] transition-colors">
                <X size={18} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <ContactForm isModal={true} onSuccess={() => setIsQuoteOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
