import { Search, MapPin, Home } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative min-h-screen bg-[#fefefe]">
      <div className="relative max-w-7xl mx-auto px-6 py-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-stone-900 leading-tight">
                Find Your Place
                <span className="block text-cyan-900">Under the Sun</span>
              </h1>
              <p className="text-xl text-stone-600 leading-relaxed max-w-xl">
                From the bustling streets of Nairobi to the serene coastal
                shores of Mombasa, discover homes where memories are made and
                dreams take root.
              </p>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-lg shadow-lg p-2 border border-stone-200">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 border-b sm:border-b-0 sm:border-r border-stone-200">
                  <MapPin className="w-5 h-5 text-cyan-600 shrink-0" />
                  <input
                    type="text"
                    placeholder="Location (e.g., Westlands, Karen)"
                    className="w-full outline-none text-stone-700 placeholder:text-stone-400"
                  />
                </div>
                <div className="flex-1 flex items-center gap-3 px-4 py-3">
                  <Home className="w-5 h-5 text-green-900 shrink-0" />
                  <select className="w-full outline-none text-stone-700 bg-transparent">
                    <option>Property Type</option>
                    <option>Apartment</option>
                    <option>House</option>
                    <option>Land</option>
                    <option>Commercial</option>
                  </select>
                </div>
                <button className="bg-cyan-700 hover:bg-cyan-800 text-white px-8 py-3 rounded-md flex items-center justify-center gap-2 transition-colors">
                  <Search className="w-5 h-5" />
                  <span className="font-medium">Search</span>
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-cyan-700">10,000+</div>
                <div className="text-sm text-stone-600">Active Listings</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-700">47</div>
                <div className="text-sm text-stone-600">Counties Covered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-700">5,000+</div>
                <div className="text-sm text-stone-600">Happy Homeowners</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image Grid */}
          <div className="relative lg:block hidden">
            <div className="grid grid-cols-2 gap-4">
              {/* Large featured image */}
              <div className="col-span-2 h-80 rounded-lg overflow-hidden shadow-xl">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-stone-500">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/modernApartment.png"
                      alt="Modern Nairobi Apartment"
                      className="w-full h-auto mx-auto"
                    />
                    <p className="text-sm">Modern Nairobi Apartment</p>
                  </div>
                </div>
              </div>

              {/* Two smaller images */}
              <div className="h-48 bg-stone-300 rounded-lg overflow-hidden shadow-lg">
                <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-stone-100 to-stone-200">
                  <div className="text-center text-stone-500 space-y-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/coastal.png"
                      alt="Coastal Property"
                      className="w-full h-auto mx-auto"
                    />
                    <p className="text-xs">Coastal Property</p>
                  </div>
                </div>
              </div>
              <div className="h-48 bg-stone-300 rounded-lg overflow-hidden shadow-lg">
                <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-amber-50 to-amber-100">
                  <div className="text-center text-stone-500 space-y-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/suburban.png"
                      alt="suburban Villa"
                      className="w-full h-auto mx-auto"
                    />
                    <p className="text-xs">Suburban Villa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-200 rounded-full opacity-20 -z-10"></div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-300 rounded-full opacity-20 -z-10"></div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-20 pt-12 border-t border-stone-200">
          <p className="text-center text-sm text-stone-500 mb-6">
            Trusted by Kenya&apos;s leading developers and agencies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
            <div className="text-stone-600 font-semibold">HASS CONSULT</div>
            <div className="text-stone-600 font-semibold">CYTONN</div>
            <div className="text-stone-600 font-semibold">ESTATES.CO.KE</div>
            <div className="text-stone-600 font-semibold">PROPTALK</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
