"use client";
import { Building2, Home, TreePine, Store, ArrowRight } from "lucide-react";
import { useState } from "react";

const PropertyCategories = () => {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

  const categories = [
    {
      id: 1,
      icon: Building2,
      title: "Apartments",
      description: "Modern living spaces in the heart of the city",
      count: "3,200+",
      bgColor: "bg-amber-50",
      iconColor: "text-amber-700",
      hoverBg: "group-hover:bg-amber-100",
    },
    {
      id: 2,
      icon: Home,
      title: "Houses",
      description: "Family homes with yards and character",
      count: "2,800+",
      bgColor: "bg-stone-50",
      iconColor: "text-stone-700",
      hoverBg: "group-hover:bg-stone-100",
    },
    {
      id: 3,
      icon: TreePine,
      title: "Land",
      description: "Prime plots ready for your vision",
      count: "1,500+",
      bgColor: "bg-amber-50",
      iconColor: "text-amber-700",
      hoverBg: "group-hover:bg-amber-100",
    },
    {
      id: 4,
      icon: Store,
      title: "Commercial",
      description: "Offices, shops, and business spaces",
      count: "900+",
      bgColor: "bg-stone-50",
      iconColor: "text-stone-700",
      hoverBg: "group-hover:bg-stone-100",
    },
  ];

  return (
    <section className="py-20 bg-white relative">
      {/* Decorative corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-amber-200 opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-stone-200 opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <div className="h-1 w-16 bg-amber-600 mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Explore by Category
          </h2>
          <p className="text-lg text-stone-600">
            From bustling apartments to serene countryside plots, find the
            property type that fits your lifestyle and dreams.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            const isHovered = hoveredCategory === category.id;

            return (
              <div
                key={category.id}
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                className="group relative bg-white rounded-lg p-8 border-2 border-stone-200 hover:border-amber-600 transition-all duration-300 cursor-pointer hover:shadow-xl"
              >
                {/* Icon Container */}
                <div
                  className={`w-16 h-16 rounded-full ${category.bgColor} ${category.hoverBg} flex items-center justify-center mb-6 transition-colors duration-300`}
                >
                  <Icon
                    className={`w-8 h-8 ${
                      category.iconColor
                    } transition-transform duration-300 ${
                      isHovered ? "scale-110" : ""
                    }`}
                  />
                </div>

                {/* Content */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-stone-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">
                    {category.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-4">
                    {category.description}
                  </p>

                  {/* Property Count */}
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-amber-700">
                      {category.count}
                    </span>
                    <span className="text-sm text-stone-500">properties</span>
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-stone-900 group-hover:text-amber-700 transition-colors duration-300">
                    Browse
                  </span>
                  <ArrowRight
                    className={`w-5 h-5 text-amber-700 transition-transform duration-300 ${
                      isHovered ? "translate-x-2" : ""
                    }`}
                  />
                </div>

                {/* Decorative corner accent */}
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-amber-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-br-lg"></div>
              </div>
            );
          })}
        </div>

        {/* Featured Category Highlight */}
        <div className="bg-linear-to-r from-amber-50 to-stone-50 rounded-lg p-8 lg:p-12 border border-stone-200">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-amber-100 mb-6">
                <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                <span className="text-sm text-amber-900 font-medium">
                  Special Focus
                </span>
              </div>

              <h3 className="text-3xl font-bold text-stone-900 mb-4">
                Affordable Housing Initiative
              </h3>
              <p className="text-stone-600 mb-6 leading-relaxed">
                Explore government-backed affordable housing projects across
                Kenya. Quality homes designed for young families and first-time
                buyers, with flexible payment plans that work for you.
              </p>

              <button className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors duration-200">
                <span>View Affordable Homes</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Content - Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
                <div className="text-3xl font-bold text-amber-700 mb-2">
                  500K+
                </div>
                <div className="text-sm text-stone-600">
                  Starting From (KSh)
                </div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
                <div className="text-3xl font-bold text-stone-700 mb-2">
                  20yrs
                </div>
                <div className="text-sm text-stone-600">Payment Plans</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
                <div className="text-3xl font-bold text-stone-700 mb-2">
                  15+
                </div>
                <div className="text-sm text-stone-600">Active Projects</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border border-stone-100">
                <div className="text-3xl font-bold text-amber-700 mb-2">
                  10%
                </div>
                <div className="text-sm text-stone-600">Deposit Only</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Helper */}
        <div className="mt-12 text-center">
          <p className="text-stone-600 mb-4">
            Not sure what you&apos;re looking for?
          </p>
          <button className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 font-semibold transition-colors duration-200">
            <span>Take Our Property Finder Quiz</span>
            <ArrowRight className="w-5 h-5" />
          </button>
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

export default PropertyCategories;
