import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag, User } from "lucide-react";
import styles from "./details.module.css";

async function getItem(id: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/items/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    return null;
  }
}

export default async function ItemDetails({ params }: { params: { id: string } }) {
  const item = await getItem(params.id);

  if (!item) {
    notFound();
  }

  return (
    <div className={styles.detailsContainer}>
      <Link href="/items" className={styles.backLink}>
        <ArrowLeft size={16} /> Back to Items
      </Link>

      <article className={`glass-card ${styles.article}`}>
        {item.imageUrl && (
          <div className={styles.heroImageWrapper}>
            <img src={item.imageUrl} alt={item.title} className={styles.heroImage} />
          </div>
        )}
        
        <div className={styles.content}>
          <div className={styles.meta}>
            <span className={styles.metaItem}><Tag size={16} /> {item.category}</span>
            <span className={styles.metaItem}><Calendar size={16} /> {new Date(item.createdAt).toLocaleDateString()}</span>
            <span className={styles.metaItem}><User size={16} /> {item.userId === 'admin_user' ? 'ZenBlog Team' : item.userId}</span>
          </div>

          <h1 className={styles.title}>{item.title}</h1>
          
          <div className={styles.body}>
            <p className={styles.description}>{item.description}</p>
            {item.price !== undefined && item.price !== null && (
              <div className={styles.priceTag}>
                <strong>Price:</strong> ${item.price}
              </div>
            )}
            
            <div className={styles.mockContent}>
              <h3>Introduction</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              
              <h3>Key Takeaways</h3>
              <ul>
                <li>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</li>
                <li>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.</li>
                <li>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.</li>
              </ul>
              
              <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
