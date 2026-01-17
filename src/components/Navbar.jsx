import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        // Initial auto-expand animation
        const expandTimer = setTimeout(() => {
            setIsHovered(true);
        }, 1000);

        const collapseTimer = setTimeout(() => {
            setIsHovered(false);
        }, 3500);

        return () => {
            clearTimeout(expandTimer);
            clearTimeout(collapseTimer);
        };
    }, []);

    const toggleMobile = () => setIsMobileOpen(!isMobileOpen);

    const navLinks = [
        { title: "Home", href: "#" },
        { title: "Listings", href: "#" },
        { title: "Agents", href: "#" },
        { title: "About", href: "#" },
        { title: "Contact", href: "#" },
    ];

    return (
        <nav className="fixed top-6 left-6 z-50 flex flex-col items-start gap-2">
            <motion.div
                layout
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setIsMobileOpen(!isMobileOpen)} // Tap to toggle on mobile
                className="bg-black/80 backdrop-blur-2xl border border-white/10 rounded-full shadow-2xl overflow-hidden cursor-pointer"
                initial={{ borderRadius: 24 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
                <div className="flex items-center h-12 px-3">
                    {/* Always Visible Logo Section */}
                    <motion.div layout className="flex items-center gap-3">
                        <motion.div
                            animate={{
                                scale: isHovered ? 1.1 : 1
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0"
                        >
                            <svg
                                className="w-4 h-4 text-black"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                />
                            </svg>
                        </motion.div>
                        <motion.span
                            layout="position"
                            className="text-base font-bold text-white whitespace-nowrap mr-2"
                        >
                            RentHouse
                        </motion.span>
                    </motion.div>

                    {/* Expandable Content (Desktop) */}
                    <AnimatePresence mode="popLayout">
                        {isHovered && (
                            <motion.div
                                initial={{ opacity: 0, width: 0, clipPath: "inset(0 100% 0 0)" }}
                                animate={{ opacity: 1, width: "auto", clipPath: "inset(0 0 0 0)" }}
                                exit={{ opacity: 0, width: 0, clipPath: "inset(0 100% 0 0)" }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="hidden md:flex items-center gap-6 pl-2 pr-4 overflow-hidden"
                            >
                                <div className="h-4 w-px bg-white/20 mx-2" /> {/* Divider */}
                                <div className="flex items-center gap-5">
                                    {navLinks.map((link, index) => (
                                        <a
                                            key={index}
                                            href={link.href}
                                            className="text-xs font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
                                        >
                                            {link.title}
                                        </a>
                                    ))}
                                </div>
                                <div className="flex items-center gap-3 ml-2">
                                    <button className="text-xs font-medium text-white hover:text-neutral-300 transition-colors whitespace-nowrap">
                                        Log In
                                    </button>
                                    <button className="px-4 py-1.5 text-xs font-bold text-black bg-white rounded-full hover:bg-neutral-200 transition-colors whitespace-nowrap shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                                        Sign Up
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Mobile Vertical Expansion (Separate Island) */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        className="md:hidden bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 w-[200px] shadow-2xl overflow-hidden"
                    >
                        <div className="flex flex-col gap-3">
                            {navLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className="text-sm font-medium text-neutral-300 hover:text-white"
                                >
                                    {link.title}
                                </a>
                            ))}
                            <div className="h-px bg-white/10 my-1"></div>
                            <button className="text-sm font-medium text-left text-neutral-300">Log In</button>
                            <button className="px-4 py-2 text-sm font-bold text-black bg-white rounded-lg text-center">Sign Up</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
