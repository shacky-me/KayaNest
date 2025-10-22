import { Search, Home, ArrowRight, CheckCircle } from "lucide-react";

const CTASection = () => {
  const benefits = [
    "Browse 10,000+ verified properties",
    "Connect with trusted agents",
    "Schedule viewings instantly",
    "Get expert guidance",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main CTA Card */}
        <div className="bg-stone-900 rounded-lg overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            {/* Left Content */}
            <div className="p-8 lg:p-16 flex flex-col justify-center">
              <div className="inline-block mb-6">
                <span className="bg-white text-stone-900 px-4 py-2 rounded-full text-sm font-semibold">
                  Start Your Journey Today
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Your Dream Home
                <span className="block">Awaits</span>
              </h2>

              <p className="text-stone-300 text-lg mb-8 leading-relaxed">
                Join thousands of Kenyans who found their perfect homes through
                KayaNest. Whether you&apos;re buying, renting, or selling,
                we&apos;re here to make it simple, transparent, and rewarding.
              </p>

              {/* Benefits List */}
              <div className="space-y-3 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="shrink-0 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-stone-900" />
                    </div>
                    <span className="text-white">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-stone-100 text-stone-900 font-semibold rounded-lg transition-colors duration-200 shadow-lg">
                  <Search className="w-5 h-5" />
                  <span>Find a Property</span>
                </button>
                <button className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent hover:bg-stone-800 text-white font-semibold rounded-lg border-2 border-white transition-colors duration-200">
                  <Home className="w-5 h-5" />
                  <span>List Your Property</span>
                </button>
              </div>
            </div>

            {/* Right Visual */}
            <div className="bg-stone-800 p-8 lg:p-16 flex items-center justify-center">
              <div className="text-center">
                {/* Icon Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-stone-700 p-8 rounded-lg">
                    <Home className="w-12 h-12 text-white mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">10K+</div>
                    <div className="text-sm text-stone-300">Properties</div>
                  </div>
                  <div className="bg-stone-700 p-8 rounded-lg">
                    <CheckCircle className="w-12 h-12 text-white mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">5K+</div>
                    <div className="text-sm text-stone-300">Happy Clients</div>
                  </div>
                  <div className="bg-stone-700 p-8 rounded-lg">
                    <Search className="w-12 h-12 text-white mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">47</div>
                    <div className="text-sm text-stone-300">Counties</div>
                  </div>
                  <div className="bg-stone-700 p-8 rounded-lg">
                    <ArrowRight className="w-12 h-12 text-white mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">24/7</div>
                    <div className="text-sm text-stone-300">Support</div>
                  </div>
                </div>

                <p className="text-stone-400 text-sm">
                  Trusted by Kenyans nationwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary CTA - For Property Owners */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-stone-50 border-2 border-stone-200 rounded-lg p-8 hover:border-stone-900 transition-colors duration-300">
            <div className="w-12 h-12 bg-stone-900 rounded-lg flex items-center justify-center mb-6">
              <Home className="w-6 h-6 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-stone-900 mb-3">
              Are You a Property Owner?
            </h3>
            <p className="text-stone-600 mb-6">
              List your property for free and reach thousands of verified buyers
              and renters. Simple process, maximum exposure.
            </p>

            <button className="inline-flex items-center gap-2 text-stone-900 font-semibold hover:gap-3 transition-all duration-200">
              <span>List Your Property</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-stone-50 border-2 border-stone-200 rounded-lg p-8 hover:border-stone-900 transition-colors duration-300">
            <div className="w-12 h-12 bg-stone-900 rounded-lg flex items-center justify-center mb-6">
              <Search className="w-6 h-6 text-white" />
            </div>

            <h3 className="text-2xl font-bold text-stone-900 mb-3">
              Need Help Finding?
            </h3>
            <p className="text-stone-600 mb-6">
              Our property experts can help you find exactly what you&apos;re
              looking for. Personalized service, no obligation.
            </p>

            <button className="inline-flex items-center gap-2 text-stone-900 font-semibold hover:gap-3 transition-all duration-200">
              <span>Talk to an Expert</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Decorative Pattern */}
        <div className="mt-12 flex justify-center">
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-stone-800 rounded-full"></div>
            <div className="w-2 h-2 bg-stone-600 rounded-full"></div>
            <div className="w-2 h-2 bg-stone-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
