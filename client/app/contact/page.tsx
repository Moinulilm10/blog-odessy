import { Mail, Phone, MapPin, Send } from "lucide-react";
import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <div className={styles.contactContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Get in <span className="text-gradient">Touch</span></h1>
        <p className={styles.subtitle}>Have questions or suggestions? We'd love to hear from you.</p>
      </div>

      <div className={styles.contentGrid}>
        <div className={`glass-card ${styles.infoSection}`}>
          <h2>Contact Information</h2>
          <p>Fill out the form and our team will get back to you within 24 hours.</p>
          
          <div className={styles.infoItems}>
            <div className={styles.infoItem}>
              <Mail className={styles.icon} size={24} />
              <div>
                <h3>Email</h3>
                <p>support@zenblog.com</p>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <Phone className={styles.icon} size={24} />
              <div>
                <h3>Phone</h3>
                <p>+1 (555) 000-0000</p>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <MapPin className={styles.icon} size={24} />
              <div>
                <h3>Office</h3>
                <p>123 Innovation Way, San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        <div className={`glass-card ${styles.formSection}`}>
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="John Doe" required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="john@example.com" required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" placeholder="How can we help?" required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={5} placeholder="Tell us more about your inquiry..." required></textarea>
            </div>
            
            <button type="submit" className="btn">
              <Send size={18} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
