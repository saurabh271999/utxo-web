"use client";

import { motion } from "framer-motion";
import Navbar from "@/src/components/navbar";

const services = [
  {
    icon: "🌐",
    title: "Website",
    description:
      "We provide beautiful and responsive websites for your business that engage your audience and drive results.",
  },
  {
    icon: "📱",
    title: "Mobile App",
    description:
      "We provide beautiful mobile apps for your business, designed to deliver exceptional user experiences.",
  },
  {
    icon: "🛒",
    title: "Ecommerce by Shopify",
    description:
      "We create stunning Shopify stores that help you sell products online with ease and style.",
  },
  {
    icon: "📝",
    title: "WordPress",
    description:
      "We build powerful WordPress websites tailored to your business needs with modern design.",
  },
  {
    icon: "💼",
    title: "CRM",
    description:
      "We develop custom CRM solutions to help you manage customer relationships effectively.",
  },
  {
    icon: "🎨",
    title: "Web Designing",
    description:
      "We design beautiful and modern web interfaces that captivate your audience.",
  },
  {
    icon: "🎬",
    title: "Video Editing",
    description:
      "We create professional video content that tells your brand story compellingly.",
  },
  {
    icon: "📊",
    title: "Digital Marketing",
    description:
      "We help grow your business with strategic digital marketing campaigns.",
  },
  {
    icon: "📱",
    title: "Social Media Handling",
    description:
      "We manage your social media presence to build your brand and engage your audience.",
  },
];

export default function ServicePage() {
  return (
    <>
      <Navbar />
      <main className="w-full bg-white">
        <section className="pt-10 sm:pt-12 md:pt-16 lg:pt-20 pb-6 md:pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-3 md:space-y-4"
            >
              <p className="text-sm md:text-base uppercase tracking-[0.25em] text-[#24a556] font-semibold">
                Our Services
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                All the ways we help{" "}
                <span className="text-[#24a556]">grow your business</span>
              </h1>
              <p className="text-gray-600 text-sm md:text-base max-w-2xl">
                From modern websites and mobile apps to CRM systems and digital
                marketing, we deliver complete solutions tailored to your brand.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="pb-12 sm:pb-16 md:pb-20 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title + index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.05 * index }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6 flex flex-col gap-3 hover:shadow-md hover:-translate-y-1 transition-all"
                >
                  <div className="text-3xl mb-1">{service.icon}</div>
                  <h2 className="text-lg md:text-xl font-semibold text-gray-900">
                    {service.title}
                  </h2>
                  <p className="text-sm md:text-sm text-gray-600">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
