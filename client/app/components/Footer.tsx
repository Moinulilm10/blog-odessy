import Link from "next/link";
import { Twitter, Github, Linkedin } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <span className="text-gradient">ZenBlog</span>
          </Link>
          <p className={styles.description}>
            A modern, premium blog management system built for creators who value aesthetics and performance.
          </p>
        </div>
        
        <div className={styles.links}>
          <h3 className={styles.heading}>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/items">Discover Items</Link></li>
            <li><Link href="/about">About Us</Link></li>
          </ul>
        </div>

        <div className={styles.links}>
          <h3 className={styles.heading}>Legal</h3>
          <ul>
            <li><Link href="#">Privacy Policy</Link></li>
            <li><Link href="#">Terms of Service</Link></li>
            <li><Link href="#">Cookie Policy</Link></li>
          </ul>
        </div>

        <div className={styles.socials}>
          <h3 className={styles.heading}>Connect</h3>
          <div className={styles.socialIcons}>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
            <a href="#" aria-label="GitHub"><Github size={20} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
      
      <div className={styles.bottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} ZenBlog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
