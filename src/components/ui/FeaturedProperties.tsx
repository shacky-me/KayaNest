"use client";
import { MapPin, Bed, Bath, Maximize, Heart } from "lucide-react";
import { useState } from "react";

const FeaturedProperties = () => {
  const [likedProperties, setLikedProperties] = useState<number[]>([]);

  const properties = [
    {
      id: 1,
      title: "Riverside Apartment",
      location: "Kilimani, Nairobi",
      price: "KSh 18.5M",
      beds: 3,
      baths: 2,
      area: "145 sqm",
      type: "Sale",
      featured: true,
      image: "/images/Riverside.png",
    },
    {
      id: 2,
      title: "Modern Family Villa",
      location: "Runda, Nairobi",
      price: "KSh 45M",
      beds: 5,
      baths: 4,
      area: "380 sqm",
      type: "Sale",
      featured: true,
      image: "/images/villa.png",
    },
    {
      id: 3,
      title: "Coastal Retreat",
      location: "Nyali, Mombasa",
      price: "KSh 32M",
      beds: 4,
      baths: 3,
      area: "280 sqm",
      type: "Sale",
      featured: false,
      image: "/images/retreat.png",
    },
    {
      id: 4,
      title: "Garden Apartments",
      location: "Karen, Nairobi",
      price: "KSh 95K/month",
      beds: 2,
      baths: 2,
      area: "110 sqm",
      type: "Rent",
      featured: false,
      image: "/images/garden.png",
    },
    {
      id: 5,
      title: "Parkside Penthouse",
      location: "Westlands, Nairobi",
      price: "KSh 28M",
      beds: 3,
      baths: 3,
      area: "200 sqm",
      type: "Sale",
      featured: true,
      image: "/images/penthouse.png",
    },
    {
      id: 6,
      title: "Suburban Bungalow",
      location: "Kitisuru, Nairobi",
      price: "KSh 38M",
      beds: 4,
      baths: 3,
      area: "320 sqm",
      type: "Sale",
      featured: false,
      image: "/images/bungalow.png",
    },
  ];

  const toggleLike = (id: number) => {
    setLikedProperties((prev) =>
      prev.includes(id) ? prev.filter((propId) => propId !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="h-1 w-16 bg-cyan-600 mx-auto mb-4"></div>
          <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Handpicked for You
          </h2>
          <p className="text-lg text-stone-600">
            Curated properties across Kenya&apos;s most sought-after
            neighborhoods. Each home tells a story, each space holds a promise.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="group bg-white rounded-lg overflow-hidden border border-stone-200 hover:border-cyan-600 transition-all duration-300 hover:shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-stone-900 opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>

                {/* Tags */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      property.type === "Sale"
                        ? "bg-cyan-600 text-white"
                        : "bg-stone-900 text-white"
                    }`}
                  >
                    For {property.type}
                  </span>
                  {property.featured && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white text-cyan-700 border border-cyan-200">
                      Featured
                    </span>
                  )}
                </div>

                {/* Like Button */}
                <button
                  onClick={() => toggleLike(property.id)}
                  className="absolute bottom-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      likedProperties.includes(property.id)
                        ? "fill-red-500 text-red-500"
                        : "text-stone-400"
                    }`}
                  />
                </button>
              </div>

              {/* Property Details */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-cyan-700 transition-colors">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-stone-500 text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{property.location}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-stone-100">
                  <div className="flex items-center gap-1 text-stone-600">
                    <Bed className="w-4 h-4" />
                    <span className="text-sm">{property.beds}</span>
                  </div>
                  <div className="flex items-center gap-1 text-stone-600">
                    <Bath className="w-4 h-4" />
                    <span className="text-sm">{property.baths}</span>
                  </div>
                  <div className="flex items-center gap-1 text-stone-600">
                    <Maximize className="w-4 h-4" />
                    <span className="text-sm">{property.area}</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-cyan-700">
                      {property.price}
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-stone-900 text-white text-sm font-medium rounded-md hover:bg-amber-700 transition-colors duration-200">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-700 hover:bg-cyan-800 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
            <span>Explore All Properties</span>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
