"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchOutlined, MenuOutlined, CloseOutlined } from "@ant-design/icons";

import Link from "next/link";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sample search suggestions
  const suggestions = [
    "Software Development",
    "Web Design",
    "Mobile Apps",
    "UI/UX Design",
    "Cloud Services",
    "Consulting",
    "About Us",
    "Contact",
  ].filter(
    (item) =>
      searchQuery === "" ||
      item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Focus input when search opens
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Close on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isSearchOpen]);

  const containerVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut" as const,
      },
    },
  };

  const logoVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: 0.2,
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: 0.4 + i * 0.1,
        ease: "easeOut" as const,
      },
    }),
  };

  const searchVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: 0.8,
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    },
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: i * 0.05,
        ease: "easeOut" as const,
      },
    }),
  };

  const links = [
    { href: "/about", label: "About", isActive: true },
    { href: "/project", label: "Project" },
    { href: "/service", label: "Service" },
    { href: "/client", label: "Client" },
    { href: "/team", label: "Team" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      {/* Header Bar with Marquee */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-[#24a556] text-white py-2 overflow-hidden"
      >
        <Marquee speed={50} gradient={false} pauseOnHover={true}>
          <div className="flex items-center gap-8 px-4">
            <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
              Your Most Affordable Business Solution Partner
            </span>
            <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
              Your Most Affordable Business Solution Partner
            </span>
            <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
              Your Most Affordable Business Solution Partner
            </span>
          </div>
        </Marquee>
      </motion.div>

      {/* Sticky Navbar */}
      <motion.nav
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="sticky top-0 z-50 bg-white shadow-md w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-3 flex items-center justify-between"
      >
        {/* Logo/Company Name */}
        <motion.div variants={logoVariants} className="flex items-center">
          <Image
            src={logo}
            alt="UTXO Logo"
            width={150}
            height={60}
            className="h-auto w-24 sm:w-32 md:w-40 lg:w-[150px]"
            priority
          />
        </motion.div>

        {/* Navigation Links - Hidden on mobile, visible on md and up */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8">
          {links.map((link, index) => (
            <motion.div
              key={link.href}
              custom={index}
              variants={linkVariants}
              initial="hidden"
              animate="visible"
            >
              <Link
                href={link.href}
                className={`${
                  link.isActive
                    ? "text-[#24a556] font-medium"
                    : "text-black font-normal"
                } text-sm lg:text-base hover:text-gray-700 hover:underline transition-all`}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-4">
          {/* Search Icon - Hidden on mobile, visible on md and up */}
          <motion.div
            variants={searchVariants}
            initial="hidden"
            animate="visible"
            onClick={() => setIsSearchOpen(true)}
            className="hidden md:block cursor-pointer hover:opacity-70 transition-opacity"
          >
            <SearchOutlined
              className="text-lg sm:text-xl"
              style={{ color: "#000000" }}
            />
          </motion.div>

          {/* Hamburger Menu Button - Visible on mobile, hidden on md and up */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden cursor-pointer hover:opacity-70 transition-opacity"
            aria-label="Toggle menu"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <CloseOutlined
                    className="text-xl"
                    style={{ color: "#000000" }}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MenuOutlined
                    className="text-xl"
                    style={{ color: "#000000" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu - Visible when isMenuOpen is true */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg w-full"
        >
          <div className="flex flex-col py-4 px-4 sm:px-6 gap-4">
            {links.map((link, index) => (
              <motion.div
                key={link.href}
                custom={index}
                variants={menuItemVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href={link.href}
                  className={`${
                    link.isActive
                      ? "text-[#24a556] font-medium"
                      : "text-black font-normal"
                  } text-base hover:text-gray-700 hover:underline transition-all`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Search Popup Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
              }}
            />

            {/* Search Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Search Input */}
                <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-200">
                  <SearchOutlined className="text-xl text-gray-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="flex-1 text-lg outline-none text-gray-800 placeholder-gray-400"
                  />
                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <CloseOutlined className="text-lg text-gray-500" />
                  </button>
                </div>

                {/* Suggestions */}
                {suggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="max-h-96 overflow-y-auto"
                  >
                    {suggestions.map((suggestion, index) => (
                      <motion.div
                        key={suggestion}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0"
                        onClick={() => {
                          setSearchQuery(suggestion);
                          // Handle search action here
                          setIsSearchOpen(false);
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <SearchOutlined className="text-sm text-gray-400" />
                          <span className="text-gray-700">{suggestion}</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* No results */}
                {searchQuery && suggestions.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No results found for `{searchQuery}`
                  </motion.div>
                )}

                {/* Empty state */}
                {!searchQuery && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    Start typing to search...
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
