import { Search, Users, Key, CheckCircle } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: Search,
      title: "Discover",
      description:
        "Browse through thousands of verified properties across Kenya. Filter by location, price, and amenities to find your perfect match.",
      color: "amber",
    },
    {
      id: 2,
      icon: Users,
      title: "Connect",
      description:
        "Reach out directly to property owners or trusted agents. Schedule viewings at your convenience and ask all your questions.",
      color: "stone",
    },
    {
      id: 3,
      icon: Key,
      title: "Secure",
      description:
        "Complete your transaction with confidence. We guide you through documentation, payments, and legal processes every step of the way.",
      color: "amber",
    },
    {
      id: 4,
      icon: CheckCircle,
      title: "Settle In",
      description:
        "Welcome home! Move into your new space and join thousands of satisfied Kenyans who found their nest through KayaNest.",
      color: "stone",
    },
  ];

  return (
    <section className="py-20 bg-amber-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-stone-200 rounded-full opacity-20 translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <div className="h-1 w-16 bg-amber-600 mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Your Journey Home
          </h2>
          <p className="text-lg text-stone-600">
            Finding your perfect home should be simple, transparent, and
            rewarding. Here&apos;s how we make it happen, step by step.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div
            className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-stone-200 -translate-y-1/2"
            style={{ top: "80px" }}
          ></div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isAmber = step.color === "amber";

              return (
                <div key={step.id} className="relative">
                  {/* Step Card */}
                  <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative z-10 border border-stone-100">
                    {/* Icon Container */}
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto ${
                        isAmber ? "bg-amber-100" : "bg-stone-100"
                      }`}
                    >
                      <Icon
                        className={`w-8 h-8 ${
                          isAmber ? "text-amber-700" : "text-stone-700"
                        }`}
                      />
                    </div>

                    {/* Step Number */}
                    <div className="absolute top-6 right-6">
                      <span
                        className={`text-5xl font-bold ${
                          isAmber ? "text-amber-100" : "text-stone-100"
                        }`}
                      >
                        {step.id}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-stone-900 mb-3">
                        {step.title}
                      </h3>
                      <p className="text-stone-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Connector Arrow - Mobile/Tablet */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <svg
                        className="w-6 h-6 text-amber-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-16 bg-white rounded-lg p-8 lg:p-12 shadow-lg border border-stone-100">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-stone-900 mb-4">
                Ready to Begin Your Journey?
              </h3>
              <p className="text-stone-600 mb-6 leading-relaxed">
                Join over 5,000 Kenyans who have found their dream homes through
                KayaNest. Whether you&apos;re buying, renting, or selling,
                we&apos;re here to guide you every step of the way.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md">
                  Start Searching
                </button>
                <button className="px-6 py-3 bg-white hover:bg-stone-50 text-stone-900 font-semibold rounded-lg transition-colors duration-200 border-2 border-stone-900">
                  List Your Property
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-amber-50 rounded-lg">
                <div className="text-3xl lg:text-4xl font-bold text-amber-700 mb-2">
                  24/7
                </div>
                <div className="text-sm text-stone-600">Support Available</div>
              </div>
              <div className="text-center p-6 bg-stone-50 rounded-lg">
                <div className="text-3xl lg:text-4xl font-bold text-stone-700 mb-2">
                  100%
                </div>
                <div className="text-sm text-stone-600">Verified Listings</div>
              </div>
              <div className="text-center p-6 bg-stone-50 rounded-lg">
                <div className="text-3xl lg:text-4xl font-bold text-stone-700 mb-2">
                  48hrs
                </div>
                <div className="text-sm text-stone-600">Average Response</div>
              </div>
              <div className="text-center p-6 bg-amber-50 rounded-lg">
                <div className="text-3xl lg:text-4xl font-bold text-amber-700 mb-2">
                  5K+
                </div>
                <div className="text-sm text-stone-600">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Pattern */}
        <div className="mt-12 flex justify-center">
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
            <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
            <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
