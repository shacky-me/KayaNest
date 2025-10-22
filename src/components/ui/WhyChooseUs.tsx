import {
  Shield,
  Users,
  Award,
  Clock,
  Phone,
  FileCheck,
  Heart,
  TrendingUp,
} from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      icon: Shield,
      title: "100% Verified Listings",
      description:
        "Every property is personally inspected and verified. No fake listings, no disappointments. Just genuine homes waiting for genuine people.",
      color: "amber",
    },
    {
      id: 2,
      icon: Users,
      title: "Local Expertise",
      description:
        "Our team knows Kenya inside out. From Nairobi's neighborhoods to coastal communities, we understand what makes each location special.",
      color: "stone",
    },
    {
      id: 3,
      icon: Award,
      title: "Transparent Pricing",
      description:
        "No hidden fees, no surprise charges. What you see is what you get. Honest pricing for honest Kenyans building their futures.",
      color: "amber",
    },
    {
      id: 4,
      icon: Clock,
      title: "Quick Response",
      description:
        "Questions answered within hours, not days. Viewings arranged at your convenience. Your time is valuable, and we respect that.",
      color: "stone",
    },
    {
      id: 5,
      icon: Phone,
      title: "24/7 Support",
      description:
        "Whether it's 9 AM or 9 PM, we're here for you. Real people, real conversations, ready to guide you through every step.",
      color: "amber",
    },
    {
      id: 6,
      icon: FileCheck,
      title: "Legal Assistance",
      description:
        "Navigate title deeds, contracts, and paperwork with confidence. Our legal partners ensure your investment is secure and compliant.",
      color: "stone",
    },
  ];

  const stats = [
    {
      icon: Heart,
      number: "5,000+",
      label: "Happy Families",
      description: "Found their homes",
    },
    {
      icon: TrendingUp,
      number: "98%",
      label: "Satisfaction Rate",
      description: "Would recommend us",
    },
    {
      icon: Award,
      number: "7 Years",
      label: "In Business",
      description: "Serving Kenya",
    },
    {
      icon: Shield,
      number: "47",
      label: "Counties Covered",
      description: "Coast to coast",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-amber-100 rounded-full opacity-10 translate-x-1/2"></div>
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-stone-100 rounded-full opacity-10 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <div className="h-1 w-16 bg-amber-600 mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Why Kenyans Trust KayaNest
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            More than just a platform, we&apos;re your partners in finding home.
            Built by Kenyans, for Kenyans, with the values that matter to our
            community.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isAmber = feature.color === "amber";

            return (
              <div
                key={feature.id}
                className="group bg-white p-8 rounded-lg border-2 border-stone-200 hover:border-amber-600 transition-all duration-300 hover:shadow-xl"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-lg ${
                    isAmber
                      ? "bg-amber-100 group-hover:bg-amber-200"
                      : "bg-stone-100 group-hover:bg-stone-200"
                  } flex items-center justify-center mb-6 transition-colors duration-300`}
                >
                  <Icon
                    className={`w-7 h-7 ${
                      isAmber ? "text-amber-700" : "text-stone-700"
                    }`}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-stone-900 mb-3 group-hover:text-amber-700 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative line */}
                <div className="mt-6 w-12 h-1 bg-amber-200 group-hover:w-full group-hover:bg-amber-600 transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-linear-to-r from-stone-900 to-stone-800 rounded-lg p-8 lg:p-12 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Numbers That Speak
            </h3>
            <p className="text-stone-300 text-lg">
              Our track record tells the story of trust, reliability, and
              success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div key={index} className="text-center">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Number */}
                  <div className="text-4xl lg:text-5xl font-bold text-amber-400 mb-2">
                    {stat.number}
                  </div>

                  {/* Label */}
                  <div className="text-lg font-semibold text-white mb-1">
                    {stat.label}
                  </div>

                  {/* Description */}
                  <div className="text-sm text-stone-400">
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust Badges / Certifications */}
        <div className="bg-amber-50 rounded-lg p-8 lg:p-12 border border-amber-100">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-stone-900 mb-3">
              Trusted & Recognized
            </h3>
            <p className="text-stone-600">
              Partnerships and certifications that guarantee your peace of mind
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Badge 1 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-stone-200">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-amber-700" />
              </div>
              <h4 className="font-bold text-stone-900 mb-2">
                Licensed & Registered
              </h4>
              <p className="text-sm text-stone-600">
                Fully compliant with Kenya&apos;s real estate regulations
              </p>
            </div>

            {/* Badge 2 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-stone-200">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileCheck className="w-6 h-6 text-amber-700" />
              </div>
              <h4 className="font-bold text-stone-900 mb-2">Legal Partners</h4>
              <p className="text-sm text-stone-600">
                Vetted lawyers to protect your interests
              </p>
            </div>

            {/* Badge 3 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-stone-200">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-amber-700" />
              </div>
              <h4 className="font-bold text-stone-900 mb-2">Customer First</h4>
              <p className="text-sm text-stone-600">
                Recognized for excellence in customer service
              </p>
            </div>
          </div>

          {/* Quote/Testimonial Preview */}
          <div className="bg-white rounded-lg p-8 border-l-4 border-amber-600 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-amber-700" />
                </div>
              </div>
              <div>
                <p className="text-stone-700 italic mb-4 text-lg leading-relaxed">
                  &quot;Finding our family home through KayaNest was seamless.
                  The team understood exactly what we needed and guided us with
                  patience and professionalism. We&apos;re now settled in Karen,
                  and couldn&apos;t be happier.&quot;
                </p>
                <div>
                  <div className="font-bold text-stone-900">Grace Wanjiru</div>
                  <div className="text-sm text-stone-500">Homeowner, Karen</div>
                </div>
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

export default WhyChooseUs;
