import React, { useEffect, useRef, useState } from 'react';
import Header from '../components/Header';
import './Home.css';
import './ParallaxHome.css';
import { useCountUp } from "../components/useCountUp";


const Home: React.FC = () => {
  const [statsVisible, setStatsVisible] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const interactions = useCountUp(statsVisible ? 15000000 : 0, 3); // 15M in 3 seconds
  const aiResolution = useCountUp(statsVisible ? 90 : 0, 3);       // 90% in 3 seconds
  const uptime = useCountUp(statsVisible ? 99 : 0, 3);             // 99% in 3 seconds

  const featureCardsRef = useRef<HTMLDivElement>(null);
  const solutionImagesRef = useRef<HTMLDivElement>(null);
  const solutionCardsRef = useRef<HTMLDivElement>(null);
  const benefitsCardsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Trigger stats counting when stats section becomes visible
          if (entry.target === statsRef.current) {
            setStatsVisible(true);
          }
        }
      });
    }, observerOptions);

    // Observe all sections with fade-in elements
    const allSections = [
      featureCardsRef.current,
      solutionImagesRef.current,
      solutionCardsRef.current,
      benefitsCardsRef.current,
      statsRef.current
    ];

    const allCards: Element[] = [];
    allSections.forEach(section => {
      const cards = section?.querySelectorAll('.fade-in');
      if (cards) {
        cards.forEach(card => allCards.push(card));
      }
    });

    allCards.forEach((card) => observer.observe(card));

    // Also observe the stats container to trigger counting
    const statsElement = statsRef.current;
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => {
      allCards.forEach((card) => observer.unobserve(card));
      if (statsElement) {
        observer.unobserve(statsElement);
      }
    };
  }, []);

  return (
    <div className="w-full bg-white text-slate-900">
      <title>Home - Netzon Group</title>
      <Header />

      {/* Hero */}
      <section className="w-full min-h-[65vh] animated-gradient text-white pt-32 pb-20">
        <div className="w-full h-full px-6 sm:px-8 lg:px-16 py-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
            <div className="flex flex-col justify-center">
              <ul>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"><li className="absolute top-[40%] left-[10%]">Creating Positive Impact</li></h1>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"><li className="absolute top-[45%] left-[10%]">Through Technology</li></h1>
                <p className="absolute top-[48%] left-[10%] mt-8 text-lg sm:text-xl text-white/95 max-w-2xl leading-relaxed">We combine our tech roots with human-driven service to deliver scalable, high-performing customer support.</p>
                <li className="absolute top-[56%] left-[9%]">
                  <img
                    src="/images/right-down.png"
                    alt="Arrow pointing to the right"
                    className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert"
                  />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* NetzonGroup */}
      <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 section-padding" style={{ paddingBottom: '20px' }}>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
          </div>
          <div className="max-w-7xl mx-auto">
            <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">Netzon Group</p>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900">Global Contact Center Solutions</h2>
            <p className="mt-6 text-lg text-slate-600 max-w-2xl leading-relaxed">Our contact center built for today – and ready for tomorrow. We combine technology, automation, and global reach to deliver smart customer support – 24/7, on any channel, in any language. A partner that builds loyalty and grows with your business.</p>
            <img
              src="/images/right-down.png"
              alt="Arrow pointing to the right"
              className="w-16 sm:w-15 lg:w-15 h-auto object-cover"
            />
          </div>
        </div>

        <div ref={featureCardsRef} className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">

          <div className="p-8 fade-in fade-in-delay-2">
            <h3 className="text-2xl font-bold text-slate-900">Human Support,<br />Global Reach</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">Our multilingual team connects with customers around the world, bridging cultures and delivering truly personal service in every language.</p>
          </div>

          <div className="p-8 fade-in fade-in-delay-2">
            <h3 className="text-2xl font-bold text-slate-900">24/7 Availability <br />No Compromise</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">Time zones don’t limit us. We provide consistent, high-quality support around the clock, keeping your business always open, responsive, and ready.</p>
          </div>

          <div className="p-8 fade-in fade-in-delay-2">
            <h3 className="text-2xl font-bold text-slate-900">Technology That <br />Works for You</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">We blend intelligent automation with seamless system integration to streamline operations and elevate every customer interaction.</p>
          </div>

          <div className="p-8 fade-in fade-in-delay-2">
            <h3 className="text-2xl font-bold text-slate-900">Performance You <br />Can Measure</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">We’re driven by data. With real-time insights and KPI tracking, we continuously optimize every touchpoint for measurable impact.</p>
          </div>

        </div>
      </section>

      {/* Parallax Section (between NetzonGroup and Solutions) */}
      <section className="parallax-bg" style={{ width: '100vw', minHeight: '50vh' }}></section>

      {/* Solutions */}
      <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 section-padding">
        <div className="mt-16 grid grid-cols-1 md:grid-cols-1 gap-8">
          <div className="p-8">
            <h1 className="text-xs uppercase tracking-widest font-semibold text-slate-500">OUR SOLUTIONS</h1>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900">The power of people, platforms, and AI — <br />working in sync</h2>
            <img
              src="/images/right-down.png"
              alt="Arrow pointing to the right"
              className="w-16 sm:w-15 lg:w-15 h-auto object-cover"
            />
          </div>
          <div ref={solutionImagesRef} className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 mt-[0px]">
            <div className="p-8 fade-in fade-in-delay-2">
              <img
                src="/images/home/caucasian-man-and-a-mixed-race-woman-working-late-in-a-customer-support-office-1.jpg"
                alt="caucasian-man-and-a-mixed-race-woman-working-late-in-a-customer-support-office-1"
                className="h-auto object-cover"
              />
            </div>

            <div className="p-8 fade-in fade-in-delay-2">
              <img
                src="/images/home/african-american-programmer-with-digital-tablet-wo-2023-11-27-05-11-50-utc-min-1024x683.jpg"
                alt="african-american-programmer-with-digital-tablet-wo-2023-11-27-05-11-50-utc-min"
                className="h-auto object-cover"
              />
            </div>

            <div className="p-8 fade-in fade-in-delay-2">
              <img
                src="/images/home/computer-and-hands-close-up-2023-11-27-05-36-53-utc-min.jpg"
                alt="computer-and-hands-close-up-2023-11-27-05-36-53-utc-min"
                className="h-auto object-cover"
              />
            </div>
          </div>
          <div ref={solutionCardsRef} className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 mt-[0px]">
            <div className="p-8 fade-in fade-in-delay-2">
              <h3 className="text-2xl font-bold text-slate-900">Contact Center</h3>
              <p className="mt-4 text-slate-600 leading-relaxed">We deliver multilingual contact center solutions for<br />businesses of all sizes. Combining real human support with<br />
                smart technology, we ensure fast, personal service that<br />
                fosters long-term customer engagement.</p>
              <a href="/services" className="mt-6 learn-more-btn">Learn More</a>
            </div>

            <div className="p-8 fade-in fade-in-delay-2">
              <h3 className="text-2xl font-bold text-slate-900">AI Interaction &amp; Integration</h3>
              <p className="mt-4 text-slate-600 leading-relaxed">We craft smooth, connected journeys between people,<br /> platforms, and AI — improving efficiency, accuracy, and<br />
                satisfaction. With smart automation, we streamline<br />
                operations and create better experiences.</p>
              <a href="/services" className="mt-6 learn-more-btn">Learn More</a>
            </div>

            <div className="p-8 fade-in fade-in-delay-2">
              <h3 className="text-2xl font-bold text-slate-900">Development &amp; Technology</h3>
              <p className="mt-4 text-slate-600 leading-relaxed">We develop scalable digital systems — web and mobile<br />
                apps, platforms, and backend tools — tailored to your<br />
                needs. Our flexible workflows and modern tech lay the<br />
                groundwork for innovation, growth, and resilience.</p>
              <a href="/services" className="mt-6 learn-more-btn">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits / Stats */}
      <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 benefits-gradient">
        <div className="pl-[7%]">
          <p className="benefits-label font-semibold uppercase">OUR BENEFITS</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900 text-white">We come from the tech world so<br />seamless systems, smart<br />automation and scalable solutions<br />are in our DNA</h2>
          <img
            src="/images/right-down.png"
            alt="Arrow pointing to the right"
            className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert"
          />

          <div ref={benefitsCardsRef} className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="text-center fade-in fade-in-delay-2">
              <img
                src="/images/right-down.png"
                alt="Arrow pointing to the right"
                className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert benefit-icon"
              />
              <div className="text-2xl sm:text-2xl font-bold text-white text-left">Reliable<br />Customer Care</div>
              <div className="mt-3 text-lg benefits-label text-left">We're available around the clock, delivering consistently high-quality service.</div>
            </div>
            <div className="text-center fade-in fade-in-delay-2">
              <img
                src="/images/right-down.png"
                alt="Arrow pointing to the right"
                className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert benefit-icon"
              />
              <div className="text-2xl sm:text-2xl font-bold text-white text-left">Efficiency Through<br />Technology</div>
              <div className="mt-3 text-lg benefits-label text-left">We simplify your operations with automation and seamless system integration.</div>
            </div>
            <div className="text-center fade-in fade-in-delay-2">
              <img
                src="/images/right-down.png"
                alt="Arrow pointing to the right"
                className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert benefit-icon"
              />
              <div className="text-2xl sm:text-2xl font-bold text-white text-left">Smarter Results<br />with AI</div>
              <div className="mt-3 text-lg benefits-label text-left">We use AI to optimize every interaction — automatically, continuously, and intelligently.</div>
            </div>
            <div className="text-center fade-in fade-in-delay-2">
              <img
                src="/images/right-down.png"
                alt="Arrow pointing to the right"
                className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert benefit-icon"
              />
              <div className="text-2xl sm:text-2xl font-bold text-white text-left">Standout Customer<br />Experience</div>
              <div className="mt-3 text-lg benefits-label text-left">Our multilingual support builds real connections, across languages and regions.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects CTA */}
      <section id="projects" className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 section-padding">
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex-shrink-0">
          </div>
          <div>
            <p className="text-s uppercase tracking-widest font-semibold text-slate-500">OUR PROJECTS</p>
            <p className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">Driving Growth Through Smart Solutions</p>
            <p className="mt-6 text-lg text-slate-600 max-w-xl leading-relaxed">For over a decade, Netzon has delivered scalable success<br />
              through both customer service and technology. Our work spans<br />
              global contact center projects to innovative digital solutions,<br />
              empowering clients to grow with confidence. Explore our projects<br />
              and see how we turn smart ideas into real results.</p>
            <a href="/projects" className="mt-6 learn-more-btn">Explore Projects</a>
          </div>
        </div>
      </section>

      {/* WhyNetzon */}
      <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 benefits-gradient">
        <div className="pl-[7%]">
          <p className="benefits-label font-semibold uppercase">WHY NETZON</p>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900 text-white">We come from the tech world so<br />seamless systems, smart<br />automation and scalable solutions<br />are in our DNA</h2>
          <img
            src="/images/right-down.png"
            alt="Arrow pointing to the right"
            className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert"
          />

          <div ref={statsRef} className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-left fade-in fade-in-delay-2">
              <div className="text-5xl sm:text-6xl font-semibold text-[#9b51e0]">{interactions.toLocaleString()}+</div>
              <div className="mt-3 text-lg benefits-label text-left">Interactions Handled Annually</div>
            </div>
            <div className="text-justify fade-in fade-in-delay-2">
              <div className="text-5xl sm:text-6xl font-semibold text-[#9b51e0]">{aiResolution}%</div>
              <div className="mt-3 text-lg benefits-label text-justify">AI-Powered Resolution</div>
            </div>
            <div className="text-justify fade-in fade-in-delay-2">
              <div className="text-5xl sm:text-6xl font-semibold text-[#9b51e0]">{uptime}%</div>
              <div className="mt-3 text-lg benefits-label text-justify">Uptime and Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ (simple) */}
      <section className="w-full px-8 lg:px-16 py-16 bg-white">
        <div className="pl-[7%]">
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-sm uppercase">FAQ</p>
              <h2 className="mt-2 text-3xl font-bold">Find quick answers to common questions<br />about our services, process, and support</h2>
              <img
                src="/images/right-down.png"
                alt="Arrow pointing to the right"
                className="w-16 sm:w-15 lg:w-15 h-auto object-cover"
              />
            </div>
            <div></div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              {[
                { q: 'What services does Netzon Group offer?', a: 'Netzon Group provides a combination of high-performance contact center solutions and digital development services. Our offerings include multilingual and omnichannel customer support, technical helpdesk, software development, UX/UI design, project management, and AI-driven tools—customized for each client\'s goals.' },
                { q: 'What services does Netzon offer within contact centers?', a: 'We deliver a full suite of contact center services for any business sector such as inbound/outbound calls, fully AI enabled customer experience solutions and traditional including inbound, outbound native language support, technical support, sales and telemarketing, account management and virtual agent, social media and community management, live chat, and 24/7 omnichannel support—all tailored to meet your specific customer experience needs. We have significant experience in e-comm, fintech, retail and premium customer experience sectors.' },
                { q: 'Which programming languages and technologies does Netzon specialize in?', a: 'Our tech team works with native mobile development, PHP, Python, and .NET, among other tools. We select the best tech stack based on each project\'s complexity, performance needs, and future scalability.' },
                { q: 'How does Netzon integrate AI into its services?', a: 'We see AI as a necessity for higher value customer experiences, from machine based learning to Generative AI we engage this into a blended human digital strategy. Focussed on Agentic AI we develop tailored solutions which combine the best of ready made technologies to reduce investment costs and enable benefits to be realized.' },
                { q: 'How does Netzon approach project strategy and planning?', a: 'We begin by understanding your company\'s mission, goals, and audience. Our structured approach includes detailed workflows, timelines, and documentation to ensure transparency and alignment throughout every stage.' },
                { q: 'How does Netzon handle customer feedback and improvement processes?', a: 'We continuously collect and analyze customer feedback using AI-driven tools. This data helps us identify trends, optimize performance, and adapt services for better customer experience.' },
                { q: 'What is Netzon\'s experience in design services?', a: 'Our in-house design team specializes in user-centric design that balances innovation with usability. We tailor visual and functional design to each brand\'s identity while ensuring it meets industry standards.' },
                { q: 'Does Netzon offer training and support for contact center staff?', a: 'Yes, our contact center agents receive continuous comprehensive in-house and combined training with our clients, in product knowledge, customer service techniques, and tech tools. We empower our teams to deliver reliable, high-quality service all the time.' }
              ].map((f, idx) => (
                <div key={idx} className="border overflow-hidden">
                  <div 
                    className="font-medium cursor-pointer flex justify-between items-center p-4 bg-gray-50"
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  >
                    <span>{f.q}</span>
                    <span className="text-2xl ml-4 flex-shrink-0">{openFaqIndex === idx ? '−' : '+'}</span>
                  </div>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out bg-white ${
                      openFaqIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="p-4 text-slate-600">{f.a}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              {[
                { q: 'What digital solutions does Netzon provide for physical retail spaces?', a: 'Together with our partner Need+, we offer Ekin—an IoT-based system with sensors for retail stores and conventions. It controls lighting, audio, and screens while collecting valuable data for optimizing customer engagement.' },
                { q: 'Is outsourcing to Netzon\'s contact center cost-effective?', a: 'Yes. By outsourcing to Netzon, you reduce overhead, scale your operations, and access expert multilingual agents—all while maintaining excellent customer service quality.' },
                { q: 'How scalable are Netzon\'s services?', a: 'We offer full scalability—whether you need 2 agents or 200, a one-time development project, or long-term customer support. Our team grows with your business.' },
                { q: 'What industries does Netzon serve?', a: 'We work with companies across e-commerce, fintech, SaaS, telecom, retail, and more. Our experience spans both B2B and B2C environments.' },
                { q: 'Where are Netzon\'s offices located?', a: 'We have offices in Stockholm, Sweden and Davao, Philippines, along with operations in Slovakia and Spain. Additionally, we run a hub in the Czech Republic. This international presence enables us to serve both European and global clients with flexible, around-the-clock support coverage.' },
                { q: 'Does Netzon offer post-project support and long-term service?', a: 'Absolutely. We believe in building long-term relationships and offer ongoing support, maintenance, and optimization services to ensure your systems stay secure and effective.' },
                { q: 'What technologies does Netzon use in its contact centers?', a: 'We use AI chatbots, cloud-based CRMs, automation tools, analytics platforms, and omnichannel support systems to streamline communication and boost performance.' },
                { q: 'How can I contact Netzon Group?', a: 'You can reach us via email at contact@netzongroup.com, by phone at +46 702-76 67 02, or visit our office at Vasagatan 16, 111 20 Stockholm, Sweden. We look forward to hearing about your project!' }
              ].map((f, idx) => (
                <div key={idx + 8} className="border overflow-hidden">
                  <div 
                    className="font-medium cursor-pointer flex justify-between items-center p-4 bg-gray-50"
                    onClick={() => setOpenFaqIndex(openFaqIndex === (idx + 8) ? null : (idx + 8))}
                  >
                    <span>{f.q}</span>
                    <span className="text-2xl ml-4 flex-shrink-0">{openFaqIndex === (idx + 8) ? '−' : '+'}</span>
                  </div>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out bg-white ${
                      openFaqIndex === (idx + 8) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="p-4 text-slate-600">{f.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24" style={{ paddingTop: '200px' }}>
        <div className="pl-[7%]">
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold opacity-95">CONTACT US</p>
            <h3 className="mt-4 text-4xl sm:text-5xl font-bold">Explore how our advanced<br />
              technology and contact<br />
              center solutions can<br />
              enhance your business</h3>
          </div>
          <div className="flex-shrink-0">
            <a href="/contact-us" className="mt-6 learn-more-btn">Let's Connect</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-gradient-to-r from-[#0a2647] via-[#144272] to-[#205295] text-gray-300">
        <div className="px-6 sm:px-8 lg:px-16 py-16">
          <div className="pl-[7%] grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Logo Section */}
            <div>
              <img 
                width="800" 
                height="800" 
                src="https://www.netzongroup.com/wp-content/uploads/2025/03/Logo_FV-1-1.svg" 
                className="w-40" 
                alt="Netzon Group Logo" 
                decoding="async"
              />
            </div>

            {/* Navigation Section */}
            <div>
              <h4 className="font-semibold text-white text-lg mb-4">Navigation</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li><a href="/" className="hover:text-white transition">Home</a></li>
                <li><a href="/about-us/" className="hover:text-white transition">About Us</a></li>
                <li><a href="/services/" className="hover:text-white transition">Services</a></li>
                <li><a href="/projects/" className="hover:text-white transition">Projects</a></li>
                <li><a href="/contact-us/" className="hover:text-white transition">Contact</a></li>
                <li><a href="/privacy-policy/" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="/terms-of-service/" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>

            {/* Contact & Find Us Section */}
            <div>
              <h4 className="font-semibold text-white text-lg mb-4">Contact Us</h4>
              <div className="space-y-2 text-sm text-gray-300 mb-6">
                <p><a href="mailto:contact@netzongroup.com" className="hover:text-white transition">contact@netzongroup.com</a></p>
                <p><a href="mailto:careers@netzongroup.com" className="hover:text-white transition">careers@netzongroup.com</a></p>
              </div>

              <h4 className="font-semibold text-white text-lg mb-4">Find Us</h4>
              <div className="space-y-4 text-sm text-gray-300">
                <div>
                  <p className="font-semibold text-gray-200">Sweden Postal Address</p>
                  <p>Kabyssgatan 4d</p>
                  <p>120 30 Stockholm</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-200">Philippines</p>
                  <p>4/F Amaara Center</p>
                  <p>1045 Emilio Jacinto Extension</p>
                  <p>Poblacion District, Davao City</p>
                </div>
                <div>
                  <p className="font-semibold text-gray-200">Singapore</p>
                  <p>80 Raffles Place</p>
                  <p>#32-01, UOB Plaza</p>
                </div>
              </div>
            </div>

            {/* Social Icons Section */}
            <div className="flex md:justify-end gap-4">
            <a 
              href="https://www.facebook.com/netzongroup" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition"
            >
              <span className="sr-only">Facebook</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>
            <a 
              href="https://www.instagram.com/netzongroup/?igshid=NTdlMDg3MTY%3D" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition"
            >
              <span className="sr-only">Instagram</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/company/netzongroup" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition"
            >
              <span className="sr-only">LinkedIn</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;