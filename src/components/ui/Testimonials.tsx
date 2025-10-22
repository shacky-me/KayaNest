"use client";
import { Quote, Star } from "lucide-react";
import { useState } from "react";

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "David Kimani",
      location: "Kileleshwa, Nairobi",
      role: "Software Engineer",
      image: "DK",
      rating: 5,
      text: "After months of searching, KayaNest helped me find the perfect apartment in Kileleshwa. The process was straightforward, the team was honest, and I moved in within three weeks. Highly recommended for anyone serious about finding a home.",
      propertyType: "2BR Apartment",
    },
    {
      id: 2,
      name: "Mary Akinyi",
      location: "Nyali, Mombasa",
      role: "Business Owner",
      image: "MA",
      rating: 5,
      text: "I was skeptical about online property platforms, but KayaNest proved me wrong. They connected me with genuine sellers, guided me through the legal process, and now I own a beautiful home by the coast. Asante sana!",
      propertyType: "3BR Villa",
    },
    {
      id: 3,
      name: "James Omondi",
      location: "Nakuru",
      role: "Teacher",
      image: "JO",
      rating: 5,
      text: "As a first-time buyer, I had many questions. The KayaNest team patiently walked me through everything from viewing properties to understanding title deeds. Their local knowledge was invaluable.",
      propertyType: "Land Purchase",
    },
    {
      id: 4,
      name: "Susan Wangari",
      location: "Karen, Nairobi",
      role: "Marketing Director",
      image: "SW",
      rating: 5,
      text: "Moving my family to a bigger home was stressful, but KayaNest made it manageable. They understood our needs, showed us relevant properties, and negotiated a fair price. We're now settled in Karen and couldn't be happier.",
      propertyType: "4BR House",
    },
    {
      id: 5,
      name: "Peter Mwangi",
      location: "Thika",
      role: "Entrepreneur",
      image: "PM",
      rating: 5,
      text: "I needed commercial space for my business quickly. KayaNest delivered within a week, connecting me with property owners and handling all the paperwork efficiently. Professional service from start to finish.",
      propertyType: "Commercial Space",
    },
    {
      id: 6,
      name: "Faith Njeri",
      location: "Eldoret",
      role: "Nurse",
      image: "FN",
      rating: 5,
      text: "Finding affordable housing in Eldoret seemed impossible until I discovered KayaNest. They have genuine listings at fair prices. The team was supportive and responsive throughout my search.",
      propertyType: "1BR Apartment",
    },
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block mb-4">
            <div className="h-1 w-16 bg-stone-800 mx-auto mb-4"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-4">
            Stories from Home
          </h2>
          <p className="text-lg text-stone-600">
            Real people, real homes, real experiences. Hear from Kenyans who
            found their perfect space through KayaNest.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="bg-white rounded-lg p-8 lg:p-12 shadow-xl border border-stone-200 mb-12 max-w-4xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Avatar */}
            <div className="shrink-0">
              <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center text-2xl font-bold text-stone-700">
                {testimonials[activeTestimonial].image}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-stone-300 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[activeTestimonial].rating)].map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-stone-800 text-stone-800"
                    />
                  )
                )}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg text-stone-700 leading-relaxed mb-6 italic">
                &quot;{testimonials[activeTestimonial].text}&quot;
              </p>

              {/* Author Info */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="font-bold text-stone-900 text-lg">
                    {testimonials[activeTestimonial].name}
                  </div>
                  <div className="text-stone-600">
                    {testimonials[activeTestimonial].role}
                  </div>
                  <div className="text-sm text-stone-500">
                    {testimonials[activeTestimonial].location}
                  </div>
                </div>
                <div className="bg-stone-100 px-4 py-2 rounded-full">
                  <span className="text-sm font-medium text-stone-700">
                    {testimonials[activeTestimonial].propertyType}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8 pt-8 border-t border-stone-200">
            <button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-800 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              ←
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === activeTestimonial
                      ? "bg-stone-800 w-8"
                      : "bg-stone-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-800 hover:text-white flex items-center justify-center transition-colors duration-200"
            >
              →
            </button>
          </div>
        </div>

        {/* Grid of Mini Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-6 rounded-lg border border-stone-200 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-stone-800 text-stone-800"
                  />
                ))}
              </div>

              <p className="text-stone-700 mb-4 line-clamp-3">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center text-sm font-bold text-stone-700">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-bold text-stone-900 text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-stone-500">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-lg shadow-sm border border-stone-200">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-stone-800 text-stone-800"
                />
              ))}
            </div>
            <div className="h-6 w-px bg-stone-300"></div>
            <div className="text-left">
              <div className="font-bold text-stone-900">
                4.9/5 Average Rating
              </div>
              <div className="text-sm text-stone-600">From 500+ reviews</div>
            </div>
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

export default Testimonials;
