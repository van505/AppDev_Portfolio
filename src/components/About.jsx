import { motion } from 'framer-motion';
import './About.css';

function About({ isDark }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.section
      id="about"
      className={`about ${isDark ? 'dark' : 'light'}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="about-container">
        <motion.h2 variants={itemVariants} className="section-title">
          About Me
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="about-content"
        >
          <p>
            Hello! I'm <strong>Van Dexter Balbuena</strong>, 21 years old, living in Butuan City, Philippines. 
            I'm a passionate Full Stack Developer with a dedication to building responsive, user-friendly web applications. With expertise 
            in both frontend and backend technologies, I create seamless digital experiences that 
            combine functionality with elegant design.
          </p>

          <p>
            My journey in web development has been driven by a love for problem-solving and 
            continuous learning. I believe in writing clean, maintainable code and following 
            best practices to ensure scalability and performance. I'm particularly excited about 
            modern JavaScript frameworks and the endless possibilities they offer for creating 
            dynamic, interactive applications.
          </p>

          <p>
            When I'm not coding, you can find me exploring new technologies, contributing to 
            open-source projects, or working on side projects that push my skills further. 
            I'm always eager to collaborate with talented teams and take on challenges that 
            help me grow as a developer.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="about-highlights"
        >
          <motion.div variants={itemVariants} className="highlight-card"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <h3>Clean Code</h3>
            <p>Writing readable, maintainable code following industry standards and best practices</p>
          </motion.div>
          <motion.div variants={itemVariants} className="highlight-card"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <h3>Responsive Design</h3>
            <p>Creating beautiful interfaces that work seamlessly across all devices and screen sizes</p>
          </motion.div>
          <motion.div variants={itemVariants} className="highlight-card"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <h3>Performance</h3>
            <p>Optimizing applications for speed and efficiency to deliver excellent user experiences</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default About;
