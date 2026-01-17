import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-zinc-950 border-t border-white/5 pt-12 md:pt-20 pb-8 md:pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-1 space-y-6">
                        <h3 className="text-2xl font-bold text-white">Ace.</h3>
                        <p className="text-neutral-400 leading-relaxed">
                            Premium rental properties for the modern lifestyle. Experience luxury and comfort like never before.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-cyan-500 transition-colors"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'Properties', 'Agents', 'About Us', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-neutral-400 hover:text-cyan-400 transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6">Legal</h4>
                        <ul className="space-y-4">
                            {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Disclaimer'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-neutral-400 hover:text-cyan-400 transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-span-2 md:col-span-1">
                        <h4 className="text-lg font-semibold text-white mb-6">Newsletter</h4>
                        <p className="text-neutral-400 mb-4">
                            Subscribe to get the latest updates and offers.
                        </p>
                        <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-zinc-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 w-full"
                            />
                            <button
                                type="submit"
                                className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg px-4 py-3 transition-colors shrink-0"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                    <p className="text-neutral-500 text-sm">
                        © 2024 Ace Real Estate. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-neutral-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
