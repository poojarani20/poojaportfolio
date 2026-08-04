import React from "react";
import "./Footer.css";
import { motion } from "framer-motion";
import Resume from "/resume.pdf";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
  FaGlobe,
  FaFilePdf 
} from "react-icons/fa";

const Footer = () => {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="contact-section py-5">
        <div className="container-fluid">

          <motion.div
            className="text-center mb-5"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title mt-4">Contact Me <span>.</span></h2>

            <p className="section-subtitle-contact mt-5 mb-4">
              Let's work together
            </p>
            <h3 className="inner-subtitle mb-4"> Let's Build Something <br></br><span>Great Together</span>.</h3>
            <p  className="section-subtitle-contact_p">I'm currently open to Frontend Developer opportunities <br></br>and freelance projects. If you're looking for someone to build responsive, <br></br>high-performance web applications, let's connect<br></br> and create something great together.</p>
          </motion.div>

          <div className="row">
<div className="col-lg-2"></div>
            <div className="col-lg-8">

              <div className="footer-social">

                <a href="mailto:20pooja.rani20@gmail.com"  target="_blank" rel="noopener noreferrer">
                  <FaEnvelope /> 20pooja.rani20@gmail.com
                </a>

               <a href="https://www.linkedin.com/in/poojarani20/" target="_blank" rel="noopener noreferrer">
                  <FaLinkedin /> poojarani20
                </a>
<br></br><br></br><br></br>
                <a href="https://github.com/poojarani20" target="_blank" rel="noopener noreferrer">
                  <FaGithub /> poojarani20
                </a>

               <a href="resume.pdf" target="_blank" rel="noopener noreferrer">
                  <FaFilePdf /> Download Resume
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <FaGlobe /> Portfolio
                </a>

              

              </div>

            </div>
<div className="col-lg-2"></div>
           {/* <div className="col-lg-6">

              <form>

                <input
                  type="text"
                  placeholder="Your Name"
                  className="form-control mb-3"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="form-control mb-3"
                />

                <textarea
                  rows="5"
                  placeholder="Message"
                  className="form-control mb-3"
                ></textarea>

                <button className="btn btn-info">
                  Send Message
                </button>

              </form>

            </div> */}

          </div>

        </div>
      </section>

      {/* Footer */}

      <footer className="footer">

        <div className="container">

          <p div className="text-ftr">
            © 2026 Pooja Rani. Crafted with Passion.
          </p>

          <button
            className="top-btn"
            onClick={scrollTop}
          >
            <FaArrowUp />
          </button>

        </div>

      </footer>
    </>
  );
};

export default Footer;