import { useState, useEffect, useRef, forwardRef } from 'react';

const SVGIcons = {
  cube16Solid: (
    <svg className="w-6 h-6" viewBox="0 0 16 16" fill="currentColor" aria-label="Cube icon">
      <path d="M8.186 1.113a.5.5 0 00-.372 0L1.846 3.5 8 5.961 14.154 3.5 8.186 1.113zM15 4.239l-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923l6.5 2.6z" />
    </svg>
  ),
  cog8Tooth: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Settings icon">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  arrowPath: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Sync icon">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  ),
  chartPie: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Chart icon">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
    </svg>
  ),
  linkSolid: (
    <svg className="w-6 h-6" viewBox="0 0 20 20" fill="currentColor" aria-label="Link icon">
      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
    </svg>
  ),
  search: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Search icon">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  chevronDown: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Chevron down">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  ),
};

const features = [
  { icon: SVGIcons.cube16Solid, title: 'Instant Integration', desc: 'Connect 500+ data sources in seconds with zero-config connectors.' },
  { icon: SVGIcons.cog8Tooth, title: 'Smart Workflows', desc: 'AI-powered automation that learns from your patterns and optimizes itself.' },
  { icon: SVGIcons.arrowPath, title: 'Real-time Sync', desc: 'Bidirectional data flow with millisecond latency across all platforms.' },
  { icon: SVGIcons.chartPie, title: 'Advanced Analytics', desc: 'Deep insights with predictive modeling and anomaly detection built-in.' },
  { icon: SVGIcons.linkSolid, title: 'API-First Design', desc: 'GraphQL and REST APIs with comprehensive docs and SDK support.' },
  { icon: SVGIcons.search, title: 'Semantic Search', desc: 'Natural language queries across all your data with vector embeddings.' },
];

const bentoLayout = [
  { col: 'span 1', row: 'span 1' },  // Instant Integration
  { col: 'span 1', row: 'span 2' },  // Smart Workflows - tall
  { col: 'span 1', row: 'span 1' },  // Real-time Sync
  { col: 'span 1', row: 'span 1' },  // Advanced Analytics
  { col: 'span 1', row: 'span 1' },  // API-First Design
  { col: 'span 2', row: 'span 1' },  // Semantic Search - wide
];

const Features = forwardRef((props, ref) => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [accordionOpen, setAccordionOpen] = useState(null);
  const activeIndexRef = useRef(null);

  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;
      const wasDesktop = isDesktop;
      const nowDesktop = width >= 768;

      if (wasDesktop !== nowDesktop) {
        setIsDesktop(nowDesktop);

        // Context lock: transfer hover state to accordion
        if (wasDesktop && !nowDesktop && activeIndexRef.current !== null) {
          setAccordionOpen(activeIndexRef.current);
        } else if (!wasDesktop && nowDesktop) {
          setAccordionOpen(null);
        }
      }
    });

    resizeObserver.observe(document.body);

    return () => resizeObserver.disconnect();
  }, [isDesktop]);

  const handleMouseEnter = (index) => {
    activeIndexRef.current = index;
  };

  const handleMouseLeave = () => {
    activeIndexRef.current = null;
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
  };

  return (
    <section id="features" ref={ref} className="section-animate px-6 bg-[#F1F6F4]" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="heading-font font-bold text-[#172B36] text-center mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
          Built for Speed. Designed for Scale.
        </h2>
        <p className="text-[#114C5A] text-center mb-16 max-w-2xl mx-auto" style={{ fontSize: '1rem', lineHeight: '1.7' }}>
          Enterprise-grade automation with consumer-grade simplicity.
        </p>

        {isDesktop ? (
          /* Desktop: Bento Grid */
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: 'auto',
            gap: '1.5rem'
          }}>
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  gridColumn: bentoLayout[index].col,
                  gridRow: bentoLayout[index].row
                }}
                className={`bento-card p-8 rounded-2xl border border-[#D9E8E2] ${
                  index % 2 === 0 ? 'bg-[#F1F6F4]' : 'bg-[#D9E8E2]'
                }`}
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
                onMouseMove={handleMouseMove}
              >
                <div className={`text-[#FFC801] mb-4 stagger-${index + 1}`}>{feature.icon}</div>
                <h3 className="heading-font text-2xl font-semibold text-[#172B36] mb-3">{feature.title}</h3>
                <p className="text-[#114C5A]" style={{ lineHeight: '1.7' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        ) : (
          /* Mobile: Accordion */
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="accordion-item bg-[#F1F6F4] rounded-xl border border-[#D9E8E2] overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() => setAccordionOpen(accordionOpen === index ? null : index)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[#FFC801]">{feature.icon}</span>
                    <span className="heading-font text-lg font-semibold text-[#172B36]">{feature.title}</span>
                  </div>
                  <span className={`text-[#114C5A] transition-transform duration-200 ${accordionOpen === index ? 'rotate-180' : ''}`}>
                    {SVGIcons.chevronDown}
                  </span>
                </button>
                <div className={`accordion-content ${accordionOpen === index ? 'open' : ''}`}>
                  <p className="px-5 pb-5 text-[#114C5A]" style={{ lineHeight: '1.7' }}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
});

Features.displayName = 'Features';

export default Features;
