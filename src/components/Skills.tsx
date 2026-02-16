import { motion } from 'framer-motion';
import {
  LayoutGrid,
  TrendingUp,
  Users,
  Code,
  Megaphone,
  FileSpreadsheet,
  ArrowRight,
} from 'lucide-react';

interface Skill {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const skills: Skill[] = [
  {
    icon: <LayoutGrid size={24} />,
    title: 'Project Management',
    description:
      'Expert in Agile/Scrum methodologies, Jira board management, sprint planning, and risk analysis. Proven track record of delivering projects on time.',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'Data Analysis',
    description:
      'Proficient in data collection, cleaning, and visualization using Excel. Experience in preparing reports that drive business decisions.',
  },
  {
    icon: <Users size={24} />,
    title: 'Client Relations',
    description:
      'Strong communication skills with experience handling international clients. Skilled in requirement gathering and stakeholder management.',
  },
  {
    icon: <Code size={24} />,
    title: 'Technical Skills',
    description:
      'Foundational knowledge in C#, programming concepts, and IT fundamentals. Currently teaching IT concepts at the academic level.',
  },
  {
    icon: <Megaphone size={24} />,
    title: 'Digital Marketing',
    description:
      'IIDE certified in Digital Marketing, SEO, Social Media Marketing, Google Ads, and Performance Marketing strategies.',
  },
  {
    icon: <FileSpreadsheet size={24} />,
    title: 'Documentation',
    description:
      'Experienced in creating comprehensive project documentation, meeting minutes, and professional correspondence.',
  },
];

const certifications = [
  'Digital Marketing - IIDE',
  'SEO Fundamentals - IIDE',
  'Social Media Marketing - IIDE',
  'Google Ads - IIDE',
  'Foundational C# - Microsoft',
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="skills" className="py-24 lg:py-32 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
            What I Do
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold">
            Skills & Expertise
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-8 bg-white rounded-2xl hover:shadow-lg transition-shadow duration-300"
            >
              {/* Number */}
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-gray-100 rounded-xl group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  {skill.icon}
                </div>
                <span className="font-display text-4xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold mb-3">
                {skill.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {skill.description}
              </p>

              {/* Arrow link */}
              <div className="flex items-center gap-2 text-black opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-medium">Learn more</span>
                <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-black text-white rounded-2xl p-8 lg:p-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h3 className="font-display text-2xl lg:text-3xl font-bold mb-2">
                Certifications
              </h3>
              <p className="text-gray-400">
                Professional certifications validating my expertise
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {certifications.map((cert, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-white/10 rounded-full text-sm font-medium hover:bg-white/20 transition-colors"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
