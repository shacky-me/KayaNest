"use client";
import { MapPin, TrendingUp, Home, ChevronRight } from "lucide-react";
import { useState } from "react";

const PopularLocations = () => {
  const [activeLocation, setActiveLocation] = useState<number | null>(null);

  const locations = [
    {
      id: 1,
      name: "Nairobi",
      county: "Nairobi County",
      properties: "4,500+",
      avgPrice: "KSh 12M",
      description:
        "The vibrant capital. From Westlands to Karen, endless opportunities await.",
      trending: true,
      size: "large",
    },
    {
      id: 2,
      name: "Mombasa",
      county: "Mombasa County",
      properties: "1,800+",
      avgPrice: "KSh 8.5M",
      description:
        "Coastal paradise. Ocean breezes and Swahili heritage meet modern living.",
      trending: true,
      size: "large",
    },
    {
      id: 3,
      name: "Kisumu",
      county: "Kisumu County",
      properties: "850+",
      avgPrice: "KSh 6M",
      description: "Lakeside serenity on the shores of Lake Victoria.",
      trending: false,
      size: "medium",
    },
    {
      id: 4,
      name: "Nakuru",
      county: "Nakuru County",
      properties: "920+",
      avgPrice: "KSh 5.5M",
      description:
        "Rift Valley gem. Agricultural heart with growing urban appeal.",
      trending: false,
      size: "medium",
    },
    {
      id: 5,
      name: "Eldoret",
      county: "Uasin Gishu County",
      properties: "650+",
      avgPrice: "KSh 4.8M",
      description:
        "Highland town with cool climate and expanding opportunities.",
      trending: false,
      size: "small",
    },
    {
      id: 6,
      name: "Thika",
      county: "Kiambu County",
      properties: "780+",
      avgPrice: "KSh 7M",
      description:
        "Industrial hub close to Nairobi with affordable family homes.",
      trending: true,
      size: "small",
    },
  ];

  const regions = [
    { name: "Central Kenya", counties: 8, properties: "2,100+" },
    { name: "Coast Region", counties: 6, properties: "2,300+" },
    { name: "Western Kenya", counties: 4, properties: "1,600+" },
    { name: "Rift Valley", counties: 14, properties: "3,800+" },
  ];

  return (
    <section className="py-20 bg-linear-to-b from-amber-50 to-white relative overflow-hidden">
      {/* Decorative map-like pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(139, 69, 19, 0.3) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <div className="h-1 w-16 bg-amber-600 mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Discover Kenya, County by County
          </h2>
          <p className="text-lg text-stone-600">
            From the highlands to the coast, from bustling cities to peaceful
            towns. Every corner of Kenya holds a home waiting for you.
          </p>
        </div>

        {/* Featured Locations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {locations.map((location) => {
            const isActive = activeLocation === location.id;
            const cardHeight = location.size === "large" ? "md:row-span-2" : "";

            return (
              <div
                key={location.id}
                onMouseEnter={() => setActiveLocation(location.id)}
                onMouseLeave={() => setActiveLocation(null)}
                className={`group relative bg-white rounded-lg overflow-hidden border-2 border-stone-200 hover:border-amber-600 transition-all duration-300 cursor-pointer hover:shadow-2xl ${cardHeight}`}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-stone-50 opacity-50"></div>

                {/* Content */}
                <div className="relative p-6 h-full flex flex-col justify-between">
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center group-hover:bg-amber-200 transition-colors duration-300">
                          <MapPin className="w-5 h-5 text-amber-700" />
                        </div>
                        {location.trending && (
                          <div className="flex items-center gap-1 bg-amber-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                            <TrendingUp className="w-3 h-3" />
                            <span>Trending</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Location Name */}
                    <h3 className="text-2xl lg:text-3xl font-bold text-stone-900 mb-1 group-hover:text-amber-700 transition-colors duration-300">
                      {location.name}
                    </h3>
                    <p className="text-sm text-stone-500 mb-4">
                      {location.county}
                    </p>

                    {/* Description */}
                    <p className="text-stone-600 leading-relaxed mb-6">
                      {location.description}
                    </p>
                  </div>

                  {/* Stats */}
                  <div>
                    <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-t border-stone-200 pt-4">
                      <div>
                        <div className="flex items-center gap-1 text-stone-500 text-xs mb-1">
                          <Home className="w-3 h-3" />
                          <span>Properties</span>
                        </div>
                        <div className="text-xl font-bold text-stone-900">
                          {location.properties}
                        </div>
                      </div>
                      <div>
                        <div className="text-stone-500 text-xs mb-1">
                          Avg. Price
                        </div>
                        <div className="text-xl font-bold text-amber-700">
                          {location.avgPrice}
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <button className="w-full flex items-center justify-between bg-stone-900 group-hover:bg-amber-700 text-white px-4 py-3 rounded-lg transition-all duration-300">
                      <span className="font-semibold">
                        Explore {location.name}
                      </span>
                      <ChevronRight
                        className={`w-5 h-5 transition-transform duration-300 ${
                          isActive ? "translate-x-1" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-amber-200 rounded-bl-full opacity-10 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Regional Overview */}
        <div className="bg-white rounded-lg p-8 lg:p-12 shadow-lg border border-stone-200 mb-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-stone-900 mb-3">
              Explore by Region
            </h3>
            <p className="text-stone-600">
              Kenya&apos;s diverse regions offer unique opportunities and
              lifestyles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regions.map((region, index) => (
              <div
                key={index}
                className="group text-center p-6 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors duration-300 cursor-pointer border border-amber-100"
              >
                <div className="text-2xl font-bold text-amber-700 mb-2">
                  {region.name}
                </div>
                <div className="text-sm text-stone-600 mb-3">
                  {region.counties} Counties
                </div>
                <div className="text-lg font-semibold text-stone-900">
                  {region.properties}
                </div>
                <div className="text-xs text-stone-500">
                  properties available
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Map CTA */}
        <div className="bg-linear-to-r from-stone-900 to-stone-800 rounded-lg p-8 lg:p-12 text-center text-white">
          <div className="max-w-2xl mx-auto">
            <MapPin className="w-16 h-16 mx-auto mb-6 text-amber-400" />
            <h3 className="text-3xl font-bold mb-4">
              Can&apos;t Find Your County?
            </h3>
            <p className="text-stone-300 mb-6 leading-relaxed">
              We cover all 47 counties in Kenya. Use our interactive map to
              explore properties in every corner of the country, from Turkana to
              Kwale.
            </p>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors duration-200">
              <MapPin className="w-5 h-5" />
              <span>View Full Kenya Map</span>
            </button>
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

export default PopularLocations;
