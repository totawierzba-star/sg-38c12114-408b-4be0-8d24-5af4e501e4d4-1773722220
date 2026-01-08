import { Mail, Phone, Linkedin, Github, ArrowDown, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1], // Custom easing for smooth motion
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24" id="hero">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-600/20 via-transparent to-transparent"></div>
      </div>

      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting */}
          <motion.p
            className="text-cyan-400 text-lg md:text-xl font-semibold mb-4 tracking-wide"
            variants={itemVariants}
          >
            Hello, I'm
          </motion.p>

          {/* Name with gradient */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent leading-tight"
            variants={itemVariants}
          >
            Piotr Wierzba
          </motion.h1>

          {/* Title */}
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl font-bold text-slate-300 mb-8"
            variants={itemVariants}
          >
            Web Analyst & Marketing Specialist
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
            variants={itemVariants}
          >
            Passionate about data-driven marketing strategies, web analytics, and creating
            meaningful digital experiences. With expertise in Google Analytics, Tag Manager,
            and marketing automation, I help businesses make informed decisions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            variants={itemVariants}
          >
            <motion.a
              href="#contact"
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/50 overflow-hidden"
              variants={buttonVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Get In Touch
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.a>

            <motion.a
              href="#experience"
              className="group px-8 py-4 bg-slate-800 text-white border-2 border-slate-700 rounded-xl font-semibold hover:border-cyan-600 hover:bg-slate-700 transition-all"
              variants={buttonVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                View Experience
              </span>
            </motion.a>
          </motion.div>

          {/* Contact Links */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            variants={itemVariants}
          >
            <motion.a
              href="mailto:wierzba.piotrek@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-sm text-slate-300 rounded-lg hover:bg-slate-700/50 hover:text-white transition-all border border-slate-700/50 hover:border-slate-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail className="w-5 h-5" />
              <span className="font-semibold">wierzba.piotrek@gmail.com</span>
            </motion.a>

            <motion.a
              href="tel:+48607527959"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-sm text-white rounded-lg hover:bg-slate-700/50 transition-all border border-slate-700/50 hover:border-slate-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-5 h-5" />
              <span className="font-semibold">+48 607 527 959</span>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/piotr-wierzba/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-sm text-slate-300 rounded-lg hover:bg-slate-700/50 hover:text-white transition-all border border-slate-700/50 hover:border-slate-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin className="w-5 h-5" />
              <span className="font-semibold">LinkedIn</span>
            </motion.a>

            <motion.a
              href="https://github.com/piotrwierzba"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-sm text-slate-300 rounded-lg hover:bg-slate-700/50 hover:text-white transition-all border border-slate-700/50 hover:border-slate-600"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
              <span className="font-semibold">GitHub</span>
            </motion.a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <motion.a
              href="#experience"
              className="flex flex-col items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <ArrowDown className="w-6 h-6" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}