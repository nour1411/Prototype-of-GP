import { ClockIcon, Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'

export default function Contact() {
  return (
    <>
   <section id="contact" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Have questions? We'd love to hear from you. Reach out to our team and we'll get back to you as soon as possible.
              </p>
            </div>

            {/* Contact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-linear-to-br from-cyan-50 to-cyan-100 rounded-xl p-8 border border-blue-200">
                <h3 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h3>
                <form  className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
            
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-input bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyaborder-cyan-400 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      
                      placeholder="your@email.com"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-input bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyaborder-cyan-400 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                     
                      placeholder="Tell us how we can help..."
                      rows="5"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-input bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyaborder-cyan-400 focus:border-transparent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full  text-white py-3 bg-cyan-900 rounded-lg font-semibold hover:bg-cyan-800/90 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-white rounded-xl p-6 border border-input hover:border-cyan-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-cyan-50">
                        <MapPin className="h-6 w-6 text-cyan-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Office Address</h4>
                      <p className="text-muted-foreground">
                        123 Pharmacy Street<br />
                        Medical Plaza, Suite 500<br />
                        Cairo, Egypt 11562
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-input hover:border-cyan-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg  bg-cyan-50">
                        <Phone className="h-6 w-6 text-cyan-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Phone Number</h4>
                      <p className="text-muted-foreground">
                        <a href="tel:+20233338888" className="hover:text-cyaborder-cyan-400 transition-colors">
                          +20 (2) 3333-8888
                        </a><br />
                        <span className="text-sm">Available during business hours</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-input hover:border-cyan-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg  bg-cyan-50">
                        <Mail className="h-6 w-6 text-cyan-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Email Address</h4>
                      <p className="text-muted-foreground">
                        <a href="mailto:support@pharmamind.com" className="hover:text-cyaborder-cyan-400 transition-colors">
                          support@pharmamind.com
                        </a><br />
                        <span className="text-sm">We'll respond within 24 hours</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-input hover:border-cyan-400 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg  bg-cyan-50">
                        <ClockIcon className="h-6 w-6 text-cyan-400" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Business Hours</h4>
                      <p className="text-muted-foreground">
                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                        Saturday: 10:00 AM - 4:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

    
    </>
  )
}
