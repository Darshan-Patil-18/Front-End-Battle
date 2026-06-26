import { useEffect, useRef, forwardRef } from 'react';

const SVGIcons = {
  linkSolid: (
    <svg className="w-8 h-8" viewBox="0 0 20 20" fill="currentColor" aria-label="Connect">
      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
    </svg>
  ),
  cog8Tooth: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Configure">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  arrowPath: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Deploy">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  ),
};

function TimelineStep({ icon, title, description, step }) {
  return (
    <div className="flex-1 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFC801] rounded-full mb-4">
        <div className="text-[#172B36]">{icon}</div>
      </div>
      <div className="heading-font text-sm text-[#FF9932] font-semibold mb-2">{step}</div>
      <h3 className="heading-font text-xl md:text-2xl font-bold text-[#172B36] mb-3">{title}</h3>
      <p className="text-[#114C5A] leading-relaxed">{description}</p>
    </div>
  );
}

const HowItWorks = forwardRef((props, ref) => {
  const lineRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            lineRefs.current.forEach((line) => {
              if (line) line.classList.add('animated');
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (ref && typeof ref === 'object' && ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [ref]);

  return (
    <section id="how-it-works" ref={ref} className="section-animate py-24 px-6 bg-[#D9E8E2]">
      <div className="max-w-7xl mx-auto">
        <h2 className="heading-font text-4xl md:text-5xl font-bold text-[#172B36] text-center mb-4">
          How It Works
        </h2>
        <p className="text-xl text-[#114C5A] text-center mb-16 max-w-2xl mx-auto">
          From connection to deployment in three simple steps.
        </p>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden md:flex items-start justify-between gap-4">
          <TimelineStep
            icon={SVGIcons.linkSolid}
            title="Connect Data"
            description="Plug in your data sources with pre-built connectors or custom APIs in seconds."
            step="01"
          />

          <div className="flex-1 pt-8 px-4">
            <svg className="w-full h-2" viewBox="0 0 100 2" preserveAspectRatio="none">
              <line
                ref={(el) => (lineRefs.current[0] = el)}
                x1="0"
                y1="1"
                x2="100"
                y2="1"
                stroke="#FFC801"
                strokeWidth="2"
                className="timeline-line"
              />
            </svg>
          </div>

          <TimelineStep
            icon={SVGIcons.cog8Tooth}
            title="Configure Rules"
            description="Design intelligent workflows with visual builders or natural language commands."
            step="02"
          />

          <div className="flex-1 pt-8 px-4">
            <svg className="w-full h-2" viewBox="0 0 100 2" preserveAspectRatio="none">
              <line
                ref={(el) => (lineRefs.current[1] = el)}
                x1="0"
                y1="1"
                x2="100"
                y2="1"
                stroke="#FFC801"
                strokeWidth="2"
                className="timeline-line"
              />
            </svg>
          </div>

          <TimelineStep
            icon={SVGIcons.arrowPath}
            title="Ship Automations"
            description="Deploy to production instantly with zero-downtime updates and automatic scaling."
            step="03"
          />
        </div>

        {/* Mobile: Vertical Timeline */}
        <div className="md:hidden space-y-12">
          {[
            {
              icon: SVGIcons.linkSolid,
              title: 'Connect Data',
              description: 'Plug in your data sources with pre-built connectors or custom APIs in seconds.',
              step: '01',
            },
            {
              icon: SVGIcons.cog8Tooth,
              title: 'Configure Rules',
              description: 'Design intelligent workflows with visual builders or natural language commands.',
              step: '02',
            },
            {
              icon: SVGIcons.arrowPath,
              title: 'Ship Automations',
              description: 'Deploy to production instantly with zero-downtime updates and automatic scaling.',
              step: '03',
            },
          ].map((step, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 bg-[#FFC801] rounded-full">
                  <div className="text-[#172B36]">{step.icon}</div>
                </div>
                {index < 2 && (
                  <div className="w-0.5 h-full bg-[#FFC801] mt-4" />
                )}
              </div>
              <div className="flex-1 pb-8">
                <div className="heading-font text-sm text-[#FF9932] font-semibold mb-2">{step.step}</div>
                <h3 className="heading-font text-xl font-bold text-[#172B36] mb-3">{step.title}</h3>
                <p className="text-[#114C5A] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

HowItWorks.displayName = 'HowItWorks';

export default HowItWorks;
