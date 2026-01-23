import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

function Projects({ isDark }) {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce application with product catalog, shopping cart, and payment integration.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true,
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates and team collaboration features.',
      technologies: ['React.js', 'Firebase', 'Tailwind CSS'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true,
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A weather application that displays real-time weather data with beautiful visualizations.',
      technologies: ['React.js', 'OpenWeather API', 'Chart.js'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: false,
    },
    {
      id: 4,
      title: 'Blog Platform',
      description: 'A feature-rich blogging platform with markdown support and user authentication.',
      technologies: ['Next.js', 'MongoDB', 'NextAuth.js'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: false,
    },
    {
      id: 5,
      title: 'Social Media Dashboard',
      description: 'A dashboard for managing social media accounts with analytics and scheduling features.',
      technologies: ['React.js', 'Laravel', 'MySQL'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true,
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing projects and skills.',
      technologies: ['React.js', 'Framer Motion', 'CSS3'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: false,
    },
  ];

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

  const ProjectCard = ({ project }) => (
    <motion.div
      className={`project-card ${project.featured ? 'featured' : ''}`}
      variants={itemVariants}
      whileHover={{ 
        y: -12,
        scale: 1.02
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="project-header">
        <h3>{project.title}</h3>
        {project.featured && (
          <span className="featured-badge">Featured</span>
        )}
      </div>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-tech">
        {project.technologies.map((tech, index) => (
          <span key={index} className="tech-tag">
            {tech}
          </span>
        ))}
      </div>

      <div className="project-links">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link github-link"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="View source code"
        >
          <FaGithub />
          Code
        </motion.a>
        <motion.a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link demo-link"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="View live demo"
        >
          <FaExternalLinkAlt />
          Demo
        </motion.a>
      </div>
    </motion.div>
  );

  return (
    <motion.section
      id="projects"
      className={`projects ${isDark ? 'dark' : 'light'}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="projects-container">
        <motion.h2 variants={itemVariants} className="section-title">
          Featured Projects
        </motion.h2>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Projects;
