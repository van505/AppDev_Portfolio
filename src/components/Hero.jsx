import { motion } from 'framer-motion';
import { FaArrowDown } from 'react-icons/fa';
import './Hero.css';

function Hero({ isDark }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <motion.section
      id="hero"
      className={`hero ${isDark ? 'dark' : 'light'}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-name-section">
            <motion.img
              src="/public/me.jpg"
              alt="Van Dexter Balbuena"
              className="hero-profile-img"
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 60px rgba(99, 102, 241, 0.8)"
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.h1 variants={itemVariants} className="hero-title"
              whileHover={{ scale: 1.05 }}
            >
              Van Dexter Balbuena
            </motion.h1>
          </div>

          <motion.p variants={itemVariants} className="hero-subtitle"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Full Stack Developer
          </motion.p>

          <motion.p variants={itemVariants} className="hero-tagline">
            I’m a full-stack developer who enjoys transforming complex problems into elegant, responsive web applications through clean code, modern tools, and a strong focus on user experience.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="hero-buttons"
          >
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Animated background elements */}
        <motion.div
          className="hero-decoration decoration-1"
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="hero-decoration decoration-2"
          animate={{
            y: [0, 20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <FaArrowDown />
      </motion.div>
    </motion.section>
  );
}

export default Hero;
