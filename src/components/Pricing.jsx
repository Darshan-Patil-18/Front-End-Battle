import { useState, useEffect, useRef, forwardRef } from 'react';

const pricingMatrix = {
  starter: { base: 29 },
  pro: { base: 79 },
  enterprise: { base: 199 },
};

const currencyConfig = {
  USD: { symbol: '$', tariff: 1.0 },
  INR: { symbol: '₹', tariff: 83.5 },
  EUR: { symbol: '€', tariff: 0.92 },
};

const annualMultiplier = 0.8;

const SVGIcons = {
  chevronDown: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-label="Chevron down">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  ),
  linkSolid: (
    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-label="Checkmark">
      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
    </svg>
  ),
};

const Pricing = forwardRef((props, ref) => {
  const [currency, setCurrency] = useState('USD');
  const [isAnnual, setIsAnnual] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const starterPriceRef = useRef(null);
  const proPriceRef = useRef(null);
  const enterprisePriceRef = useRef(null);

  // Update prices via direct DOM manipulation (no re-render)
  useEffect(() => {
    const updatePrice = (ref, tier) => {
      if (ref.current) {
        const base = pricingMatrix[tier].base;
        const tariff = currencyConfig[currency].tariff;
        const multiplier = isAnnual ? annualMultiplier : 1;
        const price = Math.round(base * tariff * multiplier);
        const symbol = currencyConfig[currency].symbol;
        ref.current.textContent = `${symbol}${price}`;
      }
    };

    updatePrice(starterPriceRef, 'starter');
    updatePrice(proPriceRef, 'pro');
    updatePrice(enterprisePriceRef, 'enterprise');
  }, [currency, isAnnual]);

  return (
    <section id="pricing" ref={ref} className="section-animate py-24 px-6 bg-[#D9E8E2]">
      <div className="max-w-7xl mx-auto">
        <h2 className="heading-font text-4xl md:text-5xl font-bold text-[#172B36] text-center mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-xl text-[#114C5A] text-center mb-12">
          Choose the plan that scales with your ambition.
        </p>

        {/* Billing Toggle & Currency Selector */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          {/* Annual/Monthly Toggle */}
          <div className="flex items-center gap-3 bg-white rounded-full p-1.5 shadow-sm">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full transition-all duration-150 ${
                !isAnnual ? 'bg-[#FFC801] text-[#172B36] font-semibold' : 'text-[#114C5A]'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full transition-all duration-150 ${
                isAnnual ? 'bg-[#FFC801] text-[#172B36] font-semibold' : 'text-[#114C5A]'
              }`}
            >
              Annual <span className="text-xs">(Save 20%)</span>
            </button>
          </div>

          {/* Currency Dropdown */}
          <div className="relative">
            <button
              onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
              className="flex items-center gap-2 bg-white px-6 py-3 rounded-lg shadow-sm border border-[#D9E8E2] hover:border-[#FFC801] transition-colors duration-150"
            >
              <span className="font-medium text-[#172B36]">{currency}</span>
              <span className={`text-[#114C5A] transition-transform duration-150 ${currencyDropdownOpen ? 'rotate-180' : ''}`}>
                {SVGIcons.chevronDown}
              </span>
            </button>

            {currencyDropdownOpen && (
              <div className="absolute top-full mt-2 bg-white rounded-lg shadow-lg border border-[#D9E8E2] overflow-hidden z-20">
                {Object.keys(currencyConfig).map((curr) => (
                  <button
                    key={curr}
                    onClick={() => {
                      setCurrency(curr);
                      setCurrencyDropdownOpen(false);
                    }}
                    className={`block w-full px-6 py-3 text-left hover:bg-[#F1F6F4] transition-colors duration-150 ${
                      currency === curr ? 'bg-[#D9E8E2] font-semibold' : ''
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter */}
          <PricingCard
            title="Starter"
            description="For individuals and small teams"
            priceRef={starterPriceRef}
            period={isAnnual ? 'year' : 'month'}
            features={[
              'Up to 10 integrations',
              '1,000 workflow runs/month',
              'Basic analytics',
              'Email support',
            ]}
            ctaText="Get Started"
            ctaStyle="bg-[#172B36] text-white hover:bg-[#114C5A]"
          />

          {/* Pro - Most Popular */}
          <PricingCard
            title="Pro"
            description="For growing businesses"
            priceRef={proPriceRef}
            period={isAnnual ? 'year' : 'month'}
            features={[
              'Unlimited integrations',
              '50,000 workflow runs/month',
              'Advanced analytics & AI insights',
              'Priority support',
              'Custom API rate limits',
            ]}
            ctaText="Start Pro Trial"
            ctaStyle="bg-[#FFC801] text-[#172B36] hover:bg-[#FF9932]"
            highlighted
          />

          {/* Enterprise */}
          <PricingCard
            title="Enterprise"
            description="For large organizations"
            priceRef={enterprisePriceRef}
            period={isAnnual ? 'year' : 'month'}
            features={[
              'Everything in Pro',
              'Unlimited workflow runs',
              'Dedicated infrastructure',
              '24/7 phone & Slack support',
              'Custom SLA & security reviews',
            ]}
            ctaText="Contact Sales"
            ctaStyle="bg-[#172B36] text-white hover:bg-[#114C5A]"
          />
        </div>
      </div>
    </section>
  );
});

function PricingCard({ title, description, priceRef, period, features, ctaText, ctaStyle, highlighted }) {
  return (
    <div className={`pricing-card bg-white rounded-2xl p-8 ${highlighted ? 'border-2 border-[#FFC801] relative' : 'border border-[#D9E8E2]'}`}>
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFC801] text-[#172B36] px-4 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}
      <div className="pricing-card-inner">
        <h3 className="heading-font text-2xl font-bold text-[#172B36] mb-2">{title}</h3>
        <p className="text-[#114C5A] mb-6">{description}</p>
        <div className="mb-8">
          <span ref={priceRef} className="heading-font text-5xl font-bold text-[#172B36]">
            $0
          </span>
          <span className="text-[#114C5A]"> / {period}</span>
        </div>
        <ul className="space-y-4 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-[#FFC801] mt-1">{SVGIcons.linkSolid}</span>
              <span className="text-[#114C5A]">{feature}</span>
            </li>
          ))}
        </ul>
        <button className={`w-full py-3 rounded-lg font-semibold transition-colors duration-150 ${ctaStyle}`}>
          {ctaText}
        </button>
      </div>
    </div>
  );
}

Pricing.displayName = 'Pricing';

export default Pricing;
