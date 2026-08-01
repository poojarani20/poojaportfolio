import React from "react";
import "./Skills.css";
import { motion } from "framer-motion";
import { MdDns } from "react-icons/md";
import { VscVscode } from "react-icons/vsc";
import { SiNextdotjs,SiTypescript,SiJavascript,SiFramer,SiHtml5,SiReactquery,SiExpress,SiAntdesign,SiTailwindcss,
SiStyledcomponents,SiMui,SiMongodb,SiSupabase,SiSqlite, SiVite,
  SiAxios,
  SiResend,
  SiVercel,SiClaude,SiCursor,SiGithubcopilot,SiGooglegemini,   } from "react-icons/si";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaLaptopCode,
  FaServer,
  FaLayerGroup,
  FaLaravel,
  FaWordpress,
  FaNetworkWired,
  FaNodeJs,
  FaSass,
  FaTools,
  FaBrain,
  FaRobot
 
} from "react-icons/fa";

const skills = [
  {
    icon: <FaLaptopCode />,
    name: "Frontend",
    percent: "6",
  techs: [
      { icon: <FaReact />, name: "React" },
      { icon: <SiNextdotjs />, name: "Next.js" },
       { icon: <SiTypescript />, name: "TypeScript" },
      { icon: <SiJavascript />, name: "JavaScript" },
       { icon: <SiHtml5 />, name: "HTML5" },
      { icon: <SiFramer />, name: "Framer Motion" },
      
    ],
  },

  {
    icon: <MdDns />,
    name: "Backend",
    percent: "3",

    techs: [
      { icon: <FaLaravel  />, name: "Laravel" },
      { icon: <FaWordpress />, name: "WordPress" },
       { icon: <FaNetworkWired />, name: "REST APIs" },
      
       
    ],
  }, 
  {
    icon: <FaLayerGroup />,
    name: "Frameworks",
    percent: "6",

techs: [
      { icon: <SiNextdotjs  />, name: "Next.js" },
      { icon: <FaReact />, name: "React" },
       { icon: <SiReactquery  />, name: "React Query" },
       { icon: <FaBootstrap  />, name: "Bootstrap" },
        { icon: <FaNodeJs  />, name: "Node.Js" },
       { icon: <SiExpress  />, name: "Express.js" },
      
       
    ],

  },

{
    icon: <SiAntdesign />,
    name: "Styling",
    percent: "5",

    techs: [
      { icon: <SiTailwindcss  />, name: "Tailwind CSS" },
      { icon: <FaSass />, name: "Sass / SCSS" },
       { icon: <SiStyledcomponents />, name: "Styled Components" },
       { icon: <FaCss3Alt />, name: "CSS3" },
       { icon: <SiMui />, name: "Material UI" },
      
       
    ],
  }, 

  {
    icon: <FaServer />,
    name: "Database",
    percent: "4",

    techs: [
      { icon: <SiSqlite  />, name: "SQL" },
      { icon: <SiSupabase />, name: "Supabase" },
       { icon: <SiMongodb />, name: "MongoDB" },
       { icon: <  FaReact/>, name: "React Query" },
      
      
       
    ],
  }, 
  {
    icon: <FaTools />,
    name: "Tools",
    percent: "8",

    techs: [
      { icon: <FaGitAlt  />, name: "Git" },
      { icon: <FaGithub />, name: "GitHub" },
       { icon: <FaNetworkWired />, name: "Vite" },
        { icon: <FaFigma  />, name: "Figma" },
      { icon: <VscVscode />, name: "VS Code" },
       { icon: <SiAxios />, name: "Axios" },
        { icon: <SiResend  />, name: "Resend" },
        { icon: <SiVercel  />, name: "Vercel" },
       
    ],
  }, 
   {
    icon: <FaBrain />,
    name: "AI",
    percent: "6",

    techs: [
      { icon: <FaRobot  />, name: "ChatGPT" },
      { icon: <SiClaude />, name: "Claude" },
       { icon: <SiCursor />, name: "Cursor" },
       { icon: <SiGithubcopilot/>, name: "Copilot" },
        { icon: <SiGooglegemini/>, name: "Gemini" },
         { icon: <SiVercel/>, name: "v0.dev" },
      
      
       
    ],
  }, 
  
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section py-5">
      <div className="container-fluid">

        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mt-4 mb-5"> Tech Stack <span>.</span> </h2>

          <p className="section-subtitle">
            The technologies I use daily to build fast, accessible, and production-ready <br></br>web applications — from interface engineering to backend integration <br></br>and AI-assisted workflows.
          </p>
        </motion.div>

        <div className="row">

          {skills.map((skill, index) => (

            <motion.div
              className="col-lg-4 mb-4"
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .6, delay: index * .1 }}
              viewport={{ once: true }}
            >

              <div className="skill-card">

                <div className="skill-top">

                  <div className="skill-icon">
                    {skill.icon}
                  </div>

                  <h5>{skill.name}</h5>

                  <span>{skill.percent}</span>

                </div>
                <hr></hr>
                <div className="row">
          {(skill.techs || []).map((tech, index1) => (
            <div className="col-lg-6" key={`${index}-${index1}`}>
              <div className="new-card">
                {tech.icon} {tech.name}
              </div>
            </div>
          ))}
        </div>
               {/*<div className="progress">

                  <div
                    className="progress-bar"
                    style={{ width: skill.width }}
                  ></div>

                </div> */}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;