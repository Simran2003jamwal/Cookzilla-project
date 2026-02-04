import { useState } from "react"; 
import "./Contact.css"; 

function Contact() { 
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    message: "" 
  }); 

  function handleChange(e) { 
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    }); 
  } 

  async function handleSubmit(e) { 
    e.preventDefault(); 

    try {
      await fetch("http://https://cookzilla-project.onrender.com/api/contact", { 
        method: "POST", 
        headers: { 
          "Content-Type": "application/json" 
        }, 
        body: JSON.stringify(formData) 
      }); 

      alert("Form submitted successfully!"); 
      setFormData({ name: "", email: "", message: "" }); 
    } catch (err) {
      alert("Error submitting form. Try again.");
    }
  } 

  return ( 
    <div className="contact-page"> 
      <div className="contact-header">
        <h1>Get in Touch with <span>CookZilla</span></h1>
        <p>Have a question or suggestion? Reach out to us!</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Contact Info</h2>
          <p><strong>Email:</strong> support@cookzilla.com</p>
          <p><strong>Phone:</strong> +1 234 567 890</p>
          <p><strong>Address:</strong> 123 Food Street, Culinary City</p>
          <p>We love hearing from our users! Drop a message below.</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}> 
          <input 
            name="name" 
            placeholder="Name" 
            value={formData.name}
            onChange={handleChange} 
            required
          /> 

          <input 
            name="email" 
            placeholder="Email" 
            value={formData.email}
            onChange={handleChange} 
            type="email"
            required
          /> 

          <textarea 
            name="message" 
            placeholder="Message" 
            value={formData.message}
            onChange={handleChange} 
            required
          /> 

          <button type="submit">Send</button> 
        </form>
      </div>
    </div> 
  ); 
} 

export default Contact;
