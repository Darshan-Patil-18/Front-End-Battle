import { useEffect, useRef, useState, forwardRef } from 'react';

const SVGIcons = {
  arrowTrendingUp: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Trending up">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  ),
  chartPie: (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Chart">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
    </svg>
  ),
};

function StatCounter({ end, suffix, label, delay, decimals = false }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Easing function (ease-out)
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease-out curve
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentCount = easeOut * end;

            setCount(currentCount);

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          setTimeout(() => {
            requestAnimationFrame(animate);
          }, delay * 1000);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [end, delay, hasAnimated]);

  const displayCount = decimals ? count.toFixed(1) : Math.floor(count);

  return (
    <div ref={ref} className="text-center">
      <div className="stat-number heading-font text-5xl md:text-6xl font-bold text-[#172B36] mb-2">
        {displayCount}{suffix}
      </div>
      <p className="text-[#114C5A] text-lg">{label}</p>
    </div>
  );
}

const Stats = forwardRef((props, ref) => {
  return (
    <section ref={ref} className="section-animate py-24 px-6 bg-[#F1F6F4]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <StatCounter end={10} suffix="M+" label="Automations Executed" delay={0} />
          <StatCounter end={99.9} suffix="%" label="Platform Uptime" delay={0.1} decimals />
          <StatCounter end={3.2} suffix="x" label="Faster Deployments" delay={0.2} decimals />
          <StatCounter end={500} suffix="+" label="Native Integrations" delay={0.3} />
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 border border-[#D9E8E2] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="text-[#FFC801] scale-125">{SVGIcons.chartPie}</div>
            <div>
              <h3 className="heading-font text-2xl font-bold text-[#172B36] mb-1">
                Real-time Performance Insights
              </h3>
              <p className="text-[#114C5A]">
                Track every workflow execution with millisecond precision
              </p>
            </div>
          </div>
          <div className="text-[#114C5A]">{SVGIcons.arrowTrendingUp}</div>
        </div>
      </div>
    </section>
  );
});

Stats.displayName = 'Stats';

export default Stats;
