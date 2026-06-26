import { useState, useEffect } from 'react';

const SVGIcons = {
  cube16Solid: (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-label="Cube icon">
      <path d="M8.186 1.113a.5.5 0 00-.372 0L1.846 3.5 8 5.961 14.154 3.5 8.186 1.113zM15 4.239l-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923l6.5 2.6z" />
    </svg>
  ),
  xMark: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Close icon">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 glass-nav py-4 ${scrolled ? 'scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-[#FFC801]">{SVGIcons.cube16Solid}</span>
          <span className="heading-font text-xl font-bold text-[#172B36]">NeuralFlow</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('features')}
            className="text-[#114C5A] hover:text-[#FFC801] transition-colors duration-150"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="text-[#114C5A] hover:text-[#FFC801] transition-colors duration-150"
          >
            Pricing
          </button>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="text-[#114C5A] hover:text-[#FFC801] transition-colors duration-150"
          >
            Docs
          </button>
          <button className="text-[#114C5A] hover:text-[#FFC801] transition-colors duration-150">
            Blog
          </button>
        </div>

        {/* CTA Button */}
        <button className="hidden md:block bg-[#FFC801] text-[#172B36] px-6 py-2 rounded-lg font-medium hover:bg-[#FF9932] transition-colors duration-150">
          Get Early Access
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#172B36]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            SVGIcons.xMark
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#D9E8E2] py-4">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
            <button onClick={() => scrollToSection('features')} className="text-left text-[#114C5A]">
              Features
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-left text-[#114C5A]">
              Pricing
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-left text-[#114C5A]">
              Docs
            </button>
            <button className="text-left text-[#114C5A]">Blog</button>
            <button className="bg-[#FFC801] text-[#172B36] px-6 py-2 rounded-lg font-medium w-full">
              Get Early Access
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
