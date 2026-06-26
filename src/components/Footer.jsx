const SVGIcons = {
  cube16Solid: (
    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-label="Cube icon">
      <path d="M8.186 1.113a.5.5 0 00-.372 0L1.846 3.5 8 5.961 14.154 3.5 8.186 1.113zM15 4.239l-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923l6.5 2.6z" />
    </svg>
  ),
  linkSolid: (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-label="Social link">
      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
    </svg>
  ),
  link: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="External link">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </svg>
  ),
  chevronUp: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Scroll to top">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.5 15.75l7.5-7.5 7.5 7.5" />
    </svg>
  ),
};

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#172B36] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[#FFC801]">{SVGIcons.cube16Solid}</span>
              <span className="heading-font text-xl font-bold">NeuralFlow</span>
            </div>
            <p className="text-[#D9E8E2] mb-6 leading-relaxed">
              The AI-native data automation platform that empowers teams to build, deploy, and scale workflows at the speed of thought.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">
                {SVGIcons.linkSolid}
              </a>
              <a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">
                {SVGIcons.link}
              </a>
              <a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">
                {SVGIcons.linkSolid}
              </a>
              <a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">
                {SVGIcons.link}
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="heading-font font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#features" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Features</a></li>
              <li><a href="#pricing" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Pricing</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Integrations</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Changelog</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="heading-font font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">About</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Blog</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Careers</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Press Kit</a></li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="heading-font font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Documentation</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">API Reference</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Support</a></li>
              <li><a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Status</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#114C5A] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#D9E8E2] text-sm">
            © 2024 NeuralFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Privacy Policy</a>
            <a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Terms of Service</a>
            <a href="#" className="text-[#D9E8E2] hover:text-[#FFC801] transition-colors duration-150">Cookie Policy</a>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-[#FFC801] text-[#172B36] p-3 rounded-full shadow-lg hover:bg-[#FF9932] transition-all duration-150 hover:scale-110 will-change-transform z-40"
          aria-label="Scroll to top"
        >
          {SVGIcons.chevronUp}
        </button>
      </div>
    </footer>
  );
}

export default Footer;
