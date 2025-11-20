"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { RightOutlined, LeftOutlined } from "@ant-design/icons";
import carasoulelement from "../assets/images/carasoulelement.png";
import carasoulement2 from "../assets/images/carasoulement-2.png";

// Project Carousel Component
function ProjectCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const projects = [
    {
      id: 1,
      image: "/project-1.jpg",
      tags: ["3D", "AR/VR/MR", "2D"],
      title: "VR training app for a manufacturing company",
      isGreen: true,
    },
    {
      id: 2,
      image: "/project-2.jpg",
      tags: ["3D", "AR/VR/MR", "2D"],
      title: "VR training app for a manufacturing company",
      isGreen: false,
    },
    {
      id: 3,
      image: "/project-3.jpg",
      tags: ["3D", "AR/VR/MR", "2D"],
      title: "VR training app for a manufacturing company",
      isGreen: false,
    },
    {
      id: 4,
      image: "/project-4.jpg",
      tags: ["3D", "AR/VR/MR", "2D"],
      title: "VR training app for a manufacturing company",
      isGreen: false,
    },
    {
      id: 5,
      image: "/project-5.jpg",
      tags: ["Web", "Mobile", "UI/UX"],
      title: "E-commerce platform with advanced features",
      isGreen: false,
    },
    {
      id: 6,
      image: "/project-6.jpg",
      tags: ["3D", "Animation", "Design"],
      title: "Interactive 3D product visualization",
      isGreen: false,
    },
    {
      id: 7,
      image: "/project-7.jpg",
      tags: ["Mobile", "iOS", "Android"],
      title: "Cross-platform mobile application",
      isGreen: false,
    },
    {
      id: 8,
      image: "/project-8.jpg",
      tags: ["Web", "Dashboard", "Analytics"],
      title: "Business intelligence dashboard",
      isGreen: false,
    },
  ];

  const [cardsToShow, setCardsToShow] = useState(1);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(4); // Desktop: 4 cards
      } else if (window.innerWidth >= 768) {
        setCardsToShow(2); // Tablet: 2 cards
      } else {
        setCardsToShow(1); // Mobile: 1 card
      }
    };

    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, projects.length - cardsToShow);
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, projects.length - cardsToShow);
      return prev <= 0 ? maxIndex : prev - 1;
    });
  };

  const cardWidth = 100 / cardsToShow;

  return (
    <div className="relative w-full">
      {/* Carousel Container */}
      <div className="relative overflow-hidden w-full">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * cardWidth}%)`,
          }}
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="flex-shrink-0 px-2"
              style={{ 
                width: cardsToShow === 1 ? '85%' : `${cardWidth}%`,
                maxWidth: cardsToShow === 1 ? '400px' : 'none'
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white overflow-hidden shadow-lg h-full relative w-full mx-auto"
              >
                {/* Tags */}
                <div className="absolute top-4 left-4 z-10 flex gap-2 flex-wrap">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="bg-white/90 backdrop-blur-sm px-2 py-1 text-xs font-medium text-gray-700 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Image */}
                <div className="relative w-full aspect-[4/3] md:aspect-[3/2] bg-[#0a0a0f] overflow-hidden min-h-[250px] md:min-h-[300px]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content with Overlay */}
                <div 
                  className="relative p-8 md:p-10 min-h-[120px] md:min-h-[140px]"
                  style={project.isGreen ? { backgroundColor: '#3f3f3f' } : {}}
                >
                  {/* Carousel element image for first card */}
                  {project.isGreen && (
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
                      <Image
                        src={carasoulelement}
                        alt="Carousel Element"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  {/* Carousel element image for other cards */}
                  {!project.isGreen && (
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                      <Image
                        src={carasoulement2}
                        alt="Carousel Element"
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between relative z-10">
                    <p className={`font-medium text-sm md:text-base flex-1 pr-4 ${
                      project.isGreen ? 'text-white' : 'text-gray-800'
                    }`}>
                      {project.title}
                    </p>
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                        project.isGreen
                          ? "bg-[#24a556]"
                          : "bg-black"
                      } cursor-pointer hover:opacity-80 transition-opacity`}
                    >
                      <RightOutlined className="text-white text-sm" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
        aria-label="Previous project"
      >
        <LeftOutlined className="text-gray-700 text-sm md:text-base" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-20"
        aria-label="Next project"
      >
        <RightOutlined className="text-gray-700 text-sm md:text-base" />
      </button>
    </div>
  );
}

export default function ProjectSection() {
  return (
    <section className="relative mt-16 md:mt-20 lg:mt-24 py-16 md:py-20 lg:py-24 w-full overflow-hidden bg-white">
      {/* Background Image */}
      <div className="absolute bottom-0 left-0 z-0">
        {/* Add background image here if needed */}
      </div>
      
      <div className="w-full relative z-10 px-6 sm:px-8 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#24a556] mb-4">
            Project
          </h2>
        </motion.div>

        {/* Projects Carousel */}
        <ProjectCarousel />
      </div>
    </section>
  );
}

