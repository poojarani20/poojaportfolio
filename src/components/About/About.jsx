import React from "react";
import "./About.css";
import { motion } from "framer-motion";
import { FaLaptopCode, FaProjectDiagram, FaAward } from "react-icons/fa";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowRight,
  FaTwitter,
  FaChevronRight 
  
} from "react-icons/fa";
const About = () => {
  return (
    <section id="about" className="about-section py-5">
      <div className="container-fluid">

        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mt-4 mb-5">About<span>.</span> </h2>
          <p className="section-subtitle">
           <span className="iam"> I' </span>am —  a Frontend Developer with 6+ years of experience designing and building responsive, user-focused web applications using React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, and modern frontend technologies. Experienced in developing reusable UI components, integrating REST APIs, optimizing application performance, and delivering clean, maintainable code. Skilled at transforming Figma and UI/UX designs into pixel-perfect, accessible, and cross-browser compatible interfaces. Passionate about creating fast, scalable, and engaging digital experiences while collaborating effectively with cross-functional teams in Agile environments. Committed to continuous learning and leveraging modern tools, including AI-assisted development workflows, to improve productivity and deliver high-quality web solutions.
          </p>
        </motion.div>

        <div className="row align-items-center">

          {/* Left Side */}

          <motion.div
            className="col-lg-9 about-bg"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h3><span className="bring-team"><FaChevronRight />-</span> What I bring to your team</h3>

            
            <p>
              From production travel platforms to Laravel frontends and AI-powered workflows — here is what I deliver on every project.


            </p>

          {/*<a href="/resume.pdf" className="btn btn-info mt-3">
              Download Resume
            </a>*/} 
          </motion.div>
 <div className="col-lg-3 "></div>
          {/* Right Side */}

          <motion.div
            className="col-lg-9 about-bgg"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >

            <div className="row g-4">

              <div className="col-md-3">
                <div className="about-card">
                  
                  <h4>6+</h4>
                  <p>Years Experience</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="about-card">
                  
                  <h4>50+</h4>
                  <p>Projects Built</p>
                </div>
              </div>

              <div className="col-md-3">
                <div className="about-card">
                  
                  <h4>Full-Stack</h4>
                  <p>Capable</p>
                </div>
              </div>
              <div className="col-md-3">
                <div className="about-card">
                  <h4>AI-Native</h4>
                  <p>Workflow</p>
                </div>
              </div>
<div className="col-md-4">
<div  className="btn-tech-new">
              Responsive UI Development

            </div>
            </div>
           
          <div className="col-md-4">
<div  className="btn-tech-new">
             React & Next.js


            </div>
            </div>
            <div className="col-md-4">
<div  className="btn-tech-new">
              Laravel Frontend


            </div>
            </div>
            <div className="col-md-4">
<div  className="btn-tech-new">
              WordPress Editing


            </div>
            </div>
            <div className="col-md-4">
<div  className="btn-tech-new">
              Admin Dashboard Building


            </div>
            </div>
            <div className="col-md-4">
<div  className="btn-tech-new">
              Supabase Integration


            </div>
            </div>
            <div className="col-md-4">
<div  className="btn-tech-new">
              Performance Optimization


            </div>
            </div>
            <div className="col-md-4">
<div  className="btn-tech-new">
              AI-Enhanced Workflows


            </div>
            </div>
            <div className="col-md-4">
<div  className="btn-tech-new">
             End-to-End Delivery


            </div>
            </div>
             <div className="col-md-4">
<div  className="btn-tech-new">
            Figma to Code



            </div>
            </div>
             <div className="col-md-4">
<div  className="btn-tech-new">
             Git & Collaboration



            </div>
            </div>
             <div className="col-md-4">
<div  className="btn-tech-new">
             Accessible Interfaces


            </div>
            </div>
            </div>

          </motion.div>
<div className="col-lg-3 "></div>
        </div>
<div className="row align-items-center">
  <div className="connectme">
<p>Connect with me <FaArrowRight/>    
<span className="social-icn">
 
  <a href="https://www.linkedin.com/in/poojarani20/" target="_blank" rel="noopener noreferrer">  <FaLinkedin /> </a>
 <a href="https://x.com/poojarani2020" target="_blank" rel="noopener noreferrer"><FaTwitter/></a>
<a href="https://github.com/poojarani20" target="_blank" rel="noopener noreferrer"><FaGithub/></a>
  
   
   </span>
   </p>

</div>
</div>
      </div>
    </section>
  );
};

export default About;