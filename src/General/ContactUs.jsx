import React from 'react';
import "./ContactUs.css";
import Header from '../commons/Header.jsx';
import Navbar from '../commons/Navbar.jsx';
import Footer from '../commons/Footer.jsx'

const ContactUs = () => {
  return (
    <div>
      <Header />
      <Navbar />

      <div className="ContactPage">
        <h1>Contact Us</h1>

        <form className="contactForm">

          <div className="formGroup">
            <label>Name</label>
            <input type="text" placeholder="Enter your name" />
          </div>

          <div className="genderGroup">
          <label>Gender:</label>
        
          <input type="radio" name="gender" value="Male" /> Male
           <input type="radio" name="gender" value="Female" /> Female
           </div>
           <br></br>

          <div className="formGroup">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>
          <br></br>

          <div className="formGroup">
            <label>Phone</label>
            <input type="tel" placeholder="Enter your phone number" />
          </div>
          <br></br>

          <div className="textarea">
            <label>Suggestions: </label><br></br>
            <textarea placeholder='Your Valuable Comments:'></textarea>

          </div>

          <button type="submit" className="submitBtn">
            Submit
          </button>

        </form>
      </div>
      <Footer/>
    </div>
  );
};

export default ContactUs;