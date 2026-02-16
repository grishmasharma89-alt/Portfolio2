import { motion } from 'framer-motion';
import { useState } from 'react';

interface Company {
  name: string;
  shortName: string;
  role: string;
  duration: string;
  description: string;
  isCurrent?: boolean;
}

const companies: Company[] = [
  {
    name: 'Herald College',
    shortName: 'HC',
    role: 'IT Academician',
    duration: 'Sept 2025 - Present',
    description: 'Teaching IT fundamentals and mentoring students in academic excellence.',
    isCurrent: true,
  },
  {
    name: 'Shreepech Internationals',
    shortName: 'SI',
    role: 'Project Manager',
    duration: 'May 2025 - Present',
    description: 'Leading end-to-end project delivery with agile methodologies.',
    isCurrent: true,
  },
  {
    name: 'Hivecraft Technology',
    shortName: 'HT',
    role: 'Project Manager',
    duration: 'Dec 2024 - June 2025',
    description: 'Led project planning, team alignment, and client communications.',
  },
  {
    name: 'CATIC',
    shortName: 'CATIC',
    role: 'Data Analyst',
    duration: 'June 2023 - Nov 2023',
    description: 'Data analysis, reporting, and international client communication.',
  },
  {
    name: 'Radiant Event Management',
    shortName: 'REM',
    role: 'Program Coordinator',
    duration: 'March 2021 - April 2021',
    description: 'Coordinated program activities and managed event documentation.',
  },
];

const CompanyShowcase = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Duplicate companies for seamless infinite scroll
  const duplicatedCompanies = [...companies, ...companies];

  return (
    <section className="py-16 lg:py-20 overflow-hidden bg-white border-y border-gray-200">
      <div className="mb-12 px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-3"
        >
          Trusted By
        </motion.p>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="font-display text-2xl lg:text-3xl font-bold"
        >
          Companies I've Worked With
        </motion.h3>
      </div>

      <div className="relative">
        <div className="flex">
          <motion.div
            className="flex gap-8 px-4"
            animate={{
              x: [0, -1800],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {duplicatedCompanies.map((company, index) => (
              <motion.div
                key={`${company.name}-${index}`}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className="relative shrink-0 w-64 h-64"
              >
                <div
                  className={`relative w-full h-full rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                    hoveredIndex === index
                      ? 'border-black bg-black'
                      : 'border-gray-300 bg-gray-50'
                  }`}
                >
                  {/* Default State - Logo */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: hoveredIndex === index ? 0 : 1,
                      scale: hoveredIndex === index ? 0.8 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-white border-2 border-gray-200 flex items-center justify-center">
                        <span className="font-display text-3xl font-bold text-black">
                          {company.shortName}
                        </span>
                      </div>
                      <p className="font-semibold text-lg text-gray-800">
                        {company.name}
                      </p>
                      {company.isCurrent && (
                        <span className="inline-block mt-2 px-3 py-1 text-xs font-medium bg-black text-white rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                  </motion.div>

                  {/* Hover State - Details */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      scale: hoveredIndex === index ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex flex-col justify-center p-6 text-white"
                  >
                    <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
                      {company.duration}
                    </p>
                    <h4 className="font-display text-2xl font-bold mb-2">
                      {company.role}
                    </h4>
                    <p className="text-sm font-medium text-gray-300 mb-3">
                      {company.name}
                    </p>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {company.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Gradient Overlays */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-linear-to-r from-white to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-linear-to-l from-white to-transparent pointer-events-none z-10" />
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          Hover over cards to see details • {companies.length} organizations
        </p>
      </div>
    </section>
  );
};

export default CompanyShowcase;
