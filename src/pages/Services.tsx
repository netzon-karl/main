import React from 'react';
import Header from '../components/Header';

const About: React.FC = () => {
    return (
        <div className="w-full bg-white text-slate-900">
            <title>Services - Netzon Group</title>
            <Header />

            {/* Hero Section */}
            <section className="w-full min-h-[65vh] animated-gradient text-white pt-32 pb-20">
                <div className="w-full h-full px-6 sm:px-8 lg:px-16 py-8">
                    <div className="max-w-7xl mx-auto flex flex-col justify-center h-full">
                        <p className="text-xs sm:text-sm uppercase tracking-widest opacity-95 font-semibold">About Us</p>
                        <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">Netzon Group</h1>
                        <p className="mt-8 text-lg sm:text-xl text-white/95 max-w-3xl leading-relaxed">For over a decade, we've been delivering smart solutions that combine cutting-edge technology with human-centered service excellence.</p>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl sm:text-5xl font-bold text-slate-900">Who We Are</h2>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                Netzon Group is a global leader in contact center solutions and digital development. We combine our deep technical expertise with a human-centered approach to create extraordinary customer experiences.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                Our teams across Sweden, the Philippines, Slovakia, Spain, and the Czech Republic work together to deliver innovative solutions that drive business growth and customer satisfaction.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                We believe that the best solutions come from blending advanced technology with empathetic human insight.
                            </p>
                        </div>
                        <div className="rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://www.netzongroup.com/wp-content/uploads/2025/03/call-center-hotline-service-1024x635.jpg"
                                alt="Netzon Team"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Mission */}
            <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto">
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
            <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24">
                <div className="max-w-7xl mx-auto">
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
            </section>

            {/* Global Presence */}
            <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto">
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
            </section>

            {/* CTA */}
            <section className="w-full px-6 sm:px-8 lg:px-16 py-20 sm:py-24 bg-gradient-to-r from-[#0658e3] via-[#9b51e0] to-[#06a3e3] text-white">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
                    <div>
                        <h3 className="text-4xl sm:text-5xl font-bold">Ready to Partner with Us?</h3>
                        <p className="mt-6 text-lg text-white/95 max-w-2xl">Let's explore how Netzon can help drive your business forward.</p>
                    </div>
                    <div className="flex-shrink-0">
                        <a href="/contact" className="inline-block bg-white text-[#0658e3] px-8 py-4 rounded font-semibold hover:bg-gray-100 transition">Get in Touch</a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full bg-slate-900 text-slate-200 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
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