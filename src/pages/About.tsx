import React from 'react';
import Header from '../components/Header';

const About: React.FC = () => {
    return (
        <div className="w-full bg-white text-slate-900">
            <title>About Us - Netzon Group</title>
            <Header />

            {/* Hero Section */}
            <section className="w-full min-h-[35vh] animated-gradient text-white pt-32 pb-20">
                <div className="w-full h-full px-6 sm:px-8 lg:px-16 py-8">
                    <div className="pl-[7%]">
                        <h2 className="mt-8 text-3xl sm:text-4xl md:text-5xl font-bold text-white max-w-3xl leading-tight">
                            From tech innovation to global <br />customer care: this is our journey
                        </h2>
                        <img
                            src="/images/right-down.png"
                            alt="Arrow pointing to the right"
                            className="w-16 sm:w-15 lg:w-15 h-auto object-cover filter invert"
                        />
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="w-full px-6 sm:px-8 lg:px-16">
                <div className="p-14">
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl sm:text-5xl font-semibold text-slate-900">Our journey: from tech roots to <br /> global reach</h2>
                            <br />
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                Founded in Stockholm in 2012, Netzon began as a bold tech<br />
                                startup—developing smart platforms, customized software, and<br />
                                digital solutions for fast-paced startups and global brands alike.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                As our clients grew, their needs shifted—from great tech to great<br />
                                support. That evolution led us to blend technology and human<br />
                                service, expanding our capabilities far beyond software<br />
                                development.
                            </p>
                            <img
                                src="/images/right-down.png"
                                alt="Arrow pointing to the right"
                                className="w-16 sm:w-15 lg:w-15 h-auto object-cover"
                            />
                        </div>
                        <div>
                            <img
                                src="/images/about/office-workspace.jpg"
                                alt="Netzon Team"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Are Part 2*/}
            <section className="w-full px-6 sm:px-8 lg:px-16">
                <div className="p-14">
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <img
                                src="/images/about/professional-woman.jpg"
                                alt="Netzon Team"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-4xl sm:text-5xl font-semibold text-slate-900">Today: scalable solutions with a human <br /> touch</h2>
                            <br />
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                We opened our first office in the Philippines in 2012, expanded to<br /> Singapore by 2023, and launched full-service contact centers. In<br /> 2025, we added a hub in the Czech Republic to support our<br /> European partners.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                Now a global partner, Netzon delivers tech-powered customer<br /> care across industries and time zones. We believe growth<br /> happens when smart automation meets real human connection—<br />and we’re built to lead both.
                            </p>
                            <img
                                src="/images/right-down.png"
                                alt="Arrow pointing to the right"
                                className="w-16 sm:w-15 lg:w-15 h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Mission */}
            <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 bg-slate-50">
                <div className="p-14">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-4xl font-bold text-slate-900 mb-4">Our Mission</h3>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                To create positive impact by empowering businesses through intelligent technology solutions and world-class customer support that exceed expectations.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-4xl font-bold text-slate-900 mb-4">Our Vision</h3>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                To be the global partner of choice for organizations seeking to unlock growth and innovation through seamless customer experiences and cutting-edge technology.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            {/* <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24">
                <div className="p-14">
                    <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">Core Values</p>
                    <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900">What Drives Us</h2>

                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-slate-200 rounded-lg">
                            <h3 className="text-2xl font-bold text-slate-900">Innovation</h3>
                            <p className="mt-4 text-slate-600 leading-relaxed">We constantly push boundaries and embrace new technologies to deliver next-generation solutions that matter.</p>
                        </div>

                        <div className="p-8 border border-slate-200 rounded-lg">
                            <h3 className="text-2xl font-bold text-slate-900">Integrity</h3>
                            <p className="mt-4 text-slate-600 leading-relaxed">We build trust through transparency, honesty, and accountability in everything we do.</p>
                        </div>

                        <div className="p-8 border border-slate-200 rounded-lg">
                            <h3 className="text-2xl font-bold text-slate-900">Impact</h3>
                            <p className="mt-4 text-slate-600 leading-relaxed">We measure success by the positive outcomes we create for our clients and their customers.</p>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* Global Presence */}
            {/* <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 bg-slate-50">
                <div className="p-14">
                    <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">Global Reach</p>
                    <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900">Where We Work</h2>

                    <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 border border-slate-200 rounded-lg bg-white">
                            <h4 className="text-xl font-bold text-slate-900 mb-4">🇸🇪 Stockholm, Sweden</h4>
                            <p className="text-slate-600">Our European headquarters and innovation hub.</p>
                        </div>

                        <div className="p-8 border border-slate-200 rounded-lg bg-white">
                            <h4 className="text-xl font-bold text-slate-900 mb-4">🇵🇭 Davao, Philippines</h4>
                            <p className="text-slate-600">Our primary operations and contact center hub.</p>
                        </div>

                        <div className="p-8 border border-slate-200 rounded-lg bg-white">
                            <h4 className="text-xl font-bold text-slate-900 mb-4">🇪🇸 Spain</h4>
                            <p className="text-slate-600">Supporting our European client base.</p>
                        </div>

                        <div className="p-8 border border-slate-200 rounded-lg bg-white">
                            <h4 className="text-xl font-bold text-slate-900 mb-4">🇪🇺 Poland & Czech Republic</h4>
                            <p className="text-slate-600">Regional centers of excellence and development.</p>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* CTA */}
            {/* <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 bg-gradient-to-r from-[#0658e3] via-[#9b51e0] to-[#06a3e3] text-white">
                <div className="p-14 flex flex-col md:flex-row items-center justify-between gap-12">
                    <div>
                        <h3 className="text-4xl sm:text-5xl font-bold">Ready to Partner with Us?</h3>
                        <p className="mt-6 text-lg text-white/95 max-w-2xl">Let's explore how Netzon can help drive your business forward.</p>
                    </div>
                    <div className="flex-shrink-0">
                        <a href="/contact" className="inline-block bg-white text-[#0658e3] px-8 py-4 rounded font-semibold hover:bg-gray-100 transition">Get in Touch</a>
                    </div>
                </div>
            </section> */}

            {/* Footer */}
            <footer className="w-full bg-slate-900 text-slate-200 border-t border-slate-800">
                <div className="p-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                    <div>
                        <img src="https://www.netzongroup.com/wp-content/uploads/2025/05/Logo_FV-1-1.svg" alt="Netzon" className="w-40" />
                        <p className="mt-6 text-sm">Smart Solutions — Netzon Group</p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white text-lg">Navigation</h4>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li><a href="/" className="hover:text-white transition">Home</a></li>
                            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
                            <li><a href="/services" className="hover:text-white transition">Services</a></li>
                            <li><a href="/projects" className="hover:text-white transition">Projects</a></li>
                            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white text-lg">Contact Us</h4>
                        <p className="mt-4 text-sm">Email: contact@netzongroup.com</p>
                        <p className="mt-2 text-sm">Phone: +46 702-76 67 02</p>
                        <p className="mt-4 text-sm">Vasagatan 16, 111 20 Stockholm, Sweden</p>
                    </div>
                </div>

                <div className="border-t border-slate-800 px-6 sm:px-8 lg:px-16 py-8">
                    <div className="max-w-7xl mx-auto text-sm text-slate-400 text-center">
                        <p>&copy; 2025 Netzon Group. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default About;