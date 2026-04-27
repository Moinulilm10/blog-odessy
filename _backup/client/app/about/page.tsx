import { Target, Heart, Coffee } from "lucide-react";
import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>About <span className="text-gradient">ZenBlog</span></h1>
        <p className={styles.subtitle}>Our mission is to empower creators with the best tools to share their ideas with the world.</p>
      </div>

      <div className={styles.missionSection}>
        <div className={`glass-card ${styles.missionCard}`}>
          <Target className={styles.icon} size={40} />
          <h2>Our Mission</h2>
          <p>We believe that everyone has a unique story to tell. ZenBlog was created to provide a distraction-free, aesthetically pleasing environment where writers can focus on what matters most: their content. We handle the complex technology so you can focus on creativity.</p>
        </div>
      </div>

      <div className={styles.teamSection}>
        <h2 className={styles.sectionTitle}>Meet the Team</h2>
        <div className={styles.teamGrid}>
          {[
            { name: "Alex Rivera", role: "Founder & Lead Engineer", icon: Coffee },
            { name: "Sarah Chen", role: "Head of Design", icon: Heart },
            { name: "Marcus Johnson", role: "Community Manager", icon: Target }
          ].map((member, idx) => (
            <div key={idx} className={`glass-card ${styles.teamCard}`}>
              <div className={styles.avatarWrapper}>
                <img src={`https://ui-avatars.com/api/?name=${member.name.replace(' ', '+')}&background=random&size=150`} alt={member.name} className={styles.avatar} />
              </div>
              <h3>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              <member.icon size={20} className={styles.memberIcon} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
