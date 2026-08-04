import React from "react";
import "./Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCheckCircle, FaGlobe  } from "react-icons/fa";

import project1 from "../../assets/images/wixi-mart.png";
/*import project2 from "../../assets/images/project2.jpg";
import project3 from "../../assets/images/project3.jpg";*/

const projects = [
  {
    title: "Portfolio Website",
    image: project1,
    demo: "https://wiximart.com/",
  },
  /*{
    title: "E-Commerce UI",
    image: project2,
    description:
      "Modern shopping interface with reusable React components.",
    tech: ["React", "JavaScript", "Bootstrap"],
    github: "https://github.com/yourusername/project2",
    demo: "https://your-demo-link.com",
  },
  {
    title: "Admin Dashboard",
    image: project3,
    description:
      "Responsive dashboard with charts, cards and analytics.",
    tech: ["React", "Bootstrap", "CSS"],
    github: "https://github.com/yourusername/project3",
    demo: "https://your-demo-link.com",
  },*/
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section py-5">
      <div className="container-fluid">

        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mt-4 mb-5">Projects <span>.</span></h2>

          <p className="section-subtitle">
           Real-world projects built with modern technologies, focused on performance, <br></br>scalability, and exceptional user experience.
          </p>
        </motion.div>

        <div className="row">

          {projects.map((project, index) => (

            <motion.div
              className="col-lg-12 col-md-6 mb-4"
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .6, delay: index * .2 }}
              viewport={{ once: true }}
            >

              <div className="project-card">

                <img
                  src={project.image}
                  alt={project.title}
                  className="img-fluid project-image"
                />
                <div className="row">
                <div className="col-lg-8 col-md-6 mb-4">
<p className="prodn mb-4">Production · End-to-End Development</p>
<h2>Wiximart</h2>
<p>WixiMart is a multi-category ecommerce marketplace where customers can explore and purchase products across a wide variety of segments, similar to large online retail platforms. </p>
<p>I have independently Designed  a fully responsive e-commerce website similar to large online retail platforms featuring dynamic product listings, REST API integration, use wishing list, shopping cart functionality, and a seamless user experience using technologies Html, css, material UI, JavaScript, jquery, PHP, MySql.
  designed and from scratch & photoshop — including the customer-facing site and a fully functional admin dashboard so the business owner can manage packages without developer assistance.
  </p> 


  <div className="project-content">
<div className="card card-new">
<div className="ctm-entire"> <FaCheckCircle/> Entire project completed with team — from design to deployment.</div>
 </div>
 </div> 
  </div>

  <div className="col-lg-4 col-md-6 mb-4">
<div className="project-buttons custm-btn">
<a className="btn btn-outline-info">DELIVERY TIME<br></br><span>60 Days</span></a>
<a className="btn btn-outline-info mt-4">SCOPE<br></br><span>Full Stack</span></a>
<a className="btn btn-outline-info">ADMIN PANEL<br></br><span>Included</span></a>
<a className="btn btn-outline-info">STATUS<br></br><span>Live Production</span></a>

<a href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-info landing-page"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
</div>

  
  </div>
  </div>

  <div className="row">
    <div className="col-lg-6 col-md-6 mb-4">
<div className="card listing-detail"><p>Measurable Result</p>
<ul>
<li>Designed UI/UX and built responsive pages for products listing, products detail, products add to card.</li>
<li>Improved page load performance through image optimization, lazy loading, and code splitting.</li>
<li>Developed responsive interface compatible with desktop, tablet, and mobile devices.</li>
<li>Integrated REST APIs for products, authentication, cart, and order management, ensuring real-time data updates.</li>
<li>Improved accessibility by implementing semantic HTML5, keyboard navigation, and ARIA attributes.</li>
<li>Enhanced UI consistency with reusable design components, improving maintainability.</li>
</ul>
</div>
  </div>

  <div className="col-lg-6 col-md-6 mb-4">
<div className="card listing-detail mt-lt"><p>Backend Features</p>

       
<ul>

    <li>User Registration & Login Authentication</li>
    <li>Role-based Access (Admin & Customer)</li>
    <li>Product Management (Add, Edit, Delete Products)</li>
    <li>Category & Subcategory Management</li>
    <li>Product Search & Filtering</li>
    <li>Shopping Cart Management</li>
    <li>Wishlist Management</li>
    <li>Checkout & Order Processing</li>
    <li>Order History & Order Tracking</li>
    <li>Inventory / Stock Management</li>
    <li>Customer Profile Management</li>
    <li>Address Management</li>
    <li>Coupon & Discount System</li>
   <li> Payment Gateway Integration</li>
    <li>Invoice Generation</li>
    <li>Contact & Feedback Form</li>
    <li>Email Notifications (Order Confirmation, Password Reset)</li>
   <li> Product Reviews & Ratings</li>
   <li> REST API / AJAX Endpoints for Dynamic Data</li>
   <li> MySQL Database for Products, Users, Orders, and Transactions</li>
</ul>
</div>
  </div>

  <div className="col-lg-6 col-md-6 mb-4">
<div className="card listing-detail "><p>My Contribution</p>
<ul>
<li>Developed a fully responsive e-commerce website inspired by large online retail platforms using HTML5, CSS3, Bootstrap, JavaScript, Jquery, and PHP.</li>
<li>Built responsive user interfaces for the Home, Product Listing, Product Details, Cart, Checkout, Login, and User Dashboard pages.</li>
<li>Integrated frontend with PHP/MySQL REST APIs to display products, categories, user accounts, shopping cart, and order information.</li>
<li>Implemented product search, filtering, sorting, pagination, and dynamic product rendering.</li>
<li>Developed reusable React components to improve code maintainability and reduce development time.</li>
<li>Optimized website performance using lazy loading, image optimization, and efficient component rendering.</li>
<li>Ensured cross-browser compatibility across Chrome, Edge, Firefox, and Safari.</li>
<li>Implemented form validation, error handling, and smooth user interactions for an improved user experience.</li>
<li>Collaborated with UI/UX designers to deliver pixel-perfect, responsive, and accessible interfaces.</li>
</ul>
</div>

<div className="card listing-detail mt-4">
<p>Technologies Used</p>

<p className="technologyy">  JavaScript | Jquery | HTML5 | CSS3 | Bootstrap | PHP | MySQL | REST API | Git | Material UI</p>
</div>
  </div>

  <div className="col-lg-6 col-md-6 mb-4">
<div className="card listing-detail mt-lt"><p>Admin Dashboard</p>
<ul>
<li>Developed a fully responsive Admin Dashboard for an e-commerce platform using React.js, JavaScript, HTML5, CSS3, Bootstrap, PHP, and MySQL.</li>
<li>Built dashboard pages for Product Management, Category Management, Order Management, Customer Management, and Inventory Management.</li>
<li>Integrated frontend with PHP/MySQL REST APIs for real-time CRUD (Create, Read, Update, Delete) operations.</li>
<li>Developed responsive forms for adding, editing, and deleting products and categories.</li>
<li>Implemented product image upload previews, search, filtering, sorting, and pagination.</li>
<li>Created order management screens to view order details, update order status, and manage customer orders.</li>
<li>Built customer management interfaces to view customer profiles and account information.</li>
<li>Designed inventory management pages for stock monitoring and product availability.</li>
<li>Implemented dashboard cards, tables, charts, and statistics for business insights.</li>
<li>Added authentication and role-based UI for secure admin access.</li>
<li>Optimized performance with reusable React components and responsive layouts.</li>
<li>Ensured cross-browser compatibility and mobile responsiveness across all dashboard pages.</li>
</ul>
</div>
  </div>


  </div>

</div>

 </motion.div>
            

          ))}

        </div>




<motion.div
          className="text-center mt-5"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-4">Case Study <span>.</span></h2>

          <p className="section-subtitle">
           A deep dive into my most complete production project — from<br></br> problem to deployment.
          </p>
        </motion.div>

        <div className="row">

          {projects.map((project, index) => (

            <motion.div
              className="col-lg-12 col-md-6 mb-4"
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .6, delay: index * .2 }}
              viewport={{ once: true }}
            >


              <div className="project-card pt-4">

  <div className="row">
    <div className="col-lg-8 col-md-6 mb-4">
    <p className="prodn mb-2">Featured Production Build</p>
<h2>Wiximart</h2>
</div>
<div className="col-lg-4 col-md-6 mb-4">
<p className="card text-right"><a href="https://wiximart.com/" target="_blank"
                      rel="noreferrer"><FaGlobe /> Visit live website</a> </p>
</div>
    <div className="col-lg-6 col-md-6 mb-4">
      
<div className="card listing-detail"><p>Project Overview</p>
<p className="text-para">Developed a fully responsive e-commerce website inspired by leading online retail platforms. The application provides a seamless shopping experience across desktop, tablet, and mobile devices, enabling users to browse products, search, filter, manage their cart, and complete the checkout process efficiently.</p>
</div>
  </div>

  <div className="col-lg-6 col-md-6 mb-4">
    
<div className="card listing-detail mt-lt"><p>Project Objective</p>      
<ul>
<li>Build a modern, responsive, and user-friendly e-commerce platform.</li>
<li>Deliver fast page performance and smooth user interactions.</li>
<li>Integrate the frontend with a PHP/MySQL backend for real-time data.</li>
<li>Create reusable and maintainable UI components.</li>
</ul>
</div>
  </div>

  <div className="col-lg-6 col-md-6 mb-4">
<div className="card listing-detail mt-lt"><p>My Role</p>
<p className="text-para">As the Frontend Developer, I was responsible for designing and developing the user interface, implementing responsive layouts, integrating backend APIs, and optimizing the overall user experience.</p>
</div>

<div className="card listing-detail mt-lt mt-4"><p>Admin Dashboard</p>
<ul>
<li>Product Management</li>
<li>Category Management</li>
<li>Order Management</li>
<li>Customer Management</li>
<li>Inventory Management</li>
<li>Dashboard Analytics</li>
<li>Search, Filtering, and Pagination</li>
<li>Role-based Authentication UI</li>
</ul>
</div>
  </div>

  <div className="col-lg-6 col-md-6 mb-4">
<div className="card listing-detail mt-lt"><p>Key Responsibilities</p>
<ul>
<li>Developed responsive pages for Home, Product Listing, Product Details, Cart, Checkout, Wishlist, Login, Registration, and User Dashboard.</li>
<li>Built reusable UI components using React.js.</li>
<li>Integrated REST APIs to fetch products, categories, user accounts, and order information.</li>
<li>Implemented product search, filtering, sorting, and pagination.</li>
<li>Created dynamic shopping cart and checkout interfaces.</li>
<li>Added client-side form validation and error handling.</li>
<li>Optimized images, components, and page loading performance.</li>
<li>Ensured cross-browser compatibility and mobile responsiveness.</li>
<li>Collaborated with backend developers and UI/UX designers to deliver a consistent user experience.</li>
</ul>
</div>
  </div>


  </div>

</div>

 </motion.div>
            

          ))}

        </div>



      </div>
    </section>
  );
};

export default Projects;