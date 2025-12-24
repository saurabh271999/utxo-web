"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import template1 from "../assets/images/template-1.png";
import aboutImage1 from "../assets/images/about-image-1.png";
import aboutImage2 from "../assets/images/about-image-2.png";
import aboutImage3 from "../assets/images/about-image-3.png";
import banner1 from "../assets/images/banner1.png";
import projectbg from "../assets/images/projectbg.jpg";

export default function ServicesSection() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  const services = [
    { 
      icon: "🌐", 
      title: "Website", 
      description: "We provide beautiful and responsive websites for your business that engage your audience and drive results.",
      image: template1
    },
    { 
      icon: "📱", 
      title: "Mobile App", 
      description: "We provide beautiful mobile apps for your business, designed to deliver exceptional user experiences.",
      image: aboutImage1
    },
    { 
      icon: "🛒", 
      title: "Ecommerce by Shopify", 
      description: "We create stunning Shopify stores that help you sell products online with ease and style.",
      image: aboutImage2
    },
    { 
      icon: "📝", 
      title: "WordPress", 
      description: "We build powerful WordPress websites tailored to your business needs with modern design.",
      image: aboutImage3
    },
    { 
      icon: "💼", 
      title: "CRM", 
      description: "We develop custom CRM solutions to help you manage customer relationships effectively.",
      image: banner1
    },
    { 
      icon: "🎨", 
      title: "Web Designing", 
      description: "We design beautiful and modern web interfaces that captivate your audience.",
      image: projectbg
    },
    { 
      icon: "🎬", 
      title: "Video Editing", 
      description: "We create professional video content that tells your brand story compellingly.",
      image: template1
    },
    { 
      icon: "📊", 
      title: "Digital Marketing", 
      description: "We help grow your business with strategic digital marketing campaigns.",
      image: aboutImage1
    },
    { 
      icon: "📱", 
      title: "Social Media Handling", 
      description: "We manage your social media presence to build your brand and engage your audience.",
      image: aboutImage2
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mb-10 w-full overflow-hidden"
    >
      {/* Background image that changes with active service */}
      <motion.div
        key={activeServiceIndex}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="absolute inset-0 -z-20"
      >
        <Image
          src={services[activeServiceIndex].image}
          alt={services[activeServiceIndex].title}
          fill
          className="object-cover"
          priority={activeServiceIndex < 2}
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 -z-10" />

      {/* Content */}
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-center px-0 py-4 md:py-6 lg:py-8">
        {/* Left Side - Services List (preview 4 services) */}
        <div className="space-y-4 md:space-y-6">
          {services.slice(0, 4).map((service, index) => {
            const isActive = activeServiceIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                onClick={() => setActiveServiceIndex(index)}
                className={`flex gap-4 md:gap-6 items-start group cursor-pointer transition-all duration-300 p-4 rounded-lg ${
                  isActive
                    ? "bg-white/10 backdrop-blur shadow-md"
                    : "hover:bg-white/5"
                }`}
              >
                <motion.div
                  className="text-4xl md:text-5xl shrink-0 group-hover:scale-110 transition-transform duration-300 text-white"
                  animate={{
                    scale: isActive ? 1.2 : 1,
                  }}
                >
                  {service.icon}
                </motion.div>
                <div className="flex-1">
                  <motion.h4
                    className="text-lg md:text-xl font-semibold mb-2"
                    animate={{
                      color: isActive ? "#90EE90" : "#F9FAFB",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {service.title}
                  </motion.h4>
                  <motion.p
                    className="text-gray-200 text-sm md:text-base leading-relaxed"
                    animate={{
                      opacity: isActive ? 1 : 0.75,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {service.description}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Side - Heading / helper text */}
        <div className="text-white space-y-4 md:space-y-6 px-4 md:px-8">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Services for your business growth
          </h3>
          <p className="text-sm md:text-base text-gray-200 max-w-md">
            Click on any service on the left to see how we craft beautiful,
            high-performing digital experiences tailored to your business.
          </p>
          <Link
            href="/pages/service"
            className="inline-flex items-center px-4 py-2 rounded-full bg-white text-gray-900 text-sm md:text-base font-semibold shadow hover:bg-gray-100 transition-colors"
          >
            View all services
          </Link>
        </div>
      </div>
    </motion.div>
  );
}


