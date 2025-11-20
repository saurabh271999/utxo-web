"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as SimpleIcons from "simple-icons";

export default function TechSection() {
  const [activeTab, setActiveTab] = useState("Frontend");

  // Icon mapping for technologies - maps tech names to simple-icons slugs
  const techToIconSlug: { [key: string]: string } = {
    // Backend
    "Node.js": "nodedotjs",
    "Python": "python",
    "Java": "oracle",
    "Go": "go",
    "Ruby": "ruby",
    "PHP": "php",
    "Express.js": "express",
    "Django": "django",
    "Spring Boot": "spring",
    "FastAPI": "fastapi",
    "GraphQL": "graphql",
    
    // Frontend
    "React": "react",
    "Vue.js": "vuedotjs",
    "Angular": "angular",
    "Next.js": "nextdotjs",
    "TypeScript": "typescript",
    "JavaScript": "javascript",
    "HTML5": "html5",
    "CSS3": "css3",
    "Tailwind CSS": "tailwindcss",
    "Sass": "sass",
    "Webpack": "webpack",
    "Vite": "vite",
    "Redux": "redux",
    "Zustand": "react",
    
    // Mobile
    "React Native": "react",
    "Flutter": "flutter",
    "Swift": "swift",
    "Kotlin": "kotlin",
    "Ionic": "ionic",
    "Xamarin": "xamarin",
    "Android Studio": "android",
    "Xcode": "swift",
    "Firebase": "firebase",
    "Expo": "expo",
    
    // Web
    "Nuxt.js": "nuxtdotjs",
    "WebGL": "webgl",
    "Three.js": "threedotjs",
    
    // AI
    "TensorFlow": "tensorflow",
    "PyTorch": "pytorch",
    "OpenAI": "openai",
    "ChatGPT": "openai",
    "GPT-4": "openai",
    "R": "r",
    
    // Photo/Video
    "Adobe Photoshop": "adobephotoshop",
    "Lightroom": "adobelightroom",
    "GIMP": "gimp",
    "Canva": "canva",
    "Adobe Premiere Pro": "adobepremierepro",
    "After Effects": "adobeaftereffects",
    "Final Cut Pro": "apple",
    "DaVinci Resolve": "blackmagicdesign",
    
    // Designing
    "Figma": "figma",
    "Adobe XD": "adobexd",
    "Sketch": "sketch",
    "InVision": "invision",
    
    // Database
    "MySQL": "mysql",
    "PostgreSQL": "postgresql",
    "MongoDB": "mongodb",
    "Redis": "redis",
    "Supabase": "supabase",
    "DynamoDB": "amazondynamodb",
    "Cassandra": "apachecassandra",
    "Elasticsearch": "elasticsearch",
    
    // DevOps
    "Docker": "docker",
    "Kubernetes": "kubernetes",
    "AWS": "amazonaws",
    "Azure": "microsoftazure",
    "Git": "git",
    "CI/CD": "githubactions",
    "Jenkins": "jenkins",
    "GitHub Actions": "githubactions",
    "Terraform": "terraform",
    
    // Quality Assurance
    "Selenium": "selenium",
    "Jest": "jest",
    "Cypress": "cypress",
    "JUnit": "junit",
    "TestNG": "testng",
    "Postman": "postman",
    "API Testing": "postman",
    "Automation Testing": "selenium",
  };

  // Helper function to get icon from simple-icons
  const getTechIcon = (techName: string) => {
    const iconSlug = techToIconSlug[techName];
    
    if (iconSlug) {
      // Convert slug to simple-icons property name
      // simple-icons uses format: si + CapitalizedSlug (e.g., "nodedotjs" -> "siNodedotjs")
      const capitalizedSlug = iconSlug.charAt(0).toUpperCase() + iconSlug.slice(1);
      const iconKey = `si${capitalizedSlug}`;
      const icon = (SimpleIcons as unknown as Record<string, { title: string; hex: string; path: string }>)[iconKey];
      
      if (icon && icon.path) {
        return (
          <svg
            role="img"
            viewBox="0 0 24 24"
            className="w-12 h-12 md:w-16 md:h-16"
            fill={`#${icon.hex}`}
            xmlns="http://www.w3.org/2000/svg"
          >
            <title>{icon.title || techName}</title>
            <path d={icon.path} />
          </svg>
        );
      }
    }
    
    // Fallback for technologies without simple-icons
    return (
      <div className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center bg-gray-200 rounded-lg text-gray-500 text-xs font-medium">
        {techName.charAt(0)}
      </div>
    );
  };

  const techStacks = {
    Frontend: [
      "JavaScript", "TypeScript", "Vue.js", "Angular", "Flutter", 
      "Kotlin", "Swift", "React", "HTML5", "CSS3"
    ],
    Backend: [
      "Node.js", "Python", "Java", "Go", "Ruby", "PHP", 
      "Express.js", "Django", "Spring Boot", "FastAPI", 
      "GraphQL", "REST APIs"
    ],
    Database: [
      "MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase", 
      "Supabase", "DynamoDB", "Cassandra", "Elasticsearch"
    ],
    DevOps: [
      "Docker", "Kubernetes", "AWS", "Azure", "Git", 
      "CI/CD", "Jenkins", "GitHub Actions", "Terraform"
    ],
    "Quality Assurance": [
      "Selenium", "Jest", "Cypress", "JUnit", "TestNG", 
      "Postman", "API Testing", "Automation Testing"
    ],
  };

  const tabs = Object.keys(techStacks);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-16 md:mb-20"
    >
      {/* Title */}
      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
        App Development Technologies <span className="text-[#24a556]">We Work On</span>
      </h3>
      
      {/* Description */}
      <p className="text-gray-600 text-base md:text-lg mb-8 md:mb-12 max-w-3xl">
        Leverage the Technical Expertise of A Top Custom App Development Company to Own Feature-rich Mobile Applications.
      </p>

      {/* Tabs */}
      <div className="mb-8 md:mb-12">
        <div className="flex flex-wrap gap-4 md:gap-6 overflow-x-auto pb-2 scrollbar-hide border-b border-gray-200">
          {tabs.map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 py-3 md:py-4 font-semibold text-sm md:text-base lg:text-lg transition-all whitespace-nowrap relative ${
                activeTab === tab
                  ? "text-[#24a556]"
                  : "text-gray-600 hover:text-gray-800"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.toUpperCase()}
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#24a556]"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tech Stack Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
            {techStacks[activeTab as keyof typeof techStacks].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="flex flex-col items-center justify-center gap-3 group cursor-pointer"
              >
                <div className="transition-transform group-hover:scale-110">
                  {getTechIcon(tech)}
                </div>
                <span className="text-xs md:text-sm text-gray-700 font-medium text-center">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Content Below Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 md:mt-12"
      >
        <div className="bg-white rounded-xl p-6 md:p-8 lg:p-10 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Why Choose Our Technology Expertise?
              </h4>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
                We stay at the forefront of technology trends, continuously updating our skills and adopting the latest tools and frameworks. Our team is proficient in a wide range of technologies across multiple domains, ensuring we can deliver the best solution for your specific needs.
              </p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                From cutting-edge AI and machine learning to robust backend systems and beautiful frontend interfaces, we have the expertise to bring your vision to life.
              </p>
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                Our Approach
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-[#24a556] font-bold text-lg">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Selecting the right technology stack for optimal performance</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#24a556] font-bold text-lg">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Building scalable and maintainable solutions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#24a556] font-bold text-lg">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Following industry best practices and standards</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#24a556] font-bold text-lg">✓</span>
                  <span className="text-gray-600 text-sm md:text-base">Ensuring security and performance optimization</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

