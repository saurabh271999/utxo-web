"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import bracket from "../../assets/images/bracket.png";
import bannercurves1 from "../../assets/images/bannercurves1.png";
import bannercurves2 from "../../assets/images/bannercurves2.png";
import aboutelements from "../../assets/aboutelements.png";
import aboutImage1 from "../../assets/images/about-image-1.png";
import aboutImage2 from "../../assets/images/about-image-2.png";
import aboutImage3 from "../../assets/images/about-image-3.png";
import Navbar from "../../components/navbar";
import ServicesSection from "../../components/services-section";
import ProjectSection from "../../components/project-section";
import TechSection from "../../components/tech-section";
import WhyChooseUsSection from "../../components/why-choose-us-section";
// import bannerbottom from "../../assets/images/bannerbottom.png";

export default function Home() {
  const overlayVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: "easeOut" as const,
      },
    },
  };

  const headlineVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        delay: 0.3,
        ease: "easeOut" as const,
      },
    },
  };

  const bracketVariants = {
    hidden: { opacity: 0, scale: 0, rotate: -180 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1,
        delay: 0.6,
        type: "spring" as const,
        stiffness: 200,
        damping: 15,
      },
    },
  };

  return (
    <>
      <Navbar />
      <div className="w-screen h-[60vh] md:h-screen relative overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/banner.mp4" type="video/mp4" />
        </video>
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          className="absolute top-0 left-0 w-full md:w-1/2 h-full bg-black/65 md:rounded-tr-[45px] z-1"
        ></motion.div>
        {/* Banner Curves - Decorative Overlays */}
        <div className="absolute bottom-12 left-0 w-full h-full z-2 opacity-20 md:opacity-100">
          <Image
            src={bannercurves1}
            alt="Banner Curves"
            fill
            className="object-cover object-bottom"
          />
        </div>
        <div
          className="absolute z-2 opacity-30 md:opacity-100"
          style={{
            top: "291px",
            left: "-57px",
            width: "1228.86px",
            height: "627.3px",
          }}
        >
          <Image
            src={bannercurves2}
            alt="Banner Curves"
            fill
            className="object-cover"
          />
        </div>

        <motion.div
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
          className="absolute left-0 top-1/2 -translate-y-1/2 px-4 sm:px-6 md:px-8 lg:px-16 z-20 w-full md:w-1/2 mx-4 sm:mx-6 md:mx-0"
        >
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
            Lets make{" "}
            <span className="text-[#90EE90] inline-flex items-center relative">
              <motion.span
                variants={bracketVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
              >
                <Image
                  src={bracket}
                  alt="{}"
                  width={40}
                  height={40}
                  className="inline-block w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 relative"
                />
              </motion.span>
            </span>{" "}
            software together!
          </h1>
        </motion.div>
      </div>
      {/* Banner Bottom Image */}
      {/* <div className="w-full relative -mt-1 z-10">
      <Image
        src={bannerbottom}
        alt="Banner Bottom"
        className="w-full h-auto"
        priority
      />
    </div> */}
      <div className="w-full bg-white rounded-tl-[30px] md:rounded-tl-[45px] rounded-tr-[30px] md:rounded-tr-[45px] py-8 sm:py-10 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* About Section */}
          <section className="relative py-4 md:py-4 lg:py-4 overflow-hidden">
            {/* Small Half Circles - Vector Graphics */}
            {/* Top Right */}
            <div className="absolute top-8 right-8 w-8 h-4 opacity-30 z-0">
              <svg viewBox="0 0 100 50" className="w-full h-full">
                <path d="M 0,50 A 50,50 0 0,1 100,50" fill="#24a556" />
              </svg>
            </div>

            {/* Top Left */}
            <div className="absolute top-12 left-4 w-6 h-3 opacity-25 z-0">
              <svg viewBox="0 0 100 50" className="w-full h-full">
                <path d="M 0,50 A 50,50 0 0,1 100,50" fill="#24a556" />
              </svg>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-12 right-12 w-10 h-5 opacity-30 z-0">
              <svg viewBox="0 0 100 50" className="w-full h-full">
                <path d="M 0,50 A 50,50 0 0,1 100,50" fill="#24a556" />
              </svg>
            </div>

            {/* Bottom Left */}
            <div className="absolute bottom-8 left-8 w-7 h-3.5 opacity-25 z-0">
              <svg viewBox="0 0 100 50" className="w-full h-full">
                <path d="M 0,50 A 50,50 0 0,1 100,50" fill="#24a556" />
              </svg>
            </div>

            {/* Middle Right */}
            <div className="absolute top-1/2 right-4 -translate-y-1/2 w-6 h-3 opacity-20 z-0">
              <svg viewBox="0 0 100 50" className="w-full h-full">
                <path d="M 0,50 A 50,50 0 0,1 100,50" fill="#24a556" />
              </svg>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 opacity-30 z-0">
              <Image
                src={aboutelements}
                alt="Decorative Elements"
                fill
                className="object-contain"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center relative z-10">
              {/* Left Side - Images Grid Layout */}
              <div className="relative w-full">
                {/* Decorative green shape between images */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 md:w-20 md:h-20">
                  <Image
                    src={aboutelements}
                    alt="Decorative Shape"
                    fill
                    className="object-contain opacity-60"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  {/* Large Left Panel - Main Image (spans 2 rows) */}
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="row-span-2 rounded-lg overflow-hidden shadow-xl relative aspect-3/4 md:aspect-4/5"
                  >
                    <Image
                      src={aboutImage1}
                      alt="Team Collaboration"
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Top-Right Panel - Sticky Notes */}
                  <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="rounded-lg overflow-hidden shadow-xl relative aspect-square"
                  >
                    <Image
                      src={aboutImage2}
                      alt="Project Planning"
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Bottom-Right Panel - Person Working */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="rounded-lg overflow-hidden shadow-xl relative aspect-4/3"
                  >
                    <Image
                      src={aboutImage3}
                      alt="Person Working"
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </div>

                {/* Decorative green shape bottom left */}
                <div className="absolute -bottom-8 -left-8 w-64 h-64 md:w-62 md:h-72 opacity-40 z-0">
                  <Image
                    src={aboutelements}
                    alt="Decorative Shape"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Right Side - Content */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative z-10"
              >
                {/* Small half circle near heading */}
                <div className="absolute -top-2 left-0 w-5 h-2.5 opacity-25 z-0">
                  <svg viewBox="0 0 100 50" className="w-full h-full">
                    <path d="M 0,50 A 50,50 0 0,1 100,50" fill="#24a556" />
                  </svg>
                </div>

                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#24a556] mb-6 relative z-10">
                  About US
                </h2>

                <p className="text-gray-700 text-base md:text-lg leading-relaxed relative z-10">
                  UTXO Web Tech is a modern digital agency offering high-quality
                  software solutions, mobile apps, custom websites, Shopify
                  stores, and WordPress development. We create stunning web
                  designs using advanced 3D graphics and smooth Framer Motion
                  animations. Our team also builds powerful CRM systems and
                  admin dashboards to help businesses manage their operations
                  efficiently. We turn ideas into fast, scalable, and visually
                  engaging digital experiences.
                </p>
              </motion.div>
            </div>
          </section>
        </div>

        {/* Services Section */}
        <section className="relative py-16 md:py-20 lg:py-24 w-full overflow-hidden bg-white">
          <div className="w-full relative z-10 px-6 sm:px-8 md:px-12 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-left mb-12 md:mb-16"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#24a556] mb-4">
                Service
              </h2>
            </motion.div>

            {/* Services Section */}
            <ServicesSection />

            {/* Technology Stack Section */}
            <TechSection />

            {/* Services Grid - 2x2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Service Card 1 - Top News */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-gray-900 rounded-lg p-6 md:p-8 relative overflow-hidden"
              >
                {/* Background Number "20" */}
                <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 opacity-10">
                  <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-blue-400 to-green-400">
                    20
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white text-lg md:text-xl font-semibold">
                      Top News
                    </h3>
                    <div className="flex gap-3 text-xs text-white">
                      <span>Login</span>
                      <span>Sign up</span>
                    </div>
                  </div>
                  <h4 className="text-white font-bold text-base md:text-lg mb-3 underline">
                    VR training app for a manufacturing company
                  </h4>
                  <p className="text-gray-400 text-sm md:text-base mb-4 leading-relaxed">
                    Throughout 2021, the company&apos;s specialists implemented
                    important skill-sharing and community development
                    initiatives as part
                  </p>
                  <a
                    href="#"
                    className="text-[#24a556] font-medium text-sm md:text-base hover:underline"
                  >
                    Read more
                  </a>
                </div>
              </motion.div>

              {/* Service Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gray-900 rounded-lg p-6 md:p-8 relative overflow-hidden"
              >
                {/* Background Geometric Shapes */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-10 right-10 w-16 h-16 border-2 border-gray-600 rounded-full"></div>
                  <div className="absolute bottom-20 left-10 w-12 h-12 bg-gray-600 rounded-full"></div>
                  <div className="absolute top-1/2 right-20 w-8 h-8 bg-gray-600"></div>
                </div>

                <div className="relative z-10">
                  <p className="text-white text-sm mb-4">10 July 2022</p>
                  <h4 className="text-white font-bold text-base md:text-lg mb-3">
                    VR training app for a manufacturing company
                  </h4>
                  <p className="text-gray-400 text-sm md:text-base mb-4 leading-relaxed">
                    Throughout 2021, the company&apos;s specialists implemented
                    important skill-sharing and community development
                    initiatives as part
                  </p>
                  <a
                    href="#"
                    className="text-white font-medium text-sm md:text-base hover:underline"
                  >
                    Read more
                  </a>
                </div>
              </motion.div>

              {/* Service Card 3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-gray-900 rounded-lg p-6 md:p-8 relative overflow-hidden"
              >
                {/* Background Number "20" */}
                <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 opacity-10">
                  <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-blue-400 to-green-400">
                    20
                  </div>
                </div>

                <div className="relative z-10">
                  <p className="text-white text-sm mb-4">05 June 2022</p>
                  <h4 className="text-white font-bold text-base md:text-lg mb-3">
                    VR training app for a manufacturing company
                  </h4>
                  <p className="text-gray-400 text-sm md:text-base mb-4 leading-relaxed">
                    Throughout 2021, the company&apos;s specialists implemented
                    important skill-sharing and community development
                    initiatives as part
                  </p>
                  <a
                    href="#"
                    className="text-white font-medium text-sm md:text-base hover:underline"
                  >
                    Read more
                  </a>
                </div>
              </motion.div>

              {/* Service Card 4 - Collection */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gray-900 rounded-lg p-6 md:p-8 relative overflow-hidden"
              >
                {/* Background Geometric Shapes */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-10 left-10 w-12 h-12 border-2 border-blue-500 rounded-full"></div>
                  <div className="absolute bottom-20 right-10 w-10 h-10 bg-yellow-500 rounded-full"></div>
                  <div className="absolute top-1/2 left-20 w-8 h-8 bg-gray-600"></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-white text-lg font-semibold">
                        PODhits
                      </span>
                    </div>
                    <div className="text-white text-xs">
                      <span>Ether</span> <span>Nev</span>
                    </div>
                  </div>
                  <div className="relative">
                    <h4 className="text-gray-300 text-2xl md:text-3xl font-light mb-4">
                      Collection
                    </h4>
                    {/* Curved Arrow */}
                    <div className="absolute top-0 left-0 w-24 h-24 opacity-50">
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        <path
                          d="M 10,50 Q 30,30 50,50 T 90,50"
                          stroke="white"
                          strokeWidth="4"
                          fill="none"
                          strokeLinecap="round"
                        />
                        <polygon points="85,45 95,50 85,55" fill="white" />
                      </svg>
                    </div>
                  </div>
                  <a
                    href="#"
                    className="text-white font-medium text-sm md:text-base hover:underline"
                  >
                    Read more
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section - Full Width */}
        <ProjectSection />

        {/* Why Choose Us Section */}
        <WhyChooseUsSection />
      </div>
    </>
  );
}
