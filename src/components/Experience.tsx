import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

interface ExperienceItem {
  title: string;
  company: string;
  location?: string;
  duration: string;
  isCurrent?: boolean;
  description: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: 'IT Academician',
    company: 'Herald College',
    location: 'Kathmandu',
    duration: 'Sept 2025 - Present',
    isCurrent: true,
    description: [
      'Teaching IT fundamentals and practical applications to undergraduate students.',
      'Developing curriculum and course materials aligned with industry standards.',
      'Mentoring students in academic and career development.',
    ],
  },
  {
    title: 'Project Manager',
    company: 'Shreepech Internationals',
    duration: 'May 2025 - Present',
    isCurrent: true,
    description: [
      'Leading end-to-end project delivery ensuring timely completion and client satisfaction.',
      'Coordinating cross-functional teams and managing project resources effectively.',
      'Implementing agile methodologies to optimize workflow and productivity.',
    ],
  },
  {
    title: 'Project Manager',
    company: 'Hivecraft Technology',
    location: 'Remote',
    duration: 'Dec 2024 - June 2025',
    description: [
      'Led project planning and team alignment to ensure on-time, value-driven delivery.',
      'Conducted client meetings to gather requirements, provide updates, and maintain clear communication.',
      'Oversaw daily operations, tracked progress, and ensured tasks met deadlines and quality standards.',
    ],
  },
  {
    title: 'Data Analyst',
    company: 'China National Aero-Technology International Engineering Corporation',
    location: 'Tinkune',
    duration: 'June 2023 - Nov 2023',
    description: [
      'Collected and cleaned data using Excel to support basic analysis and reporting tasks.',
      'Assisted in preparing basic reports and visualizations to support decision-making.',
      'Communicated with foreign clients to provide project updates and maintain professional correspondence.',
    ],
  },
  {
    title: 'Program Coordinator',
    company: 'Radiant Event Management',
    location: 'Jawalakhel',
    duration: 'March 2021 - April 2021',
    description: [
      'Coordinated daily activities and ensured smooth execution of program tasks.',
      'Managed schedules, meetings, and documentation to support program goals.',
    ],
  },
];

const education = [
  {
    degree: 'Bachelor in Information Technology',
    institution: 'Herald College Kathmandu, Naxal',
    duration: '2022 - 2025',
  },
  {
    degree: 'High School (Science)',
    institution: 'Global School of Science, Mid Baneshwor',
    duration: '2019 - 2021',
  },
  {
    degree: 'Secondary Level Education',
    institution: 'KMC School, Buddhanagar',
    duration: '',
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="experience" className="py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            My Journey
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            Experience & Education
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-black" size={24} />
              <h3 className="font-display text-2xl font-semibold">Experience</h3>
            </div>

            <motion.div
              ref={ref}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="relative"
            >
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200" />

              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative pl-8 pb-10 last:pb-0"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 top-1 w-3 h-3 rounded-full -translate-x-1/2 ${
                      exp.isCurrent ? 'bg-black ring-4 ring-gray-100' : 'bg-gray-300'
                    }`}
                  />

                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h4 className="font-semibold text-lg">{exp.title}</h4>
                    {exp.isCurrent && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-black text-white rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mb-1">
                    {exp.company}
                    {exp.location && `, ${exp.location}`}
                  </p>
                  <p className="text-gray-400 text-sm mb-3">{exp.duration}</p>
                  <ul className="space-y-2">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="text-gray-600 text-sm flex gap-2">
                        <span className="text-gray-300 mt-1.5">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-black" size={24} />
              <h3 className="font-display text-2xl font-semibold">Education</h3>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="space-y-6"
            >
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <h4 className="font-semibold text-lg mb-1">{edu.degree}</h4>
                  <p className="text-gray-600 text-sm">{edu.institution}</p>
                  {edu.duration && (
                    <p className="text-gray-400 text-sm mt-2">{edu.duration}</p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
