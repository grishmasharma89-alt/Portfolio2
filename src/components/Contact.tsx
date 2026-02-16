import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Download, Linkedin, Github } from 'lucide-react';
import cvPdf from '../assets/Grishma Sharma-CV.pdf';

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'grishmasharma89@gmail.com',
    href: 'mailto:grishmasharma89@gmail.com',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+977 9860974787',
    href: 'tel:+9779860974787',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Shantinagar, Kathmandu',
    href: '#',
  },
];

const socialLinks = [
  {
    icon: <Linkedin size={20} />,
    label: 'LinkedIn',
    href: '#',
  },
  {
    icon: <Github size={20} />,
    label: 'GitHub',
    href: '#',
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">
              Get in Touch
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6">
              Let's Work Together
            </h2>
            <p className="text-gray-600 mb-10 max-w-md leading-relaxed">
              I'm always open to discussing new projects, opportunities, or
              partnerships. Feel free to reach out through any of the channels
              below.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 group"
                >
                  <div className="p-3 bg-gray-100 rounded-xl group-hover:bg-black group-hover:text-white transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">{item.label}</p>
                    <p className="font-medium group-hover:text-gray-600 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mb-10">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  aria-label={link.label}
                  className="p-3 bg-gray-100 rounded-xl hover:bg-black hover:text-white transition-colors duration-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>

            {/* Download CV Button */}
            <a
              href={cvPdf}
              download="Grishma_Sharma_CV.pdf"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white font-medium rounded-full hover:bg-gray-800 transition-colors duration-200"
            >
              <Download size={18} />
              Download CV
            </a>
          </motion.div>

          {/* Right - Contact Form Placeholder / Decorative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center overflow-hidden">
              {/* Decorative Pattern */}
              <div className="relative w-full h-full p-12">
                <div className="absolute inset-8 border-2 border-gray-200 rounded-xl" />
                <div className="absolute inset-16 border-2 border-gray-300 rounded-xl" />
                <div className="absolute inset-24 bg-black rounded-xl flex items-center justify-center">
                  <div className="text-center text-white p-6">
                    <p className="font-display text-3xl font-bold mb-2">GS</p>
                    <p className="text-sm text-gray-400">Open for opportunities</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -right-4 w-24 h-24 bg-gray-200 rounded-2xl -z-10"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-black rounded-xl -z-10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
