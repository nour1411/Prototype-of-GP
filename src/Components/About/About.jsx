import { Pill } from 'lucide-react'
import React from 'react'

export default function About() {
  return (
   <>
    <section id="about" className="py-16 md:py-24 bg-linear-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* About Content */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  About <span className='text-cyan-400'>PAIS.</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-4">
                  PharmaMind A.I. System is revolutionizing how patients and healthcare providers access pharmaceutical services. We leverage cutting-edge artificial intelligence to bridge the gap between patients and pharmacies.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  Our mission is simple: make finding and ordering medicines easy, accessible, and transparent. With our intelligent system, you can search for medications, check real-time stock availability, and order from trusted pharmacies near you in seconds.
                </p>

                {/* About Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-input">
                    <div className="text-2xl font-bold text-cyan-400">500+</div>
                    <p className="text-sm text-muted-foreground">Partner Pharmacies</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-input">
                    <div className="text-2xl font-bold  text-cyan-400">50K+</div>
                    <p className="text-sm text-muted-foreground">Active Users</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-input">
                    <div className="text-2xl font-bold  text-cyan-400">24/7</div>
                    <p className="text-sm text-muted-foreground">Support Available</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-input">
                    <div className="text-2xl font-bold  text-cyan-400">100%</div>
                    <p className="text-sm text-muted-foreground">Secure & Verified</p>
                  </div>
                </div>
              </div>

              {/* About Visual */}
              <div className="relative">
                <div className="bg-linear-to-br from-primary/10 to-primary/5 rounded-2xl p-12 h-96 flex items-center justify-center border border-primary/20">
                  <div className="text-center">
                    <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                      <Pill className="w-12 h-12 text-cyan-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Smart Pharmacy Solutions</h3>
                    <p className="text-muted-foreground">Powered by A.I. for your convenience</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Values Section */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-foreground text-center mb-8">Our Core Values</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl border border-input hover:border-primary transition-colors">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Accessibility</h4>
                  <p className="text-muted-foreground">
                    We believe everyone deserves easy access to quality pharmaceutical services without barriers or complications.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl border border-input hover:border-primary transition-colors">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Innovation</h4>
                  <p className="text-muted-foreground">
                    We continuously innovate and improve our A.I. system to provide the most accurate and helpful pharmacy solutions.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl border border-input hover:border-primary transition-colors">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Trust</h4>
                  <p className="text-muted-foreground">
                    Your safety and privacy are paramount. We work only with verified pharmacies and maintain the highest security standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
   
   
   </>
  )
}
