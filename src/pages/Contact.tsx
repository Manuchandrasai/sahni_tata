import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white pattern-diamond">
      {/* Header Section */}
      <section className="relative h-[500px] bg-gray-900 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1920&h=1080&fit=crop"
            alt="Contact Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-red-600 px-8 py-4 rounded-lg mb-6 inline-block shadow-xl">
              <span className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">Contact Us</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-white">Get In Touch</h1>
            <p className="text-xl md:text-2xl text-gray-200">We're Here to Help You</p>
          </div>
        </div>
      </section>

      {/* Contact Information and Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Get in Touch</h2>
              <div className="w-24 h-1 bg-red-600 mb-6"></div>
              <p className="text-lg text-gray-700 mb-8">
                Have questions about our products or services? Want to explore partnership opportunities? Our team is ready to assist you.
              </p>

              <div className="space-y-6">
                <div className="flex items-start bg-gray-50 p-6 rounded-lg">
                  <div className="bg-red-600 p-3 rounded-full mr-4 flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Phone</h3>
                    <a
                      href="tel:+919848529755"
                      className="text-red-600 hover:text-red-700 transition-colors text-lg font-semibold"
                    >
                      +91 98485 29755
                    </a>
                    <p className="text-gray-600 mt-1">Mon - Sat: 9:00 AM - 7:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start bg-gray-50 p-6 rounded-lg">
                  <div className="bg-red-600 p-3 rounded-full mr-4 flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                    <a
                      href="mailto:sahniauto@gmail.com"
                      className="text-red-600 hover:text-red-700 transition-colors text-lg font-semibold"
                    >
                      sahniauto@gmail.com
                    </a>
                    <p className="text-gray-600 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start bg-gray-50 p-6 rounded-lg">
                  <div className="bg-red-600 p-3 rounded-full mr-4 flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Head Office</h3>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=48-16-7%2F5A+Mahanadu+Road+Vijayawada+520008"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-700 text-lg hover:text-red-600 transition-colors"
                    >
                      #48-16-7/5A, Mahanadu Road,<br />
                      Vijayawada - 520008<br />
                      Andhra Pradesh, India
                    </a>
                  </div>
                </div>

                <div className="flex items-start bg-gray-50 p-6 rounded-lg">
                  <div className="bg-red-600 p-3 rounded-full mr-4 flex-shrink-0">
                    <MessageCircle className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">WhatsApp</h3>
                    <a
                      href="https://wa.me/919848529755"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-600 hover:text-red-700 transition-colors text-lg font-semibold"
                    >
                      Chat with us on WhatsApp
                    </a>
                    <p className="text-gray-600 mt-1">Quick response for urgent queries</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white p-8 rounded-xl shadow-xl border-2 border-blue-100">
                <h2 className="text-3xl font-bold text-blue-900 mb-6">Send Us a Message</h2>

                {submitted ? (
                  <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
                    <div className="text-green-600 mb-4">
                      <svg
                        className="w-16 h-16 mx-auto"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                    <p className="text-gray-700">
                      Your message has been sent successfully. We'll get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-blue-900 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-blue-900 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-blue-900 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
                      >
                        <option value="">Select a subject</option>
                        <option value="fuel-stations">Fuel Stations</option>
                        <option value="lubricants">Lubricants Distribution</option>
                        <option value="aftermarket">Aftermarket Sales</option>
                        <option value="institutional">Institutional Sales</option>
                        <option value="dealership">Vehicle Dealerships</option>
                        <option value="partnership">Partnership Opportunities</option>
                        <option value="other">Other Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-blue-900 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900"
                        placeholder="Tell us how we can help you..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors flex items-center justify-center"
                    >
                      <Send className="mr-2" size={20} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Find Us on the Map</h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-xl border-4 border-red-600">
            <iframe
              src="https://www.google.com/maps?q=48-16-7/5A,+Mahanadu+Road,+Vijayawada,+Andhra+Pradesh+520008&hl=en&z=15&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sahni Group Head Office Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">We're Always Available</h2>
          <p className="text-xl mb-8">
            Whether you have a question, need support, or want to explore business opportunities, the Sahni Group team is here to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919848529755"
              className="bg-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors inline-flex items-center"
            >
              <Phone className="mr-2" size={20} />
              Call Now
            </a>
            <a
              href="https://wa.me/919848529755"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors inline-flex items-center"
            >
              <MessageCircle className="mr-2" size={20} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
