import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, Trophy, Star } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  highlights?: string[];
}

interface Achievement {
  title: string;
  issuer: string;
  year: string;
  icon: React.ReactNode;
}

const education: EducationItem[] = [
  {
    degree: 'Bachelor in Information Technology',
    institution: 'Herald College Kathmandu',
    location: 'Naxal, Kathmandu',
    duration: '2022 - 2025',
    highlights: [
      'Specialized in Software Development & Project Management',
      'Active participation in tech workshops and seminars',
      'Graduated with distinction',
    ],
  },
  {
    degree: 'High School (Science)',
    institution: 'Global School of Science',
    location: 'Mid Baneshwor, Kathmandu',
    duration: '2019 - 2021',
    highlights: [
      'Focused on Computer Science and Mathematics',
      'Member of Science Club',
    ],
  },
  {
    degree: 'Secondary Level Education',
    institution: 'KMC School',
    location: 'Buddhanagar, Kathmandu',
    duration: '',
  },
];

const achievements: Achievement[] = [
  {
    title: 'Digital Marketing Professional',
    issuer: 'IIDE (Indian Institute of Digital Education)',
    year: '2024',
    icon: <Trophy size={20} />,
  },
  {
    title: 'Foundational C# Certification',
    issuer: 'Microsoft',
    year: '2024',
    icon: <Award size={20} />,
  },
  {
    title: 'SEO Fundamentals',
    issuer: 'IIDE',
    year: '2024',
    icon: <Star size={20} />,
  },
  {
    title: 'Social Media Marketing',
    issuer: 'IIDE',
    year: '2024',
    icon: <Star size={20} />,
  },
  {
    title: 'Google Ads Certification',
    issuer: 'IIDE',
    year: '2024',
    icon: <Award size={20} />,
  },
  {
    title: 'Performance Marketing',
    issuer: 'IIDE',
    year: '2024',
    icon: <Star size={20} />,
  },
];

// Photo booth gallery items (placeholders for now)
const photoBoothItems = [
  { id: 1, caption: 'Graduation Day', color: 'from-purple-200 to-pink-200' },
  { id: 2, caption: 'Certificate Award', color: 'from-blue-200 to-cyan-200' },
  { id: 3, caption: 'Tech Workshop', color: 'from-green-200 to-emerald-200' },
  { id: 4, caption: 'Project Presentation', color: 'from-orange-200 to-yellow-200' },
  { id: 5, caption: 'Team Achievement', color: 'from-red-200 to-pink-200' },
  { id: 6, caption: 'Academic Excellence', color: 'from-indigo-200 to-purple-200' },
];

const EducationSection = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="education" className="py-24 lg:py-32 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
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
            Education & Achievements
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Education Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-black" size={28} />
              <h3 className="font-display text-2xl font-semibold">Education</h3>
            </div>

            <motion.div
              ref={ref}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="space-y-6"
            >
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="p-6 bg-white rounded-2xl hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <h4 className="font-semibold text-lg mb-2">{edu.degree}</h4>
                  <p className="text-gray-600 text-sm mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-gray-400 text-sm mb-1">{edu.location}</p>
                  {edu.duration && (
                    <p className="text-gray-500 text-sm mb-3">{edu.duration}</p>
                  )}
                  {edu.highlights && (
                    <ul className="space-y-2 mt-3">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="text-gray-600 text-sm flex gap-2">
                          <span className="text-gray-300 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Achievements */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="text-black" size={28} />
              <h3 className="font-display text-2xl font-semibold">
                Certifications & Achievements
              </h3>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="space-y-4"
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-4 p-5 bg-white rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                >
                  <div className="p-2 bg-black text-white rounded-lg shrink-0">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-base mb-1">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{achievement.issuer}</p>
                  </div>
                  <span className="text-xs font-medium text-gray-400 shrink-0">
                    {achievement.year}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Photo Booth Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-10">
            <h3 className="font-display text-3xl font-bold mb-2">
              Achievement Gallery
            </h3>
            <p className="text-gray-600">
              Moments that shaped my journey
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {photoBoothItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Placeholder with gradient */}
                <div
                  className={`absolute inset-0 bg-linear ${item.color} flex items-center justify-center`}
                >
                  <div className="text-center p-6">
                    <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center">
                      <Award size={28} className="text-gray-700" />
                    </div>
                    <p className="font-medium text-gray-800">{item.caption}</p>
                    <p className="text-xs text-gray-600 mt-1">Add your photo</p>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white font-medium">{item.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            📸 Replace these placeholders with your actual achievement photos
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
