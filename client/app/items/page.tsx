"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Filter, ArrowRight } from "lucide-react";
import styles from "./items.module.css";

export default function ItemsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/items`);
        if (res.ok) {
          const data = await res.json();
          setItems(data);
        }
      } catch (error) {
        console.error("Failed to fetch items:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const categories = ["All", ...Array.from(new Set(items.map(item => item.category)))];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={styles.itemsContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Discover <span className="text-gradient">Content</span></h1>
        <p className={styles.subtitle}>Explore the latest blogs, articles, and ideas from our community.</p>
      </div>

      <div className={`glass ${styles.filterBar}`}>
        <div className={styles.searchBox}>
          <Search size={20} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search articles..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className={styles.filterBox}>
          <Filter size={20} className={styles.filterIcon} />
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading items...</p>
        </div>
      ) : (
        <>
          {filteredItems.length === 0 ? (
            <div className={`glass-card ${styles.emptyState}`}>
              <h2>No items found</h2>
              <p>Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredItems.map(item => (
                <div key={item._id} className={`glass-card ${styles.card}`}>
                  {item.imageUrl && (
                    <div className={styles.imageWrapper}>
                      <img src={item.imageUrl} alt={item.title} className={styles.image} />
                      <span className={styles.categoryBadge}>{item.category}</span>
                    </div>
                  )}
                  <div className={styles.content}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardDesc}>{item.description}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.date}>{new Date(item.createdAt).toLocaleDateString()}</span>
                      <Link href={`/items/${item._id}`} className={`btn ${styles.viewBtn}`}>
                        View Details <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
