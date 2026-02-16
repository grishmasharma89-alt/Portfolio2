import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import abt3 from '../assets/abt3.jpeg';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left - Image */}
          <motion.div variants={itemVariants} className="relative">
            <div className="rounded-xl overflow-hidden h-full">
              <img src={abt3} alt="About" className="w-full h-full object-cover" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-black -z-10" />
          </motion.div>

          {/* Right - Content */}
          <div>
            <motion.p
              variants={itemVariants}
              className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4"
            >
              About Me
            </motion.p>
            <motion.h2
              variants={itemVariants}
              className="font-display text-4xl lg:text-5xl font-bold mb-6"
            >
              A Dedicated Professional Driving Impact Through Technology &
              Leadership
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-gray-600 mb-6 leading-relaxed"
            >
              With a Bachelor's degree in Information Technology from Herald
              College Kathmandu, I bring a unique blend of technical expertise
              and leadership skills to every project. Currently serving as both
              an IT Academician and Project Manager, I'm passionate about
              bridging the gap between technology and business objectives.
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-gray-600 mb-8 leading-relaxed"
            >
              My journey spans from data analysis at international engineering
              corporations to managing complex tech projects. I believe in
              delivering value through strategic planning, clear communication,
              and a commitment to excellence in every endeavor.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-8"
            >
              <div>
                <p className="font-display text-4xl font-bold">3+</p>
                <p className="text-sm text-gray-500 mt-1">Years Experience</p>
              </div>
              <div>
                <p className="font-display text-4xl font-bold">10+</p>
                <p className="text-sm text-gray-500 mt-1">Projects Managed</p>
              </div>
              <div>
                <p className="font-display text-4xl font-bold">5+</p>
                <p className="text-sm text-gray-500 mt-1">Certifications</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
