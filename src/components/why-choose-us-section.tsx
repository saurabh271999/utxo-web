"use client";

import { motion } from "framer-motion";

export default function WhyChooseUsSection() {
  const features = [
    {
      icon: "🚀",
      title: "Expert Team",
      description:
        "Our skilled professionals bring years of experience in cutting-edge technologies and industry best practices.",
    },
    {
      icon: "⚡",
      title: "Fast Delivery",
      description:
        "We understand the importance of time and deliver projects on schedule without compromising quality.",
    },
    {
      icon: "💡",
      title: "Innovative Solutions",
      description:
        "We leverage the latest technologies and creative approaches to solve complex business challenges.",
    },
    {
      icon: "🎯",
      title: "Client-Centric",
      description:
        "Your success is our priority. We work closely with you to understand and exceed your expectations.",
    },
    {
      icon: "🔒",
      title: "Secure & Reliable",
      description:
        "We implement robust security measures and follow industry standards to protect your data and applications.",
    },
    {
      icon: "📈",
      title: "Scalable Solutions",
      description:
        "Our solutions grow with your business, ensuring long-term value and adaptability to changing needs.",
    },
  ];

  return (
    <section className="relative py-16 md:py-20 lg:py-24 w-full overflow-hidden bg-white">
      <div className="w-full relative z-10 px-6 sm:px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Why <span className="text-[#24a556]">Choose Us</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
            We combine technical expertise with creative innovation to deliver
            exceptional results that drive your business forward.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="text-5xl md:text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
