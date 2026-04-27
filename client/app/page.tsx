import Link from "next/link";
import { ArrowRight, Zap, Shield, Users, Star } from "lucide-react";
import styles from "./page.module.css";

async function getRecentItems() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/items`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const items = await res.json();
    return items.slice(0, 3);
  } catch (error) {
    console.error("Failed to fetch items:", error);
    return [];
  }
}

export default async function Home() {
  const recentItems = await getRecentItems();

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            The Next Generation of <span className="text-gradient">Blogging</span>
          </h1>
          <p className={styles.subtitle}>
            Create, manage, and share your ideas with a platform designed for the modern web. Fast, secure, and beautiful.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/items" className={`btn ${styles.primaryBtn}`}>
              Explore Blogs <ArrowRight size={18} />
            </Link>
            <Link href="/about" className={`glass ${styles.secondaryBtn}`}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Banner */}
      <section className={`glass ${styles.statsBanner}`}>
        <div className={styles.statItem}>
          <h2 className="text-gradient">10k+</h2>
          <p>Active Users</p>
        </div>
        <div className={styles.statItem}>
          <h2 className="text-gradient">50k+</h2>
          <p>Published Blogs</p>
        </div>
        <div className={styles.statItem}>
          <h2 className="text-gradient">99.9%</h2>
          <p>Uptime Server</p>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <h2 className={styles.sectionTitle}>Why Choose ZenBlog?</h2>
        <div className={styles.featureGrid}>
          <div className="glass-card">
            <Zap className={styles.featureIcon} size={32} />
            <h3>Lightning Fast</h3>
            <p>Built on Next.js App Router for optimal performance and SEO.</p>
          </div>
          <div className="glass-card">
            <Shield className={styles.featureIcon} size={32} />
            <h3>Secure by Default</h3>
            <p>Enterprise-grade security powered by Firebase Authentication.</p>
          </div>
          <div className="glass-card">
            <Users className={styles.featureIcon} size={32} />
            <h3>Community Driven</h3>
            <p>Join thousands of writers sharing their knowledge globally.</p>
          </div>
        </div>
      </section>

      {/* Recent Items */}
      <section className={styles.recentItems}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Latest Articles</h2>
          <Link href="/items" className={styles.viewAll}>View All <ArrowRight size={16} /></Link>
        </div>
        
        <div className={styles.itemsGrid}>
          {recentItems.length > 0 ? (
            recentItems.map((item: any) => (
              <div key={item._id} className={`glass-card ${styles.itemCard}`}>
                {item.imageUrl && (
                  <div className={styles.itemImageWrapper}>
                    <img src={item.imageUrl} alt={item.title} className={styles.itemImage} />
                    <span className={styles.categoryBadge}>{item.category}</span>
                  </div>
                )}
                <div className={styles.itemContent}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link href={`/items/${item._id}`} className={styles.readMore}>
                    Read Article <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>No articles found. Please start the backend server.</p>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <h2 className={styles.sectionTitle}>What Our Users Say</h2>
        <div className={styles.testimonialGrid}>
          {[1, 2].map((i) => (
            <div key={i} className={`glass ${styles.testimonialCard}`}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, idx) => <Star key={idx} size={16} fill="#a855f7" color="#a855f7" />)}
              </div>
              <p className={styles.quote}>"This platform completely changed how I write and share my content. The interface is stunning and it's incredibly fast."</p>
              <div className={styles.author}>
                <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt={`User ${i}`} />
                <div>
                  <strong>Writer {i}</strong>
                  <span>Content Creator</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
