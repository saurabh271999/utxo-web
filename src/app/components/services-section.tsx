"use client";

import { motion } from "framer-motion";

export default function ServicesSection() {
  const services = [
    { icon: "🌐", title: "Website" },
    { icon: "📱", title: "Mobile App" },
    { icon: "🛒", title: "Ecommerce by Shopify" },
    { icon: "📝", title: "WordPress" },
    { icon: "💼", title: "CRM" },
    { icon: "🎨", title: "Web Designing" },
    { icon: "🎬", title: "Video Editing" },
    { icon: "📊", title: "Digital Marketing" },
    { icon: "📱", title: "Social Media Handling" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-16 md:mb-20"
    >
      <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 md:mb-12">
        Our Services
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 * (index + 1) }}
            className={`bg-white rounded-lg p-4 md:p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100 text-center ${
              index === services.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <div className="text-3xl md:text-4xl mb-3">{service.icon}</div>
            <h4 className="text-sm md:text-base font-semibold text-gray-800">
              {service.title}
            </h4>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

