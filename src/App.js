import React from 'react';

const App = () => {
  const companyPhoneNumber = '918073059899'; // Use international format without '+' or '-'
  const whatsappMessage = "Hello, I would like to get in touch regarding your services.";
  const encodedMessage = encodeURIComponent(whatsappMessage);

  // Dummy icons as SVG for a single file component
  const AboutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  );

  const ServiceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
  );

  const QualityIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17.5 22l-5.5-3-5.5 3 2.023-9.11z"/></svg>
  );

  const ProcessIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-workflow"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><path d="M17 17h4a2 2 0 0 0 2-2v-4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>
  );

  const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M12 2v20"/><path d="M18 8a6 6 0 0 0-6-6v20a6 6 0 0 0 6-6V8z"/><path d="M6 8v16a6 6 0 0 0 6-6v-20a6 6 0 0 0-6 6z"/></svg>
  );

  const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2.01l-4.42-1.1a2 2 0 0 1-1.42-.56l-5-5a2 2 0 0 1-.56-1.42l-1.1-4.42A2 2 0 0 1 4.92 2H8a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2a1 1 0 0 0-.82 1.34l.32.96a2 2 0 0 1-.5 2.58l-1.63 1.63a10 10 0 0 0 5 5l1.63-1.63a2 2 0 0 1 2.58-.5l.96.32A1 1 0 0 0 16 14a2 2 0 0 1 2 2z"/></svg>
  )

  const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  );

  const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37a4 4 0 1 1-4.75 4.75A4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>
  );

  const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 0-6 6v7H6V9h4v1a4 4 0 0 1 3.5-2h.5a6 6 0 0 0 6 6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  );
  
  const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  );


  const WhatsappIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-whatsapp"><path d="M17.412 18.423a8.5 8.5 0 1 0-8.5-8.5c0 2.227.87 4.321 2.44 5.918L6 21l3.582-1.94c1.597.57 3.284.872 5.01.872h.001a8.502 8.502 0 0 0 2.82-1.609z"/></svg>
  );

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 font-sans leading-relaxed">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/2.2.19/tailwind.min.css" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* New Header */}
      <header className="fixed w-full top-0 z-50 bg-white shadow-md backdrop-blur-md bg-opacity-80">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
            </div>
            <span className="text-2xl font-bold text-gray-800">Proworx</span>
          </div>
          <nav className="hidden md:flex space-x-8 font-semibold">
            <a href="#about" className="text-gray-600 hover:text-blue-600 transition">About</a>
            <a href="#services" className="text-gray-600 hover:text-blue-600 transition">Services</a>
            <a href="#process" className="text-gray-600 hover:text-blue-600 transition">Process</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 transition">Contact</a>
          </nav>
          <a href="#contact-buttons" className="hidden md:inline-block px-4 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition">
            Get in touch
          </a>
        </div>
      </header>
      
      {/* Hero Section */}
      <div className="pt-24">
        <section className="relative w-full h-screen flex items-center justify-center text-center text-white bg-blue-900">
          <div className="relative z-10 p-8 md:p-16 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Proworx Pvt Ltd</h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto">
              Your trusted consultancy and recruitment partner based in Bangalore.
            </p>
            <a href="#about" className="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:bg-blue-700 transition duration-300">
              Discover More
            </a>
          </div>
        </section>
      </div>

      {/* Main Content Sections */}
      <main className="container mx-auto px-4 py-16">
        
        {/* About Us Section */}
        <section id="about" className="text-center mb-16">
          <div className="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <AboutIcon />
          </div>
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Proworx Pvt Ltd is a trusted consultancy and recruitment partner based in Bangalore. We specialize in connecting
            businesses with qualified professionals across industries. Our mission is to simplify hiring for employers while
            providing candidates with the right career opportunities.
          </p>
        </section>
        
        {/* Our Services Section */}
        <section id="services" className="mb-16">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <ServiceIcon />
            </div>
            <h2 className="text-3xl font-bold">Our Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {['Permanent Recruitment', 'Contract Recruitment', 'Executive Search', 'Bulk Hiring', 'Customized Consultancy'].map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md transition duration-300">
                <h3 className="text-xl font-semibold mb-2">{service}</h3>
                <p className="text-gray-600">
                  {service === 'Permanent Recruitment' && 'Long-term employees for your business needs.'}
                  {service === 'Contract Recruitment' && 'Short-term and project-based solutions.'}
                  {service === 'Executive Search' && 'Head-hunting for leadership roles.'}
                  {service === 'Bulk Hiring' && 'Recruitment for expansions and projects.'}
                  {service === 'Customized Consultancy' && 'Workforce strategies and HR advisory.'}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us & Quality Commitment Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <QualityIcon />
              </div>
              <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
              <ul className="text-gray-600 space-y-2 list-disc list-inside">
                <li>Network of pre-screened candidates.</li>
                <li>Quick turnaround to close positions.</li>
                <li>Cost-effective recruitment.</li>
                <li>Dedicated account manager.</li>
                <li>Focus on quality and transparency.</li>
              </ul>
            </div>
            <div>
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <QualityIcon />
              </div>
              <h2 className="text-3xl font-bold mb-4">Candidate Quality Commitment</h2>
              <p className="text-gray-600">
                At Proworx, we prioritize your time by ensuring every candidate is carefully matched to your requirements. We only
                send candidates with the right skills and experience, avoiding mismatched profiles. Delivering the right fit is our top priority.
              </p>
            </div>
          </div>
        </section>
        
        {/* Our Process Section */}
        <section id="process" className="text-center mb-16">
          <div className="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <ProcessIcon />
          </div>
          <h2 className="text-3xl font-bold mb-8">Our Process</h2>
          <div className="grid md:grid-cols-5 gap-8">
            {['Understand your hiring needs', 'Shortlist and pre-screen candidates', 'Share profiles within 48-72 hours', 'Coordinate interviews', 'Support final offer & joining'].map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="text-2xl font-bold w-12 h-12 flex items-center justify-center bg-blue-600 text-white rounded-full mb-4">
                  {index + 1}
                </div>
                <p className="text-gray-600 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Engagement Models Section */}
        <section id="models" className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-8">Engagement Models</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{title: 'Success-Based Fee', text: 'Pay only on candidate joining.'}, {title: 'Retainer Model', text: 'Ongoing hiring support.'}, {title: 'Monthly Outsourcing', text: 'Extended recruitment team.'}].map((model, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md transition duration-300">
                <h3 className="text-xl font-semibold mb-2">{model.title}</h3>
                <p className="text-gray-600">{model.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* New Contact Buttons & Map Section */}
      <section id="contact-buttons" className="bg-gray-100 py-16 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 mx-auto md:mx-0">
              <MailIcon />
            </div>
            <h2 className="text-3xl font-bold mb-4">Get in touch</h2>
            <p className="text-gray-600 mb-8">
              Send us a direct message on WhatsApp to start the conversation.
            </p>
            <a
              href={`https://wa.me/${companyPhoneNumber}?text=${encodedMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
            >
              Send WhatsApp Message
              <WhatsappIcon className="ml-2" />
            </a>
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Our Location</h3>
            <a
              href="https://maps.app.goo.gl/p89tFEjpbs8ctMmJ8?g_st=iw"
              target="_blank"
              rel="noopener noreferrer"
              className="block h-64 rounded-lg overflow-hidden shadow-lg transition transform hover:scale-105 relative
              bg-gray-200 bg-center bg-cover"
              style={{
                backgroundImage: `url(https://placehold.co/600x400/E0E0E0/333333?text=Click+to+View+Map)`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 text-white text-xl font-bold opacity-0 hover:opacity-100 transition-opacity">
                View on Google Maps
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer & Next Steps Section */}
      <footer id="contact" className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-white">Next Steps</h3>
              <p className="text-lg mb-4">
                We'd be glad to discuss your hiring needs and share a customized proposal. Our team is confident that Proworx Pvt
                Ltd can help you build a strong workforce.
              </p>
              <div className="flex items-center justify-center md:justify-start space-x-2 text-white">
                <MailIcon />
                <span className="text-lg">info@proworx.in</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2 text-white mt-2">
                <PhoneIcon />
                <span className="text-lg">+91-8073059899</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2 text-white mt-2">
                <LocationIcon />
                <span className="text-lg">Bangalore, India</span>
              </div>
            </div>
            <div className="mt-8 md:mt-0">
              <h3 className="text-2xl font-bold mb-4 text-white">Follow Us</h3>
              <div className="flex justify-center md:justify-start space-x-4">
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110">
                  <LinkedinIcon />
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110">
                  <InstagramIcon />
                </a>
                <a href="https://www.facebook.com/share/1C5eQT8xP5/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110">
                  <FacebookIcon />
                </a>
                <a href={`https://wa.me/${companyPhoneNumber}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110">
                  <WhatsappIcon />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500">
            &copy; {new Date().getFullYear()} Proworx Pvt Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
