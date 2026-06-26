import ThreeBackground from './ThreeBackground';

function Hero() {
  const companies = ['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma', 'Anthropic', 'OpenAI', 'Shopify'];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Three.js Background */}
      <ThreeBackground />

      {/* Animated Gradient Overlay */}
      <div className="animated-gradient absolute inset-0 opacity-90" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="heading-font text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          Automate Everything.<br />
          Ship at the Speed of Thought.
        </h1>

        <p className="text-xl md:text-2xl text-[#D9E8E2] mb-10 max-w-3xl mx-auto">
          The AI-native data automation platform that connects, transforms, and deploys workflows in real-time. No code. No limits.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-[#FFC801] text-[#172B36] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#FF9932] transition-all duration-150 hover:scale-105 will-change-transform">
            Start Free Trial
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#172B36] transition-all duration-150">
            Watch Demo
          </button>
        </div>
      </div>

      {/* Social Proof Marquee */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#172B36] bg-opacity-80 py-6 marquee-container">
        <div className="marquee-content">
          <div className="flex items-center gap-12 px-6 whitespace-nowrap">
            {companies.map((company, i) => (
              <span key={i} className="text-[#D9E8E2] text-xl font-medium">
                {company}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-12 px-6 whitespace-nowrap">
            {companies.map((company, i) => (
              <span key={`dup-${i}`} className="text-[#D9E8E2] text-xl font-medium">
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
