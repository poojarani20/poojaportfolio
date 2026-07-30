import React from "react";
import "./Hero.css";
import { color, motion } from "framer-motion";
import Resume from "/resume.pdf";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaFilePdf,
  FaCircle   
} from "react-icons/fa";

import profile from "../../assets/images/chatgpt.png";

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container-fluid">

        <div className="row">

          {/* Left */}

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >

            <div className="hero-btns">

              <div className="exp custom-btn">
                 6+ Years Experience
              </div>

              <div className="btn-outline-light custom-btn">
               Available for opportunities
              </div>

            </div>

            <h1>
              <span>Pooja Rani</span>
            </h1>

            <h2>Frontend Engineer</h2>

            <p className="hero-desc">
              Building Fast, Modern, Responsive & User-Friendly Web Applications.
            </p>
            <p className="hero-para">
             I build polished, high-performance web interfaces with modern UI technologies, scalable UI architecture, and a strong focus on user experience and attention to every detail.
            </p>
            <div className="technical-btn mt-4">
            <div className="tech-btn">React & Next.js</div>
<div className="tech-btn">TypeScript</div>
<div className="tech-btn">Performance</div>
<div className="tech-btn">AI Workflows</div>
</div>
            <div className="hero-btns">

              <a href="#contact"   className="btn btn-info">
                Contact Me <FaArrowRight /> 
              </a>

              <a href="#projects" className="btn btn-outline-light">
                View Projects
              </a>

            </div>

            <div className="social-icons">
 <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"> <button type="button" className="btn"><FaFilePdf /> Resume </button></a>

<a href="https://github.com/poojarani20" target="_blank" rel="noopener noreferrer"> <button type="button" className="btn"> <FaGithub /> GitHub </button></a>
<a href="https://www.linkedin.com/in/poojarani20/" target="_blank" rel="noopener noreferrer"> <button type="button" className="btn"> <FaLinkedin /> LinkedIn </button></a>
              

            

            </div>

          </motion.div>

          {/* Right */}
 <div className="col-lg-6">
  <div className="row right-section">
    <p className="tag-line"> <FaCircle  /> DALIY AI WORKFLOW<br></br><span>Tools I actively use
</span></p>
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns ">

              <div className="custom-btn cgpt bntn-all">
                <div className="icons-ai">GPT</div>
                <p className="tool-detail">ChatGPT</p> 
                 <p className="tool-detail">Rapid prototyping, code review & product ideation</p>
              </div>

              

            </div>
          </motion.div>

   <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns">

              <div className="custom-btn bntn-all bntn_cl">
                <div className="icons-cl">CL</div>
                <p className="tool-detail">Claude</p> 
                 <p className="tool-detail">Deep reasoning, refactoring & architecture planning</p>
              </div>

              

            </div>
          </motion.div>
            <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns">

              <div className="bntn-all custom-btn bntn_cr">
                <div className="icons-cr">CR</div>
                <p className="tool-detail">Cursor</p> 
                 <p className="tool-detail">AI-native development & pair programming</p>
              </div>

              

            </div>
          </motion.div>
           <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns">

              <div className="bntn-all custom-btn bntn_cp">
                <div className="icons-cp">CP</div>
                <p className="tool-detail">GitHub Copilot</p> 
                 <p className="tool-detail">Inline suggestions & faster implementation</p>
              </div>

              

            </div>
          </motion.div>
           <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns">

              <div className="bntn-all custom-btn bntn_gm">
               <div className="icons-gm">GM</div>
                <p className="tool-detail">Gemini</p> 
                 <p className="tool-detail">Multimodal research & documentation</p>
              </div>

              

            </div>
          </motion.div>
           <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns">

              <div className="bntn-all custom-btn bntn_V">
               <div className="icons-V">V0</div>
                <p className="tool-detail">v0.dev</p> 
                 <p className="tool-detail">UI generation & design-to-code workflows</p>
              </div>

              

            </div>
          </motion.div>
           <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns">

              <div className="bntn-all custom-btn bntn_px">
              <div className="icons-px">PX</div>
                <p className="tool-detail">Perplexity</p> 
                 <p className="tool-detail">Technical research with cited sources</p>
              </div>

              

            </div>
          </motion.div>
           <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, scale: .5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            
          >

           <div className="hero-btns">

              <div className="bntn-all custom-btn bntn_ws">
                <div className="icons-ws">WS</div>
                <p className="tool-detail">Windsurf</p> 
                 <p className="tool-detail">Agentic coding & context-aware edits</p>
              </div>

              

            </div>
          </motion.div>
          <hr></hr>
          <p className="small-text">AI-assisted development · Faster shipping · Better quality</p>
</div>
</div>

        </div>

      </div>
    </section>
  );
};

export default Hero;