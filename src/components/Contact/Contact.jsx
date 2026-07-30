import React from "react";
import "./Contact.css";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="contact-section py-5">
      <div className="container">

        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Contact Me</h2>

          <p className="section-subtitle">
            Have a project in mind? Let's work together.
          </p>
        </motion.div>

        <div className="row g-4 align-items-center">

          {/* Contact Information */}

          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <div className="contact-info">

              <h3>Let's Connect</h3>

              <p>
                I'm available for freelance projects, full-time opportunities,
                and collaboration. Feel free to contact me.
              </p>

              <div className="info-box">
                <FaPhoneAlt className="info-icon" />
                <div>
                  <h6>Phone</h6>
                  <span>+91 XXXXX XXXXX</span>
                </div>
              </div>

              <div className="info-box">
                <FaEnvelope className="info-icon" />
                <div>
                  <h6>Email</h6>
                  <span>your@email.com</span>
                </div>
              </div>

              <div className="info-box">
                <FaMapMarkerAlt className="info-icon" />
                <div>
                  <h6>Location</h6>
                  <span>Noida, India</span>
                </div>
              </div>

              <div className="social-links">

                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  <FaGithub />
                </a>

                <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                  <FaLinkedin />
                </a>

              </div>

            </div>

          </motion.div>

          {/* Contact Form */}

          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <form className="contact-form">

              <div className="row">

                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>

              </div>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Subject"
              />

              <textarea
                rows="6"
                className="form-control mb-4"
                placeholder="Write your message..."
              ></textarea>

              <button className="btn btn-info send-btn">
                <FaPaperPlane /> Send Message
              </button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;