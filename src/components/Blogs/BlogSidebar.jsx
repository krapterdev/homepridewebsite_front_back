'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function BlogSidebar({
  blogs = [],
  searchQuery = '',
  onSearchChange = null,
}) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      router.push('/');
    }, 2500);
    return () => clearTimeout(timer);
  }, [submitted, router]);

  const recentBlogs = blogs.slice(0, 5);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          data: { name, phone, email, message, source: 'Blog Sidebar' },
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setStatus({ ok: true, text: 'Thank you! Your enquiry has been sent. Redirecting to home page...' });
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      } else {
        setStatus({ ok: false, text: 'Failed to send. Please try again.' });
      }
    } catch {
      setStatus({ ok: false, text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside className="hp-blog-sidebar">
      {typeof onSearchChange === 'function' && (
        <div className="hp-blog-search-box">
          <input
            type="search"
            placeholder="SEARCH..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search blogs"
          />
          <button type="button" className="hp-blog-search-btn" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      )}

      <div>
        <h2 className="hp-blog-sidebar-heading">Recent Post</h2>
        <ul className="hp-blog-recent-list">
          {recentBlogs.map((b) => {
            const leaf = String(b.categorySlug || 'blog').split('/').filter(Boolean).pop() || 'blog';
            return (
              <li key={b.id || b.slug}>
                <Link href={`/${leaf}/${b.slug}`}>
                  {b.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h2 className="hp-blog-sidebar-heading">Contact Us</h2>
        <form className="hp-blog-contact-form" onSubmit={handleContactSubmit}>
          <input
            type="text"
            required
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            required
            placeholder="Enter Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            type="email"
            required
            placeholder="Enter Email Id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            rows={3}
            placeholder="Enter Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button
            type="submit"
            disabled={submitting || submitted}
            className="hp-blog-contact-submit"
            style={{
              opacity: submitting || submitted ? 0.65 : 1,
              cursor: submitting || submitted ? 'not-allowed' : 'pointer',
            }}
          >
            {submitting ? 'Sending...' : submitted ? 'Sent!' : 'Send Message'}
          </button>
          {status && (
            <p
              className="hp-blog-contact-msg"
              style={{ color: status.ok ? '#16a34a' : '#dc2626' }}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </aside>
  );
}
