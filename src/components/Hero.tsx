import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import heroImage from '../assets/cartoonify.png';

const Hero = () => {
  const [step, setStep] = useState<number>(-1);

  const cloudData = [
    {
      id: 'cloud-1',
      text: 'With a Bachelors degree in Information Technology from Herald College Kathmandu ',
      position: 'top-[11%] right-[-80px]',
    },
    {
      id: 'cloud-2',
      text: 'With a Bachelors degree in Information Technology from Herald College Kathmandu,',
      position: 'top-[44%] -translate-y-1/2 right-[-80px]',
    },
    {
      id: 'cloud-3',
      text: 'With a Bachelors degree in Information Technology from Herald College Kathmandu,',
      position: 'top-[63%] -translate-y-1/2 right-[-96px]',
    },
  ];

  const handleImageClick = () => {
    setStep((prev) => (prev >= cloudData.length - 1 ? -1 : prev + 1));
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center pt-20 px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4"
            >
              IT Academician & Project Manager
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.85] tracking-tight mb-8"
            >
              GRISHMA
              <br />
              <span className="relative">
                SHARMA
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="absolute bottom-2 left-0 h-1 bg-black"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg text-gray-600 max-w-md mb-8"
            >
              Transforming ideas into impactful solutions through strategic
              project management, technical expertise, and a passion for
              education.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition-colors duration-200"
              >
                Contact Me
              </a>
              <a
                href="#about"
                className="inline-flex items-center px-8 py-4 border-2 border-black text-black font-medium rounded-full hover:bg-black hover:text-white transition-all duration-200"
              >
                Learn More
              </a>
            </motion.div>
          </div>

          {/* Right Content - Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 relative -mt-12 lg:-mt-16"
          >
            <div 
              className="aspect-3/4 max-w-xs mx-auto lg:max-w-none bg-white rounded-2xl overflow-visible scale-100 mb-8 -translate-y-1 cursor-pointer relative"
              onClick={handleImageClick}
            >
              {/* Professional photo */}
              <img 
                src={heroImage} 
                alt="Grishma Sharma - Professional Photo" 
              />

              {/* Cloud Bubble */}
              <AnimatePresence mode="wait">
                {step >= 0 && (
                  <motion.div
                    key={cloudData[step].id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`absolute ${cloudData[step].position} z-20 w-56 rounded-2xl border-2 border-black bg-orange-500 px-6 py-3 text-black text-sm font-semibold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
                  >
                    {/* Speech bubble tail */}
                    <div className="absolute left-[-14px] bottom-0">
                      <div className="h-0 w-0 border-y-[8px] border-r-[12px] border-y-transparent border-r-black" />
                      <div className="absolute left-[2px] top-[-8px] h-0 w-0 border-y-[8px] border-r-[12px] border-y-transparent border-r-orange-500" />
                    </div>
                    {cloudData[step].text}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-black rounded-xl -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-black rounded-full -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

