import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  details: string[];
  tools: string[];
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Buy and Stamp',
    category: 'Project Management',
    description: 'E-commerce platform project management',
    details: [
      'Managed Jira board: created and tracked tickets, prioritized tasks, and maintained workflow transparency.',
      'Conducted daily stand-ups, monitored team progress, and removed blockers to maintain momentum.',
      'Developed and maintained a risk analysis chart to identify and mitigate potential project issues.',
      'Ensured smooth collaboration between development teams and stakeholders.',
    ],
    tools: ['Jira', 'Agile/Scrum', 'Risk Management', 'Stakeholder Communication'],
    color: 'from-violet-200 to-purple-200',
  },
  {
    id: 2,
    title: 'Talent Connects',
    category: 'Project Management',
    description: 'Talent management recruitment platform',
    details: [
      'Worked under the guidance of the Senior Project Manager to understand project planning and agile practices.',
      'Assisted in managing project workflows using Jira, including ticket creation, updates, and backlog grooming.',
      'Led client meetings to discuss progress, gather feedback, and clarify requirements.',
      'Maintained project documentation and sprint reports.',
    ],
    tools: ['Jira', 'Agile Methodology', 'Client Communication', 'Backlog Management'],
    color: 'from-blue-200 to-cyan-200',
  },
  {
    id: 3,
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'Full-stack e-commerce solution',
    details: [
      'Developed comprehensive e-commerce platform with modern tech stack.',
      'Implemented secure payment gateway integration.',
      'Created intuitive user interface with seamless checkout experience.',
      'Optimized performance for fast loading times.',
    ],
    tools: ['React', 'Node.js', 'MongoDB', 'Payment Integration'],
    color: 'from-emerald-200 to-green-200',
  },
  {
    id: 4,
    title: 'Marketing Campaign',
    category: 'Digital Marketing',
    description: 'Strategic digital marketing initiative',
    details: [
      'Designed and executed comprehensive digital marketing strategy.',
      'Implemented SEO best practices to improve search rankings.',
      'Managed social media campaigns across multiple platforms.',
      'Analyzed campaign metrics and optimized for better ROI.',
    ],
    tools: ['Google Analytics', 'SEO Tools', 'Social Media', 'Content Strategy'],
    color: 'from-orange-200 to-yellow-200',
  },
  {
    id: 5,
    title: 'Data Analytics Dashboard',
    category: 'Data Analysis',
    description: 'Business intelligence reporting system',
    details: [
      'Created interactive dashboard for real-time data visualization.',
      'Implemented automated reporting systems for key business metrics.',
      'Designed intuitive UI for non-technical stakeholders.',
      'Integrated multiple data sources for comprehensive insights.',
    ],
    tools: ['Excel', 'Data Visualization', 'SQL', 'Reporting Tools'],
    color: 'from-pink-200 to-rose-200',
  },
  {
    id: 6,
    title: 'Mobile App Design',
    category: 'UI/UX Design',
    description: 'User-centered mobile application',
    details: [
      'Conducted user research to understand target audience needs.',
      'Created wireframes and high-fidelity prototypes.',
      'Designed accessible interface following best practices.',
      'Implemented modern design system with consistent branding.',
    ],
    tools: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    color: 'from-indigo-200 to-purple-200',
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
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
    <>
      <section id="projects" className="py-24 lg:py-32 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
              Featured Work
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold">
              Project Gallery
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Click on any project to view detailed information
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
              >
                {/* Vertical Photo Card - 16:20 aspect ratio (4:5) */}
                <div className="relative aspect-4/5 rounded-2xl overflow-hidden shadow-lg mb-4">
                  <div
                    className={`absolute inset-0 bg-linear ${project.color} flex items-center justify-center`}
                  >
                    <div className="text-center p-6">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center">
                        <Camera size={28} className="text-gray-700" />
                      </div>
                      <p className="text-xs text-gray-700 font-medium">Add Photo</p>
                      <p className="text-xs text-gray-600 mt-1">16:20</p>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-medium">Click for Details</span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 right-3">
                    <span className="inline-block px-2.5 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full text-gray-800">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Text Below Photo */}
                <div className="space-y-2">
                  <h3 className="font-display text-lg lg:text-xl font-bold group-hover:text-gray-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-sm text-gray-500">
              📸 Click any card to view full project details
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-start justify-between z-10">
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-gray-100 text-xs font-medium rounded-full text-gray-800 mb-3">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-display text-3xl font-bold">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 lg:p-8">
                {/* Image Placeholder */}
                <div className="aspect-4/5 rounded-2xl overflow-hidden mb-8 max-w-sm mx-auto">
                  <div
                    className={`w-full h-full bg-linear ${selectedProject.color} flex items-center justify-center`}
                  >
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center">
                        <Camera size={40} className="text-gray-700" />
                      </div>
                      <p className="text-sm text-gray-700 font-medium">Project Image</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h4 className="font-semibold text-lg mb-3">About This Project</h4>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Key Details */}
                <div className="mb-8">
                  <h4 className="font-semibold text-lg mb-4">Key Highlights</h4>
                  <ul className="space-y-3">
                    {selectedProject.details.map((detail, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="text-black mt-1 shrink-0">•</span>
                        <span className="text-gray-600">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools Used */}
                <div>
                  <h4 className="font-semibold text-lg mb-4">Tools & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-gray-100 text-sm font-medium rounded-full text-gray-800"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
