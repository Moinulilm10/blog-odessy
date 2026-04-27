"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";
import { auth } from "../../../lib/firebase";
import { PlusCircle, Image as ImageIcon, Tag, DollarSign, FileText } from "lucide-react";
import styles from "./add.module.css";

export default function AddItemPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    imageUrl: "",
    category: "Technology"
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) return <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>Loading...</div>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setSubmitting(true);

    try {
      // In a real app, you'd get the token:
      // const token = await auth.currentUser?.getIdToken();
      // headers: { 'Authorization': `Bearer ${token}` }
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer fake-token-for-now`
        },
        body: JSON.stringify({
          ...formData,
          price: formData.price ? Number(formData.price) : undefined
        })
      });

      if (!res.ok) throw new Error("Failed to add item");
      
      setSuccess(true);
      setFormData({ title: "", description: "", price: "", imageUrl: "", category: "Technology" });
      setTimeout(() => router.push("/items"), 2000);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.addContainer}>
      <div className={`glass-card ${styles.formCard}`}>
        <div className={styles.header}>
          <PlusCircle size={32} className={styles.headerIcon} />
          <h1>Add New Item</h1>
          <p>Publish a new blog post or product to the platform.</p>
        </div>

        {error && <div className={styles.error}>{error}</div>}
        {success && <div className={styles.success}>Item added successfully! Redirecting...</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="title">Title <span className={styles.required}>*</span></label>
            <input 
              type="text" 
              id="title" 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Master Next.js 14"
            />
          </div>

          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <label htmlFor="category">Category <span className={styles.required}>*</span></label>
              <div className={styles.inputWithIcon}>
                <Tag size={18} className={styles.icon} />
                <select id="category" name="category" value={formData.category} onChange={handleChange} required>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Health">Health</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="price">Price (Optional)</label>
              <div className={styles.inputWithIcon}>
                <DollarSign size={18} className={styles.icon} />
                <input 
                  type="number" 
                  id="price" 
                  name="price" 
                  value={formData.price} 
                  onChange={handleChange} 
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="imageUrl">Cover Image URL</label>
            <div className={styles.inputWithIcon}>
              <ImageIcon size={18} className={styles.icon} />
              <input 
                type="url" 
                id="imageUrl" 
                name="imageUrl" 
                value={formData.imageUrl} 
                onChange={handleChange} 
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="description">Content Description <span className={styles.required}>*</span></label>
            <textarea 
              id="description" 
              name="description" 
              value={formData.description} 
              onChange={handleChange} 
              required 
              rows={6}
              placeholder="Write your content here..."
            />
          </div>

          <div className={styles.actions}>
            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? "Publishing..." : "Publish Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
