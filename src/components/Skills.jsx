import { motion } from 'framer-motion';
import { FaReact, FaNode, FaDatabase, FaGit, FaHtml5, FaCss3Alt, FaCode } from 'react-icons/fa';
import { SiPhp, SiLaravel, SiJavascript, SiGithub } from 'react-icons/si';
import './Skills.css';

function Skills({ isDark }) {
  const skillCategories = [
    {
      name: 'Frontend',
      skills: [
        { name: 'React.js', icon: FaReact, level: 90 },
        { name: 'JavaScript', icon: SiJavascript, level: 85 },
        { name: 'HTML', icon: FaHtml5, level: 90 },
        { name: 'CSS', icon: FaCss3Alt, level: 85 },
      ],
    },
    {
      name: 'Backend',
      skills: [
        { name: 'Node.js', icon: FaNode, level: 80 },
        { name: 'PHP', icon: SiPhp, level: 75 },
        { name: 'Laravel', icon: SiLaravel, level: 75 },
      ],
    },
    {
      name: 'Database & Tools',
      skills: [
        { name: 'MySQL', icon: FaDatabase, level: 80 },
        { name: 'Git', icon: FaGit, level: 85 },
        { name: 'GitHub', icon: SiGithub, level: 85 },
        { name: 'VS Code', icon: FaCode, level: 90 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
      id="skills"
      className={`skills ${isDark ? 'dark' : 'light'}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="skills-container">
        <motion.h2 variants={itemVariants} className="section-title">
          Skills & Technologies
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="skills-grid"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="skill-category"
            >
              <h3>{category.name}</h3>
              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => {
                  const IconComponent = skill.icon;
                  return (
                    <motion.div
                      key={skillIndex}
                      className="skill-item"
                      whileHover={{ 
                        scale: 1.08,
                        y: -8,
                      }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                    >
                      <motion.div 
                        className="skill-icon"
                        whileHover={{
                          rotate: 360,
                          boxShadow: "0 0 25px rgba(99, 102, 241, 0.6)"
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        <IconComponent />
                      </motion.div>
                      <div className="skill-info">
                        <h4>{skill.name}</h4>
                        <div className="skill-bar">
                          <motion.div
                            className="skill-progress"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          />
                        </div>
                        <span className="skill-level"></span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Skills;
