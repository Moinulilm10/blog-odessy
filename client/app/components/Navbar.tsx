"use client";

import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import { auth } from "../../lib/firebase";
import { signOut } from "firebase/auth";
import { LogOut, User, PlusCircle, Settings, Menu } from "lucide-react";
import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { user, loading } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    setDropdownOpen(false);
  };

  return (
    <header className={`glass ${styles.header}`}>
      <div className="container">
        <nav className={styles.nav}>
          <Link href="/" className={styles.logo}>
            <span className="text-gradient">ZenBlog</span>
          </Link>

          {/* Desktop Menu */}
          <div className={styles.desktopMenu}>
            <Link href="/" className={styles.link}>Home</Link>
            <Link href="/items" className={styles.link}>Items</Link>
            <Link href="/about" className={styles.link}>About</Link>
            <Link href="/contact" className={styles.link}>Contact</Link>
            
            {!loading && (
              <div className={styles.authSection}>
                {user ? (
                  <div className={styles.userMenu}>
                    <button 
                      className={styles.avatarBtn}
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                      <img 
                        src={user.photoURL || `https://ui-avatars.com/api/?name=${user.email || 'User'}&background=random`} 
                        alt="Avatar" 
                        className={styles.avatar}
                      />
                    </button>
                    
                    {dropdownOpen && (
                      <div className={`glass ${styles.dropdown}`}>
                        <div className={styles.dropdownHeader}>
                          <p className={styles.userEmail}>{user.email}</p>
                        </div>
                        <div className={styles.dropdownLinks}>
                          <Link href="/profile" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                            <User size={16} /> Profile
                          </Link>
                          <Link href="/items/add" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                            <PlusCircle size={16} /> Add Item
                          </Link>
                          <Link href="/items/manage" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                            <Settings size={16} /> Manage Items
                          </Link>
                          <button onClick={handleLogout} className={styles.dropdownItem}>
                            <LogOut size={16} /> Logout
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link href="/login" className="btn">
                    Login / Register
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button className={styles.mobileMenuBtn} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={24} />
          </button>
        </nav>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`glass ${styles.mobileMenu}`}>
          <Link href="/" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link href="/items" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Items</Link>
          <Link href="/about" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link href="/contact" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          {!loading && !user && (
            <Link href="/login" className="btn" onClick={() => setMobileMenuOpen(false)}>Login</Link>
          )}
          {!loading && user && (
            <>
              <Link href="/items/add" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Add Item</Link>
              <Link href="/items/manage" className={styles.mobileLink} onClick={() => setMobileMenuOpen(false)}>Manage Items</Link>
              <button onClick={handleLogout} className={styles.mobileLink}>Logout</button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
