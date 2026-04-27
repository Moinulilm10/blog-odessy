"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../../context/AuthContext";
import { Edit, Trash2, ExternalLink, AlertTriangle } from "lucide-react";
import styles from "./manage.module.css";

export default function ManageItemsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      fetchItems();
    }
  }, [user, authLoading, router]);

  const fetchItems = async () => {
    try {
      // In a real app, you might only fetch items belonging to the current user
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

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this item? This action cannot be undone.")) {
      return;
    }

    setDeleting(id);
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/items/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        setItems(items.filter(item => item._id !== id));
      } else {
        alert("Failed to delete item.");
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    } finally {
      setDeleting(null);
    }
  };

  if (authLoading || !user) return <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>Loading...</div>;

  return (
    <div className={styles.manageContainer}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Manage Items</h1>
          <p className={styles.subtitle}>View, edit, and delete your published content.</p>
        </div>
        <Link href="/items/add" className="btn">
          Add New Item
        </Link>
      </div>

      <div className={`glass-card ${styles.tableContainer}`}>
        {loading ? (
          <div className={styles.loading}>Loading items...</div>
        ) : items.length === 0 ? (
          <div className={styles.emptyState}>
            <AlertTriangle size={48} className={styles.emptyIcon} />
            <h3>No Items Found</h3>
            <p>You haven't published any items yet.</p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Item Details</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Price</th>
                  <th className={styles.actionsHeader}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className={styles.itemInfo}>
                        {item.imageUrl && (
                          <img src={item.imageUrl} alt={item.title} className={styles.itemThumb} />
                        )}
                        <div className={styles.itemMeta}>
                          <strong>{item.title}</strong>
                          <span className={styles.itemDesc}>{item.description.substring(0, 50)}...</span>
                        </div>
                      </div>
                    </td>
                    <td><span className={styles.category}>{item.category}</span></td>
                    <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                    <td>{item.price ? `$${item.price}` : 'Free'}</td>
                    <td>
                      <div className={styles.actions}>
                        <Link href={`/items/${item._id}`} className={styles.actionBtn} title="View">
                          <ExternalLink size={18} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(item._id)} 
                          className={`${styles.actionBtn} ${styles.deleteBtn}`}
                          title="Delete"
                          disabled={deleting === item._id}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
