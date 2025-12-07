import FeatureCard from "../FeatureCard/FeatureCard";
import SearchBar from "../SearchBar/Searchbar";
import {Badge, Avatar} from "@heroui/react";

export default function Home(){
    return<>
 
    <section className="relative overflow-hidden bg-cyan-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              {/* Hero Content */}
              <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                  Find the right medicine, <span className="text-cyan-400">right now.</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Search for medications across nearby pharmacies, check real-time stock availability, and order instantly with our A.I.-powered system.
                </p>
              </div>

              {/* Search Bar */}
              <div className="mb-6">
                <SearchBar 
                  placeholder="Search for a medicine or pharmacy name..." 
                  
                />
              </div>

              {/* Search Hints */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
                <span>Popular searches:</span>
                <div className="flex flex-wrap gap-2 justify-center">
                  <button className="px-3 py-1 rounded-full border border-input hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-200 ">
                    Paracetamol
                  </button>
                  <button className="px-3 py-1 rounded-full border border-input hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-200">
                    Ibuprofen
                  </button>
                  <button className="px-3 py-1 rounded-full border border-input hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-200 ">
                    Antibiotic
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Background Decoration */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Your Reliable Pharmacy Partner
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                PharmaMind provides comprehensive pharmacy solutions designed for your convenience and peace of mind.
              </p>
            </div>

           
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-linear-to-br from-blue-50 to-blue-100/50 rounded-xl border border-blue-200 overflow-hidden">
                <FeatureCard
                 
                  title="Real-Time Stock"
                  description="Check medicine availability instantly across nearby pharmacies and get immediate updates."
                />
              </div>

              <div className="bg-linear-to-br from-green-50 to-green-100/50 rounded-xl border border-green-200 overflow-hidden">
                <FeatureCard
                  title="24/7 Pharmacies"
                  description="Find and order from pharmacies open around the clock near your location."
                />
              </div>

              <div className="bg-linear-to-br from-amber-50 to-amber-100/50 rounded-xl border border-amber-200 overflow-hidden">
                <FeatureCard
                 
                  title="Trusted Information"
                  description="Access reliable information about medications and professional pharmaceutical guidance."
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-linear-to-r from-cyan-100 to-primary/10 border-y border-cyan-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust PharmaMind for their pharmacy needs.
            </p>
            <button className=" text-white px-8 py-3 bg-cyan-400 rounded-lg font-semibold hover:bg-cyan-500 transition-colors">
              Explore Pharmacies
            </button>
          </div>
        </section>
    
    </>
}