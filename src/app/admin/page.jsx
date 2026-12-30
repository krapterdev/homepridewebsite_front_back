'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import HtmlEditor from '@/components/common/HtmlEditor';
import { TOOL_PRODUCT_SLOTS, resolveMediaSrc } from '@/lib/toolProductSlots';
import { getProductCategoryUrlSlug, getProductUrl } from '@/lib/productUrl';
import { getSiteUrl } from '@/lib/siteUrl';
import './admin.css';

const ADMIN_TABS = [
  { key: 'products', label: 'Products' },
  { key: 'categories', label: 'Product Categories (7)' },
  { key: 'blogs', label: 'Blogs' },
  { key: 'blogCategories', label: 'Blog Categories' },
  { key: 'projects', label: 'Projects' },
  { key: 'heroBanners', label: 'Hero Banners' },
  { key: 'colorShades', label: 'Color Shades (PDF)' },
  { key: 'solutions', label: 'Solutions' },
  { key: 'clients', label: 'Clients' },
  { key: 'pageSeo', label: 'Page SEO' },
  { key: 'toolProducts', label: 'Calculator Products' },
  { key: 'siteSettings', label: 'Robots & Sitemap' },
  { key: 'seoRequests', label: 'SEO Approvals' },
  { key: 'users', label: 'SEO Users' },
  { key: 'submissions', label: 'Form Inquiries' },
];

const SEO_TABS = [
  { key: 'blogs', label: 'Blogs (Direct Publish)' },
  { key: 'blogCategories', label: 'Blog Categories' },
  { key: 'pageSeo', label: 'Page SEO' },
  { key: 'products', label: 'Product SEO & Alt' },
  { key: 'projects', label: 'Project Alt' },
  { key: 'siteSettings', label: 'Robots & Sitemap' },
];

const CATEGORIES = [
  ['tile-adhesive', 'Tile & Stone Adhesives'],
  ['waterproofing', 'Water Proofing'],
  ['grouts', 'Grouts'],
  ['wall-care', 'Wall Care'],
  ['tile-and-tap-cleaner', 'Cleaner'],
  ['stone-care', 'Marble & Stone Care'],
  ['tiling-tools', 'Tools'],
];

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getDefaultForm(tab) {
  switch (tab) {
    case 'products':
      return {
        name: '',
        slug: '',
        categorySlug: 'tile-adhesive',
        skuNo: '',
        shortDescription: '',
        description: '',
        images: [],
        menuImage: '',
        menuTitle: '',
        imageAlts: [],
        featuresText: '',
        tagsText: '',
        weight: '20 kg',
        dimensions: '12 × 25 × 36',
        popularity: 50,
        showInMenu: true,
        tdsUrl: '',
        seoTitle: '',
        seoDescription: '',
        seoKeywords: '',
        seoCanonical: '',
        seoRobots: 'INDEX, FOLLOW, MAX-IMAGE-PREVIEW:LARGE, MAX-SNIPPET:-1, MAX-VIDEO-PREVIEW:-1',
        ogImage: '',
      };
    case 'blogs':
      return {
        title: '',
        slug: '',
        category: 'Tile Adhesive',
        categorySlug: 'tile-adhesive',
        categories: [{ name: 'Tile Adhesive', slug: 'tile-adhesive' }],
        date: new Date().toISOString().slice(0, 10),
        author: 'Home Pride Team',
        image: '',
        alt: '',
        tagsText: '',
        excerpt: '',
        content: '',
        seoTitle: '',
        seoDescription: '',
        seoKeywords: '',
      };
    case 'blogCategories':
      return {
        name: '',
        slug: '',
        description: '',
        sortOrder: 1,
      };
    case 'categories':
      return {
        name: '',
        slug: '',
        description: '',
        image: '',
        alt: '',
        sortOrder: 1,
        isActive: true,
        seoTitle: '',
        seoDescription: '',
        seoKeywords: '',
      };
    case 'projects':
      return {
        name: '',
        slug: '',
        image: '',
        alt: '',
      };
    case 'heroBanners':
      return {
        alt: 'Home Pride Banner',
        desktop: '',
        tablet: '',
        mobile: '',
        durationMs: 5000,
        sortOrder: 1,
        isActive: true,
      };
    case 'colorShades':
      return { label: '', pdfUrl: '', sortOrder: 1, isActive: true };
    case 'solutions':
      return { title: '', image: '', alt: '', description: '', href: '/tile-adhesive', sortOrder: 1 };
    case 'clients':
      return { name: '', image: '', alt: '', sortOrder: 1 };
    case 'pageSeo':
      return {
        pagePath: '/',
        pageName: '',
        title: '',
        description: '',
        keywords: '',
        canonical: '',
        ogTitle: '',
        ogDescription: '',
        ogImage: '',
        twitterTitle: '',
        twitterDescription: '',
        twitterImage: '',
        schemaJson: '',
        robots: 'index, follow',
      };
    case 'users':
      return { name: '', email: '', password: '', role: 'seo' };
    default:
      return {};
  }
}

function itemToForm(tab, item) {
  if (!item) return getDefaultForm(tab);
  if (tab === 'products') {
    return {
      ...item,
      categorySlug: getProductCategoryUrlSlug(item.categorySlug),
      featuresText: Array.isArray(item.features) ? item.features.join(', ') : '',
      tagsText: Array.isArray(item.tags) ? item.tags.join(', ') : '',
      weight: item.additionalInfo?.weight || '20 kg',
      dimensions: item.additionalInfo?.dimensions || '',
      images: Array.isArray(item.images) ? item.images : [],
      menuImage: item.menuImage || '',
      menuTitle: item.menuTitle || '',
      imageAlts: Array.isArray(item.imageAlts) ? item.imageAlts : [],
      seoTitle: item.seo?.title || '',
      seoDescription: item.seo?.description || '',
      seoKeywords: item.seo?.keywords || '',
      seoCanonical: item.seo?.canonical || '',
      seoRobots: item.seo?.robots || 'INDEX, FOLLOW, MAX-IMAGE-PREVIEW:LARGE, MAX-SNIPPET:-1, MAX-VIDEO-PREVIEW:-1',
      ogImage: item.seo?.ogImage || '',
    };
  }
  if (tab === 'blogs' || tab === 'categories') {
    return {
      ...item,
      tagsText: Array.isArray(item.tags) ? item.tags.join(', ') : '',
      seoTitle: item.seo?.title || '',
      seoDescription: item.seo?.description || '',
      seoKeywords: item.seo?.keywords || '',
    };
  }
  if (tab === 'siteSettings') {
    if (item.key === 'robots_txt') {
      return { ...item, content: item.value?.content || '' };
    }
    if (item.key === 'sitemap_config') {
      return {
        ...item,
        autoIncludeProducts: item.value?.autoIncludeProducts !== false,
        autoIncludeBlogs: item.value?.autoIncludeBlogs !== false,
        autoIncludeProjects: item.value?.autoIncludeProjects !== false,
        autoIncludeCategories: item.value?.autoIncludeCategories !== false,
        extraUrlsText: Array.isArray(item.value?.extraUrls) ? item.value.extraUrls.join('\n') : '',
      };
    }
  }
  return { ...item };
}

function formToPayload(tab, form) {
  if (tab === 'products') {
    return {
      name: form.name,
      slug: form.slug || slugify(form.name),
      categorySlug: form.categorySlug,
      skuNo: form.skuNo,
      shortDescription: form.shortDescription,
      description: form.description,
      images: form.images || [],
      menuImage: form.menuImage || '',
      menuTitle: form.menuTitle || '',
      imageAlts: form.imageAlts || [],
      features: String(form.featuresText || '').split(',').map((s) => s.trim()).filter(Boolean),
      tags: String(form.tagsText || '').split(',').map((s) => s.trim()).filter(Boolean),
      tdsUrl: form.tdsUrl || '',
      additionalInfo: { weight: form.weight || '20 kg', dimensions: form.dimensions || '' },
      popularity: Number(form.popularity) || 1,
      showInMenu: Boolean(form.showInMenu),
      seo: {
        title: form.seoTitle || '',
        description: form.seoDescription || '',
        keywords: form.seoKeywords || '',
        canonical: form.seoCanonical || '',
        robots: form.seoRobots || 'INDEX, FOLLOW, MAX-IMAGE-PREVIEW:LARGE, MAX-SNIPPET:-1, MAX-VIDEO-PREVIEW:-1',
        ogImage: form.ogImage || '',
      },
    };
  }
  if (tab === 'blogs') {
    const selectedCats =
      Array.isArray(form.categories) && form.categories.length > 0
        ? form.categories
        : [{ name: form.category || 'Tile Adhesive', slug: form.categorySlug || slugify(form.category) || 'tile-adhesive' }];
    const primary = selectedCats.find((c) => c.slug === form.categorySlug) || selectedCats[0];
    return {
      title: form.title,
      slug: form.slug || slugify(form.title),
      category: primary.name,
      categorySlug: primary.slug,
      categories: selectedCats,
      tags: String(form.tagsText || '').split(',').map((s) => s.trim()).filter(Boolean),
      date: form.date,
      author: form.author,
      image: form.image,
      alt: form.alt,
      excerpt: form.excerpt,
      content: form.content,
      seo: {
        title: form.seoTitle || '',
        description: form.seoDescription || '',
        keywords: form.seoKeywords || '',
      },
    };
  }
  if (tab === 'blogCategories') {
    return {
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description || '',
      sortOrder: Number(form.sortOrder) || 0,
    };
  }
  if (tab === 'categories') {
    return {
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description || '',
      image: form.image || '',
      alt: form.alt || '',
      sortOrder: Number(form.sortOrder) || 0,
      isActive: form.isActive !== false,
      seo: {
        title: form.seoTitle || '',
        description: form.seoDescription || '',
        keywords: form.seoKeywords || '',
      },
    };
  }
  if (tab === 'projects') {
    return {
      name: form.name,
      slug: form.slug || slugify(form.name),
      image: form.image || '',
      alt: form.alt || '',
    };
  }
  if (tab === 'siteSettings') {
    if (form.key === 'robots_txt') {
      return { key: 'robots_txt', value: { content: form.content || '' } };
    }
    if (form.key === 'sitemap_config') {
      return {
        key: 'sitemap_config',
        value: {
          autoIncludeProducts: Boolean(form.autoIncludeProducts),
          autoIncludeBlogs: Boolean(form.autoIncludeBlogs),
          autoIncludeProjects: Boolean(form.autoIncludeProjects),
          autoIncludeCategories: Boolean(form.autoIncludeCategories),
          extraUrls: String(form.extraUrlsText || '').split('\n').map((s) => s.trim()).filter(Boolean),
        },
      };
    }
  }
  return form;
}

export default function AdminPage() {
  const [session, setSession] = useState({ checked: false, user: null });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('products');
  const [formFilter, setFormFilter] = useState('all');
  const [submissionPeriod, setSubmissionPeriod] = useState('all');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});
  const [uploading, setUploading] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [toolProductsForm, setToolProductsForm] = useState({});
  const [allProductsList, setAllProductsList] = useState([]);
  const [savingToolProducts, setSavingToolProducts] = useState(false);
  const [dbCategories, setDbCategories] = useState([]);
  const [dbBlogCategories, setDbBlogCategories] = useState([]);

  const role = session.user?.role || null;
  const isAdmin = role === 'admin';
  const isSeo = role === 'seo';

  const tabs = useMemo(() => (isAdmin ? ADMIN_TABS : SEO_TABS), [isAdmin]);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/session');
      const data = await res.json();
      setSession({ checked: true, user: data.authenticated ? data.user : null });
      if (data.authenticated && data.user?.role === 'seo') {
        setActiveTab('blogs');
      }
    } catch {
      setSession({ checked: true, user: null });
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const fetchFreshCollection = useCallback(async (collection) => {
    const res = await fetch(`/api/data/${collection}?fresh=1&_t=${Date.now()}`, {
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
    });
    const dbErr = res.headers.get('X-DB-Error');
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    if (!res.ok) {
      throw new Error(data.error || `Failed to load ${collection} (${res.status})`);
    }
    if (dbErr) {
      throw new Error(`Database error: ${dbErr}`);
    }
    return Array.isArray(data.items) ? data.items : [];
  }, []);

  const loadCollection = useCallback(async (collection) => {
    setItems([]);
    setLoading(true);
    try {
      if (collection === 'toolProducts') {
        const [prods, settingsList] = await Promise.all([
          fetchFreshCollection('products'),
          fetchFreshCollection('siteSettings'),
        ]);
        const savedRow = settingsList.find((x) => x.key === 'tool_products');
        const savedVal = savedRow?.value && typeof savedRow.value === 'object' ? savedRow.value : {};
        setAllProductsList(prods);
        setToolProductsForm(savedVal);
        setItems(TOOL_PRODUCT_SLOTS);
        return;
      }
      const loaded = await fetchFreshCollection(collection);
      if (collection === 'products') {
        loaded.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        fetchFreshCollection('categories')
          .then((d) => setDbCategories(d))
          .catch(() => {});
      }
      if (collection === 'blogs') {
        loaded.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        fetchFreshCollection('blogCategories')
          .then((d) => setDbBlogCategories(d))
          .catch(() => {});
      }
      setItems(loaded);
    } catch (err) {
      setItems([]);
      setNotice({ type: 'warn', text: err?.message || `Failed to load ${collection}.` });
    } finally {
      setLoading(false);
    }
  }, [fetchFreshCollection]);

  useEffect(() => {
    if (session.user) {
      loadCollection(activeTab);
    }
  }, [session.user, activeTab, loadCollection]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok && data.user) {
      setSession({ checked: true, user: data.user });
      setActiveTab(data.user.role === 'seo' ? 'blogs' : 'products');
      setPassword('');
    } else {
      setLoginError(data.error || 'Invalid email or password');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setSession({ checked: true, user: null });
  };

  const uploadSingleFile = async (file, folder = 'uploads') => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      return data.url;
    } finally {
      setUploading(false);
    }
  };

  const openCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    const base = getDefaultForm(activeTab);
    if (activeTab === 'products') {
      const maxSort = items.reduce((max, p) => {
        const val = Number(p.popularity);
        return Number.isFinite(val) && val > max ? val : max;
      }, 0);
      base.popularity = maxSort + 1;
    }
    setForm(base);
    setSaveError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setIsCreating(false);
    setEditingId(item.id);
    setForm(itemToForm(activeTab, item));
    setSaveError('');
    setModalOpen(true);
  };

  const openDuplicate = (item) => {
    setIsCreating(true);
    setEditingId(null);
    const cloned = itemToForm(activeTab, item);
    delete cloned.id;
    const baseSlug = String(item.slug || slugify(item.name) || 'product').replace(/-\d+$/, '');
    const existingSlugs = new Set(items.map((p) => p.slug));
    let n = 1;
    let candidate = `${baseSlug}-${n}`;
    while (existingSlugs.has(candidate)) {
      n += 1;
      candidate = `${baseSlug}-${n}`;
    }
    const maxSort = items.reduce((max, p) => {
      const val = Number(p.popularity);
      return Number.isFinite(val) && val > max ? val : max;
    }, 0);
    setForm({
      ...cloned,
      slug: candidate,
      _slugEdited: true,
      popularity: maxSort + 1,
      seoCanonical: '',
    });
    setSaveError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveError('');
    const payload = formToPayload(activeTab, form);

    const url = isCreating
      ? `/api/data/${activeTab}`
      : `/api/data/${activeTab}/${encodeURIComponent(editingId)}`;
    const method = isCreating ? 'POST' : 'PUT';

    try {
      const res = await fetch(url, {
        method,
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
        body: JSON.stringify(payload),
      });
      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        setSaveError(data.error || `Failed to save (${res.status})`);
        return;
      }

      if (data.pendingApproval) {
        setNotice({ type: 'ok', text: 'Updated successfully! Changes have been recorded.' });
      } else {
        setNotice({ type: 'ok', text: 'Saved to MySQL database successfully.' });
        if (data.item) {
          setItems((prev) =>
            isCreating
              ? [data.item, ...prev.filter((x) => String(x.id) !== String(data.item.id))]
              : prev.map((x) => (String(x.id) === String(data.item.id) ? data.item : x))
          );
        }
      }

      setModalOpen(false);
      await loadCollection(activeTab);
    } catch (err) {
      setSaveError(err?.message || 'Network error while saving.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await fetch(`/api/data/${activeTab}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }
      if (!res.ok) {
        setNotice({ type: 'warn', text: data.error || `Delete failed (${res.status}).` });
        return;
      }
      setItems((prev) => prev.filter((item) => String(item.id) !== String(id)));
      setNotice({ type: 'ok', text: 'Item deleted from database.' });
      await loadCollection(activeTab);
    } catch (err) {
      setNotice({ type: 'warn', text: err?.message || 'Network error while deleting.' });
    }
  };

  const handleReviewSeo = async (id, action) => {
    const res = await fetch(`/api/seo-requests/${encodeURIComponent(id)}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    });
    if (res.ok) {
      setNotice({ type: 'ok', text: `SEO change request ${action === 'approve' ? 'approved and published' : 'rejected'}.` });
      await loadCollection('seoRequests');
    }
  };

  if (!session.checked) {
    return <div className="hp-admin-wrap" style={{ padding: 40 }}>Loading...</div>;
  }

  if (!session.user) {
    return (
      <div className="hp-admin-login">
        <form className="hp-admin-login-card" onSubmit={handleLogin}>
          <h1>Home Pride Portal</h1>
          <p>Sign in with your Admin or SEO account.</p>
          <div className="hp-admin-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="krapter.dev@gmail.com"
            />
          </div>
          <div className="hp-admin-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          {loginError && <p style={{ color: '#e31e24', fontWeight: 600 }}>{loginError}</p>}
          <button type="submit" className="hp-admin-btn hp-admin-btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Sign In
          </button>
        </form>
      </div>
    );
  }

  const canAdd =
    activeTab !== 'submissions' &&
    activeTab !== 'seoRequests' &&
    activeTab !== 'siteSettings' &&
    activeTab !== 'toolProducts' &&
    activeTab !== 'categories' &&
    (isAdmin || activeTab === 'blogs' || activeTab === 'blogCategories' || activeTab === 'pageSeo');

  return (
    <div className="hp-admin-wrap">
      <header className="hp-admin-header">
        <h1>
          Home Pride CMS
          <span className={`hp-admin-badge ${isSeo ? 'hp-admin-badge-seo' : ''}`}>
            {isAdmin ? 'Admin' : 'SEO Team'}
          </span>
        </h1>
        <div className="hp-admin-header-actions">
          <span style={{ fontSize: 13, color: '#d1d5db' }}>{session.user.email}</span>
          <Link href="/" className="hp-admin-btn hp-admin-btn-dark">
            View Site ↗
          </Link>
          <button type="button" className="hp-admin-btn hp-admin-btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <nav className="hp-admin-tabs" aria-label="Dashboard sections">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`hp-admin-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => {
              setItems([]);
              setActiveTab(tab.key);
              setNotice(null);
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="hp-admin-main">
        {notice && (
          <div className={`hp-admin-notice ${notice.type === 'warn' ? 'hp-admin-notice-warn' : 'hp-admin-notice-ok'}`}>
            {notice.text}
          </div>
        )}

        <div className="hp-admin-toolbar">
          <h2 style={{ margin: 0 }}>
            {tabs.find((t) => t.key === activeTab)?.label} ({items.length})
          </h2>
          {activeTab === 'submissions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[
                  ['all', 'All Forms'],
                  ['contact', 'Contact'],
                  ['dealer', 'Become Dealer'],
                  ['partner', 'Become Partner'],
                  ['job', 'Job Openings'],
                  ['newsletter', 'Newsletter'],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`hp-admin-btn ${formFilter === key ? 'hp-admin-btn-primary' : 'hp-admin-btn-secondary'}`}
                    onClick={() => setFormFilter(key)}
                  >
                    {label} ({key === 'all' ? items.length : items.filter((i) => i.type === key).length})
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                {[
                  ['all', 'All Time'],
                  ['daily', 'Daily (Today)'],
                  ['weekly', 'Weekly (7 Days)'],
                  ['monthly', 'Monthly (30 Days)'],
                ].map(([pKey, pLabel]) => (
                  <button
                    key={pKey}
                    type="button"
                    className={`hp-admin-btn ${submissionPeriod === pKey ? 'hp-admin-btn-dark' : 'hp-admin-btn-secondary'}`}
                    onClick={() => setSubmissionPeriod(pKey)}
                  >
                    {pLabel}
                  </button>
                ))}
                <button
                  type="button"
                  className="hp-admin-btn hp-admin-btn-success"
                  onClick={async () => {
                    const XLSX = await import('xlsx');
                    const now = new Date();
                    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
                    const msDay = 86400000;
                    const filtered = items.filter((item) => {
                      if (formFilter !== 'all' && item.type !== formFilter) return false;
                      if (submissionPeriod === 'all') return true;
                      const t = new Date(item.createdAt || item.created_at || 0).getTime();
                      if (submissionPeriod === 'daily') return t >= startOfToday;
                      if (submissionPeriod === 'weekly') return t >= now.getTime() - 7 * msDay;
                      if (submissionPeriod === 'monthly') return t >= now.getTime() - 30 * msDay;
                      return true;
                    });

                    const sheetLabels = {
                      contact: 'Contact',
                      dealer: 'Become Dealer',
                      partner: 'Become Partner',
                      job: 'Job Openings',
                      newsletter: 'Newsletter',
                    };

                    const grouped = new Map();
                    for (const r of filtered) {
                      const t = r.type || 'other';
                      if (!grouped.has(t)) grouped.set(t, []);
                      grouped.get(t).push(r);
                    }

                    const wb = XLSX.utils.book_new();
                    if (grouped.size === 0) {
                      const emptyWs = XLSX.utils.json_to_sheet([
                        { Message: 'No form submissions found for the selected filter and period.' },
                      ]);
                      XLSX.utils.book_append_sheet(wb, emptyWs, sheetLabels[formFilter] || 'Submissions');
                    } else {
                      const orderedTypes = [
                        ...Object.keys(sheetLabels).filter((k) => grouped.has(k)),
                        ...[...grouped.keys()].filter((k) => !(k in sheetLabels)),
                      ];
                      for (const typeKey of orderedTypes) {
                        const typeRows = grouped.get(typeKey) || [];
                        const fieldKeys = Array.from(
                          new Set(typeRows.flatMap((r) => Object.keys(r.data || {})))
                        );
                        const sheetRows = typeRows.map((r) => {
                          const rowObj = {
                            ID: r.id,
                            'Form Type': sheetLabels[typeKey] || typeKey,
                            'Submitted At': r.createdAt
                              ? new Date(r.createdAt).toLocaleString('en-IN')
                              : '',
                          };
                          for (const fk of fieldKeys) {
                            rowObj[fk] = r.data?.[fk] ?? '';
                          }
                          return rowObj;
                        });
                        const ws = XLSX.utils.json_to_sheet(sheetRows);
                        const colCount = 3 + fieldKeys.length;
                        ws['!cols'] = Array.from({ length: colCount }, (_, idx) => ({
                          wch: idx === 0 ? 18 : idx === 2 ? 22 : 24,
                        }));
                        const sheetName = (sheetLabels[typeKey] || typeKey).slice(0, 31);
                        XLSX.utils.book_append_sheet(wb, ws, sheetName);
                      }
                    }

                    const dateStr = new Date().toISOString().slice(0, 10);
                    XLSX.writeFile(wb, `homepride-${formFilter}-${submissionPeriod}-${dateStr}.xlsx`);
                  }}
                >
                  ⬇ Download Excel (.xlsx) ({submissionPeriod})
                </button>
              </div>
            </div>
          )}
          {canAdd && (
            <button type="button" className="hp-admin-btn hp-admin-btn-primary" onClick={openCreate}>
              + Add New
            </button>
          )}
        </div>

        {loading ? (
          <p>Loading from PostgreSQL...</p>
        ) : activeTab === 'toolProducts' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <p style={{ margin: 0, color: '#4b5563' }}>
                Select a database product for each calculator slot (or customize Name, Image &amp; URL directly).
              </p>
              <button
                type="button"
                className="hp-admin-btn hp-admin-btn-primary"
                disabled={savingToolProducts}
                onClick={async () => {
                  setSavingToolProducts(true);
                  setNotice(null);
                  try {
                    const res = await fetch('/api/data/siteSettings/tool_products', {
                      method: 'PUT',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ key: 'tool_products', value: toolProductsForm }),
                    });
                    if (res.ok) {
                      setNotice({ type: 'ok', text: 'Calculator products saved to database!' });
                    } else {
                      const d = await res.json();
                      setNotice({ type: 'warn', text: d.error || 'Failed to save calculator products.' });
                    }
                  } finally {
                    setSavingToolProducts(false);
                  }
                }}
              >
                {savingToolProducts ? 'Saving...' : 'Save Calculator Products'}
              </button>
            </div>

            {Array.from(new Set(TOOL_PRODUCT_SLOTS.map((s) => s.group))).map((groupName) => (
              <section key={groupName} className="hp-admin-section-box" style={{ background: '#fff' }}>
                <h3 style={{ marginTop: 0 }}>{groupName}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
                  {TOOL_PRODUCT_SLOTS.filter((s) => s.group === groupName).map((slot) => {
                    const cur = toolProductsForm[slot.key] || {};
                    const previewImg = resolveMediaSrc(cur.image) || slot.defaultImage;
                    return (
                      <div key={slot.key} style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 14, background: '#f9fafb' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                          <img
                            src={previewImg}
                            alt={slot.label}
                            style={{ width: 52, height: 52, objectFit: 'contain', background: '#fff', borderRadius: 8, padding: 4, border: '1px solid #e5e7eb' }}
                           loading="lazy" decoding="async"/>
                          <div>
                            <strong style={{ display: 'block', fontSize: 14 }}>{slot.label}</strong>
                            <span style={{ fontSize: 11, color: '#6b7280' }}>Slot key: {slot.key}</span>
                          </div>
                        </div>

                        <div className="hp-admin-field" style={{ marginBottom: 8 }}>
                          <label>Link DB Product</label>
                          <select
                            value={cur.productId || ''}
                            onChange={(e) => {
                              const pid = e.target.value;
                              const prod = allProductsList.find((p) => p.id === pid);
                              setToolProductsForm((prev) => ({
                                ...prev,
                                [slot.key]: prod
                                  ? {
                                      ...prev[slot.key],
                                      productId: prod.id,
                                      name: prod.name,
                                      image: Array.isArray(prod.images) && prod.images[0] ? prod.images[0] : slot.defaultImage,
                                      url: getProductUrl(prod),
                                    }
                                  : {
                                      ...prev[slot.key],
                                      productId: '',
                                    },
                              }));
                            }}
                          >
                            <option value="">-- Default / Custom --</option>
                            {allProductsList.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} ({getProductUrl(p)})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="hp-admin-field" style={{ marginBottom: 8 }}>
                          <label>Display Name</label>
                          <input
                            value={cur.name ?? slot.defaultName}
                            onChange={(e) =>
                              setToolProductsForm((prev) => ({
                                ...prev,
                                [slot.key]: { ...prev[slot.key], name: e.target.value },
                              }))
                            }
                          />
                        </div>

                        <div className="hp-admin-field" style={{ marginBottom: 8 }}>
                          <label>Image URL</label>
                          <input
                            value={cur.image ?? slot.defaultImage}
                            onChange={(e) =>
                              setToolProductsForm((prev) => ({
                                ...prev,
                                [slot.key]: { ...prev[slot.key], image: e.target.value },
                              }))
                            }
                          />
                        </div>

                        <div className="hp-admin-field" style={{ marginBottom: 0 }}>
                          <label>Product Page URL</label>
                          <input
                            value={cur.url ?? slot.defaultUrl}
                            onChange={(e) =>
                              setToolProductsForm((prev) => ({
                                ...prev,
                                [slot.key]: { ...prev[slot.key], url: e.target.value },
                              }))
                            }
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : items.length === 0 ? (
          <p style={{ color: '#6b7280' }}>No records found.</p>
        ) : (
          <div className="hp-admin-grid">
            {(activeTab === 'submissions'
              ? items.filter((i) => {
                  if (formFilter !== 'all' && i.type !== formFilter) return false;
                  if (submissionPeriod === 'all') return true;
                  const now = new Date();
                  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
                  const msDay = 86400000;
                  const t = new Date(i.createdAt || i.created_at || 0).getTime();
                  if (submissionPeriod === 'daily') return t >= startOfToday;
                  if (submissionPeriod === 'weekly') return t >= now.getTime() - 7 * msDay;
                  if (submissionPeriod === 'monthly') return t >= now.getTime() - 30 * msDay;
                  return true;
                })
              : items
            ).map((item) => {
              const img = Array.isArray(item.images) ? item.images[0] : item.image || item.desktop || '';
              const title = item.name || item.title || item.pageName || item.label || item.targetLabel || item.alt || item.type || item.email;

              return (
                <article className="hp-admin-card" key={item.id}>
                  {img && <img className="hp-admin-card-img" src={img} alt={title}  loading="lazy" decoding="async"/>}
                  <div className="hp-admin-card-body">
                    <h3 className="hp-admin-card-title">{title}</h3>

                    {activeTab === 'seoRequests' ? (
                      <>
                        <div className="hp-admin-card-meta">
                          <strong>Type:</strong> {item.targetType} | <strong>Status:</strong>{' '}
                          <span style={{ color: item.status === 'pending' ? '#d97706' : item.status === 'approved' ? '#16a34a' : '#dc2626', fontWeight: 700 }}>
                            {String(item.status || 'pending').toUpperCase()}
                          </span>
                        </div>
                        <div className="hp-admin-card-meta">By: {item.submittedBy}</div>
                        <pre className="hp-admin-card-meta" style={{ whiteSpace: 'pre-wrap', margin: 0, background: '#f9fafb', padding: 8, borderRadius: 6 }}>
                          {JSON.stringify(item.proposedData, null, 2)}
                        </pre>
                        {isAdmin && item.status === 'pending' && (
                          <div className="hp-admin-card-actions">
                            <button type="button" className="hp-admin-btn hp-admin-btn-success" onClick={() => handleReviewSeo(item.id, 'approve')}>
                              Approve &amp; Publish
                            </button>
                            <button type="button" className="hp-admin-btn hp-admin-btn-danger" onClick={() => handleReviewSeo(item.id, 'reject')}>
                              Reject
                            </button>
                          </div>
                        )}
                      </>
                    ) : activeTab === 'submissions' ? (
                      <>
                        <div className="hp-admin-card-meta">{new Date(item.createdAt).toLocaleString()}</div>
                        <pre className="hp-admin-card-meta" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
                          {JSON.stringify(item.data, null, 2)}
                        </pre>
                        <div className="hp-admin-card-actions">
                          <button type="button" className="hp-admin-btn hp-admin-btn-danger" onClick={() => handleDelete(item.id)}>
                            Delete
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        {activeTab === 'products' && (
                          <div className="hp-admin-card-meta" style={{ fontWeight: 600, color: '#374151', marginBottom: 4 }}>
                            Menu Title: {item.menuTitle || item.name}
                          </div>
                        )}
                        <div className="hp-admin-card-meta">
                          {item.slug ? `Slug: ${item.slug}` : item.pagePath || item.pdfUrl || item.email || item.description || ''}
                        </div>
                        <div className="hp-admin-card-actions">
                          {activeTab !== 'users' && (
                            <button type="button" className="hp-admin-btn hp-admin-btn-secondary" onClick={() => openEdit(item)}>
                              {isSeo && (activeTab === 'products' || activeTab === 'projects') ? 'Edit SEO / Alt' : 'Edit'}
                            </button>
                          )}
                          {isAdmin && activeTab === 'products' && (
                            <button type="button" className="hp-admin-btn hp-admin-btn-dark" onClick={() => openDuplicate(item)}>
                              Duplicate
                            </button>
                          )}
                          {(isAdmin || activeTab === 'blogs' || activeTab === 'blogCategories') && item.role !== 'admin' && activeTab !== 'siteSettings' && activeTab !== 'categories' && (
                            <button type="button" className="hp-admin-btn hp-admin-btn-danger" onClick={() => handleDelete(item.id)}>
                              Delete
                            </button>
                          )}
                          {activeTab === 'products' && (
                            <span
                              style={{
                                marginLeft: 'auto',
                                fontSize: 12,
                                fontWeight: 700,
                                color: '#1f2937',
                                background: '#f3f4f6',
                                border: '1px solid #d1d5db',
                                padding: '4px 10px',
                                borderRadius: 999,
                                alignSelf: 'center',
                              }}
                            >
                              Sort: #{item.popularity ?? 0}
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {canAdd && (
          <div className="hp-admin-sticky-add">
            <button type="button" className="hp-admin-btn hp-admin-btn-primary" onClick={openCreate}>
              + Add New
            </button>
          </div>
        )}
      </main>

      {modalOpen && (
        <div className="hp-admin-modal-backdrop" role="dialog" aria-modal="true">
          <form className="hp-admin-modal" onSubmit={handleSave}>
            <h2 style={{ marginTop: 0 }}>
              {isCreating ? `Add ${activeTab}` : `Edit ${activeTab}`}
            </h2>

            {/* PRODUCTS FORM */}
            {activeTab === 'products' && (
              <>
                {isAdmin && (
                  <>
                    <div className="hp-admin-form-grid">
                      <div className="hp-admin-field">
                        <label>Product Name * (Detail Page Title)</label>
                        <input
                          required
                          value={form.name || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setForm((prev) => ({
                              ...prev,
                              name: val,
                              slug: isCreating && !prev._slugEdited ? slugify(val) : prev.slug,
                            }));
                          }}
                        />
                      </div>
                      <div className="hp-admin-field">
                        <label>Menu Title (Navbar / Mega Menu — optional)</label>
                        <input
                          placeholder="Leave blank to use Product Name"
                          value={form.menuTitle || ''}
                          onChange={(e) => setForm({ ...form, menuTitle: e.target.value })}
                        />
                      </div>
                      <div className="hp-admin-field">
                        <label>Slug * (Editable)</label>
                        <input
                          required
                          value={form.slug || ''}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              slug: e.target.value,
                              _slugEdited: true,
                            }))
                          }
                          onBlur={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              slug: slugify(e.target.value),
                            }))
                          }
                        />
                        <small style={{ color: '#6b7280', fontSize: 11, marginTop: 3, display: 'block' }}>
                          Exact URL: /product/{getProductCategoryUrlSlug(form.categorySlug)}/{form.slug || 'slug'}
                        </small>
                      </div>
                      <div className="hp-admin-field">
                        <label>Category</label>
                        <select value={form.categorySlug || 'tile-adhesive'} onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}>
                          {(dbCategories.length > 0 ? dbCategories.map((c) => [c.slug, c.name]) : CATEGORIES).map(([k, l]) => (
                            <option key={k} value={k}>{l}</option>
                          ))}
                        </select>
                      </div>
                      <div className="hp-admin-field">
                        <label>SKU No</label>
                        <input value={form.skuNo || ''} onChange={(e) => setForm({ ...form, skuNo: e.target.value })} />
                      </div>
                      <div className="hp-admin-field">
                        <label>Weight</label>
                        <input value={form.weight || ''} onChange={(e) => setForm({ ...form, weight: e.target.value })} />
                      </div>
                      <div className="hp-admin-field">
                        <label>Dimensions</label>
                        <input value={form.dimensions || ''} onChange={(e) => setForm({ ...form, dimensions: e.target.value })} />
                      </div>
                      <div className="hp-admin-field">
                        <label>Sort Order (1 = Top, 2 = 2nd, 3 = 3rd...)</label>
                        <input type="number" min="1" value={form.popularity ?? 50} onChange={(e) => setForm({ ...form, popularity: e.target.value })} />
                      </div>
                      <div className="hp-admin-field">
                        <label>Show in Navbar Menu?</label>
                        <select value={form.showInMenu !== false ? 'true' : 'false'} onChange={(e) => setForm({ ...form, showInMenu: e.target.value === 'true' })}>
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </select>
                      </div>
                    </div>

                    <div className="hp-admin-section-box">
                      <h3>Product Images &amp; TDS PDF Upload (S3 / Assets)</h3>
                      <div className="hp-admin-field">
                        <label>Menu Image (Navbar / Mega Menu — separate from detail page)</label>
                        <div className="hp-admin-upload-row">
                          <input
                            style={{ flex: 1 }}
                            placeholder="Menu image URL (optional; falls back to first detail image)"
                            value={form.menuImage || ''}
                            onChange={(e) => setForm({ ...form, menuImage: e.target.value })}
                          />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const url = await uploadSingleFile(file, 'products/menu');
                              setForm((prev) => ({ ...prev, menuImage: url }));
                            }}
                          />
                        </div>
                        {form.menuImage && (
                          <img
                            src={form.menuImage}
                            alt="Menu preview"
                            style={{ marginTop: 8, width: 72, height: 72, objectFit: 'contain', borderRadius: 8, border: '1px solid #e5e7eb', background: '#fff', padding: 4 }}
                           loading="lazy" decoding="async"/>
                        )}
                      </div>
                      <div className="hp-admin-field">
                        <label>Upload Product Detail Page Image(s)</label>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={async (e) => {
                            const files = Array.from(e.target.files || []);
                            if (!files.length) return;
                            const urls = [];
                            for (const f of files) {
                              urls.push(await uploadSingleFile(f, 'products/images'));
                            }
                            setForm((prev) => ({
                              ...prev,
                              images: [...(prev.images || []), ...urls],
                              imageAlts: [
                                ...(prev.imageAlts || []),
                                ...urls.map(() => prev.seoTitle || prev.name || 'Product image'),
                              ],
                            }));
                          }}
                        />
                      </div>
                      {(form.images || []).map((imgUrl, idx) => (
                        <div key={idx} className="hp-admin-form-grid" style={{ alignItems: 'center', marginBottom: 8 }}>
                          <input
                            placeholder="Image URL"
                            value={imgUrl}
                            onChange={(e) => {
                              const next = [...form.images];
                              next[idx] = e.target.value;
                              setForm({ ...form, images: next });
                            }}
                          />
                          <input
                            placeholder="Image Alt Text (SEO)"
                            value={(form.imageAlts || [])[idx] || ''}
                            onChange={(e) => {
                              const next = [...(form.imageAlts || [])];
                              next[idx] = e.target.value;
                              setForm({ ...form, imageAlts: next });
                            }}
                          />
                          <button
                            type="button"
                            className="hp-admin-btn hp-admin-btn-danger"
                            onClick={() => {
                              setForm({
                                ...form,
                                images: form.images.filter((_, i) => i !== idx),
                                imageAlts: (form.imageAlts || []).filter((_, i) => i !== idx),
                              });
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      ))}

                      <div className="hp-admin-field" style={{ marginTop: 12 }}>
                        <label>TDS PDF (Upload or Paste URL)</label>
                        <div className="hp-admin-upload-row">
                          <input
                            style={{ flex: 1 }}
                            value={form.tdsUrl || ''}
                            onChange={(e) => setForm({ ...form, tdsUrl: e.target.value })}
                            placeholder="https://... or upload PDF"
                          />
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const url = await uploadSingleFile(f, 'products/tds');
                              setForm((prev) => ({ ...prev, tdsUrl: url }));
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="hp-admin-field">
                      <label>Short Description (HTML Editor)</label>
                      <HtmlEditor value={form.shortDescription || ''} onChange={(val) => setForm((prev) => ({ ...prev, shortDescription: val }))} />
                    </div>
                    <div className="hp-admin-field">
                      <label>Full Description (HTML Editor)</label>
                      <HtmlEditor value={form.description || ''} onChange={(val) => setForm((prev) => ({ ...prev, description: val }))} />
                    </div>
                    <div className="hp-admin-form-grid">
                      <div className="hp-admin-field">
                        <label>Features (comma separated)</label>
                        <input value={form.featuresText || ''} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} />
                      </div>
                      <div className="hp-admin-field">
                        <label>Tags (comma separated)</label>
                        <input value={form.tagsText || ''} onChange={(e) => setForm({ ...form, tagsText: e.target.value })} />
                      </div>
                    </div>
                  </>
                )}

                {isSeo && (
                  <div className="hp-admin-section-box">
                    <h3>Image Alt Tags</h3>
                    {(form.images || []).map((imgUrl, idx) => (
                      <div key={idx} className="hp-admin-field">
                        <label>Alt text for image #{idx + 1} ({imgUrl})</label>
                        <input
                          value={(form.imageAlts || [])[idx] || ''}
                          onChange={(e) => {
                            const next = [...(form.imageAlts || [])];
                            next[idx] = e.target.value;
                            setForm({ ...form, imageAlts: next });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="hp-admin-section-box">
                  <h3>Product SEO Meta Tags</h3>
                  <div className="hp-admin-field">
                    <label>SEO Title (auto-syncs empty/matching Image Alt tags)</label>
                    <input
                      value={form.seoTitle || ''}
                      onChange={(e) => {
                        const newSeoTitle = e.target.value;
                        setForm((prev) => {
                          const prevAuto = prev.seoTitle || prev.name || '';
                          const imgs = prev.images || [];
                          const currentAlts = prev.imageAlts || [];
                          const nextAlts = imgs.map((_, idx) => {
                            const cur = currentAlts[idx] || '';
                            if (!cur || cur === prevAuto || cur === prev.name) {
                              return newSeoTitle;
                            }
                            return cur;
                          });
                          return { ...prev, seoTitle: newSeoTitle, imageAlts: nextAlts };
                        });
                      }}
                    />
                  </div>
                  <div className="hp-admin-field">
                    <label>SEO Meta Description</label>
                    <textarea rows={2} value={form.seoDescription || ''} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
                  </div>
                  <div className="hp-admin-form-grid">
                    <div className="hp-admin-field">
                      <label>SEO Keywords</label>
                      <input value={form.seoKeywords || ''} onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })} />
                    </div>
                    <div className="hp-admin-field">
                      <label>Canonical URL (leave blank = exact product URL)</label>
                      <input
                        placeholder={`${getSiteUrl()}/product/${getProductCategoryUrlSlug(form.categorySlug)}/${form.slug || 'product-slug'}`}
                        value={form.seoCanonical || ''}
                        onChange={(e) => setForm({ ...form, seoCanonical: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="hp-admin-field">
                    <label>Robots Tag</label>
                    <input
                      value={form.seoRobots || 'INDEX, FOLLOW, MAX-IMAGE-PREVIEW:LARGE, MAX-SNIPPET:-1, MAX-VIDEO-PREVIEW:-1'}
                      onChange={(e) => setForm({ ...form, seoRobots: e.target.value })}
                    />
                  </div>
                </div>
              </>
            )}

            {/* BLOGS FORM */}
            {activeTab === 'blogs' && (
              <>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Blog Title *</label>
                    <input required value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value, slug: isCreating ? slugify(e.target.value) : form.slug })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Slug *</label>
                    <input required value={form.slug || ''} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
                  </div>
                  <div className="hp-admin-field" style={{ gridColumn: '1 / -1' }}>
                    <label>Blog Categories * (Select 1 or Multiple)</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, padding: 10, border: '1px solid #d1d5db', borderRadius: 8, background: '#f9fafb' }}>
                      {(dbBlogCategories.length > 0
                        ? dbBlogCategories
                        : [{ id: 'default', name: form.category || 'Tile Adhesive', slug: form.categorySlug || 'tile-adhesive' }]
                      ).map((c) => {
                        const currentCats = Array.isArray(form.categories) && form.categories.length > 0
                          ? form.categories
                          : form.categorySlug
                            ? [{ name: form.category || c.name, slug: form.categorySlug }]
                            : [];
                        const checked = currentCats.some((x) => x.slug === c.slug);
                        return (
                          <label
                            key={c.id || c.slug}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                              padding: '5px 10px',
                              borderRadius: 6,
                              background: checked ? '#fee2e2' : '#fff',
                              border: checked ? '1px solid #e31e24' : '1px solid #e5e7eb',
                              cursor: 'pointer',
                              fontSize: 13,
                              fontWeight: 600,
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => {
                                const next = e.target.checked
                                  ? [...currentCats, { name: c.name, slug: c.slug }]
                                  : currentCats.filter((x) => x.slug !== c.slug);
                                const primary = next[0] || { name: c.name, slug: c.slug };
                                setForm({
                                  ...form,
                                  categories: next,
                                  category: primary.name,
                                  categorySlug: primary.slug,
                                });
                              }}
                            />
                            {c.name}
                          </label>
                        );
                      })}
                    </div>
                    <small style={{ color: '#6b7280', fontSize: 11, marginTop: 4, display: 'block' }}>
                      Primary Blog URL: /{form.categorySlug || slugify(form.category) || 'blog'}/{form.slug || 'slug'}
                    </small>
                  </div>
                  <div className="hp-admin-field">
                    <label>Publish Date</label>
                    <input type="date" value={form.date || ''} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                  </div>
                </div>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Blog Image (Upload or URL)</label>
                    <input value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadSingleFile(f, 'blogs');
                        setForm((prev) => ({ ...prev, image: url }));
                      }}
                    />
                  </div>
                  <div className="hp-admin-field">
                    <label>Image Alt Text</label>
                    <input value={form.alt || ''} onChange={(e) => setForm({ ...form, alt: e.target.value })} />
                  </div>
                </div>
                <div className="hp-admin-field">
                  <label>Blog Tags (comma separated — connects with Product Tags)</label>
                  <input
                    placeholder="e.g. Tile Adhesive, Waterproofing, Epoxy Grout"
                    value={form.tagsText || ''}
                    onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                  />
                </div>
                <div className="hp-admin-field">
                  <label>Excerpt</label>
                  <textarea rows={2} value={form.excerpt || ''} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
                </div>
                <div className="hp-admin-field">
                  <label>Full Content (HTML Editor)</label>
                  <HtmlEditor value={form.content || ''} onChange={(val) => setForm((prev) => ({ ...prev, content: val }))} />
                </div>
                <div className="hp-admin-section-box">
                  <h3>Blog SEO</h3>
                  <div className="hp-admin-field">
                    <label>SEO Title</label>
                    <input value={form.seoTitle || ''} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>SEO Description</label>
                    <textarea rows={2} value={form.seoDescription || ''} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>SEO Keywords</label>
                    <input value={form.seoKeywords || ''} onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })} />
                  </div>
                </div>
              </>
            )}

            {/* CATEGORIES FORM */}
            {activeTab === 'categories' && (
              <>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Category Name *</label>
                    <input required value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value, slug: isCreating ? slugify(e.target.value) : form.slug })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Category Slug *</label>
                    <input required value={form.slug || ''} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Sort Order</label>
                    <input type="number" value={form.sortOrder ?? 1} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Active?</label>
                    <select value={form.isActive !== false ? 'true' : 'false'} onChange={(e) => setForm({ ...form, isActive: e.target.value === 'true' })}>
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>
                </div>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Category Image (Upload or URL)</label>
                    <input value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadSingleFile(f, 'categories');
                        setForm((prev) => ({ ...prev, image: url }));
                      }}
                    />
                  </div>
                  <div className="hp-admin-field">
                    <label>Image Alt Text</label>
                    <input value={form.alt || ''} onChange={(e) => setForm({ ...form, alt: e.target.value })} />
                  </div>
                </div>
                <div className="hp-admin-field">
                  <label>Blog Tags (comma separated — connects with Product Tags)</label>
                  <input
                    placeholder="e.g. Tile Adhesive, Waterproofing, Epoxy Grout"
                    value={form.tagsText || ''}
                    onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                  />
                </div>
                <div className="hp-admin-field">
                  <label>Description (HTML Editor)</label>
                  <HtmlEditor value={form.description || ''} onChange={(val) => setForm((prev) => ({ ...prev, description: val }))} />
                </div>
                <div className="hp-admin-section-box">
                  <h3>Category SEO</h3>
                  <div className="hp-admin-field">
                    <label>SEO Title</label>
                    <input value={form.seoTitle || ''} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>SEO Description</label>
                    <textarea rows={2} value={form.seoDescription || ''} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>SEO Keywords</label>
                    <input value={form.seoKeywords || ''} onChange={(e) => setForm({ ...form, seoKeywords: e.target.value })} />
                  </div>
                </div>
              </>
            )}

            {/* BLOG CATEGORIES FORM */}
            {activeTab === 'blogCategories' && (
              <>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Blog Category Name *</label>
                    <input
                      required
                      value={form.name || ''}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          name: e.target.value,
                          slug: isCreating ? slugify(e.target.value) : form.slug,
                        })
                      }
                    />
                  </div>
                  <div className="hp-admin-field">
                    <label>Blog Category Slug *</label>
                    <input
                      required
                      value={form.slug || ''}
                      onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    />
                  </div>
                  <div className="hp-admin-field">
                    <label>Sort Order</label>
                    <input
                      type="number"
                      value={form.sortOrder ?? 1}
                      onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
                    />
                  </div>
                </div>
                <div className="hp-admin-field">
                  <label>Description</label>
                  <textarea
                    rows={2}
                    value={form.description || ''}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>
              </>
            )}

            {/* PROJECTS FORM (Simplified: Name, Slug, Image, Alt only) */}
            {activeTab === 'projects' && (
              <>
                {isAdmin && (
                  <>
                    <div className="hp-admin-form-grid">
                      <div className="hp-admin-field">
                        <label>Project Name *</label>
                        <input required value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value, slug: isCreating ? slugify(e.target.value) : form.slug })} />
                      </div>
                      <div className="hp-admin-field">
                        <label>Slug *</label>
                        <input required value={form.slug || ''} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
                      </div>
                    </div>
                    <div className="hp-admin-field">
                      <label>Project Image (Upload or URL)</label>
                      <input value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await uploadSingleFile(f, 'projects');
                          setForm((prev) => ({ ...prev, image: url }));
                        }}
                      />
                    </div>
                  </>
                )}
                <div className="hp-admin-field">
                  <label>Image Alt Text</label>
                  <input value={form.alt || ''} onChange={(e) => setForm({ ...form, alt: e.target.value })} />
                </div>
              </>
            )}

            {/* ROBOTS.TXT & SITEMAP CONFIG FORM */}
            {activeTab === 'siteSettings' && (
              <>
                {form.key === 'robots_txt' && (
                  <div className="hp-admin-field">
                    <label>robots.txt Content (served at /robots.txt)</label>
                    <textarea
                      rows={10}
                      style={{ fontFamily: 'monospace' }}
                      value={form.content || ''}
                      onChange={(e) => setForm({ ...form, content: e.target.value })}
                    />
                  </div>
                )}
                {form.key === 'sitemap_config' && (
                  <div className="hp-admin-section-box">
                    <h3>Automatic Sitemap Settings (served at /sitemap_index.xml)</h3>
                    <div className="hp-admin-form-grid">
                      <label><input type="checkbox" checked={form.autoIncludeProducts !== false} onChange={(e) => setForm({ ...form, autoIncludeProducts: e.target.checked })} /> Auto-include Products</label>
                      <label><input type="checkbox" checked={form.autoIncludeCategories !== false} onChange={(e) => setForm({ ...form, autoIncludeCategories: e.target.checked })} /> Auto-include Categories</label>
                      <label><input type="checkbox" checked={form.autoIncludeBlogs !== false} onChange={(e) => setForm({ ...form, autoIncludeBlogs: e.target.checked })} /> Auto-include Blogs</label>
                      <label><input type="checkbox" checked={form.autoIncludeProjects !== false} onChange={(e) => setForm({ ...form, autoIncludeProjects: e.target.checked })} /> Auto-include Projects</label>
                    </div>
                    <div className="hp-admin-field" style={{ marginTop: 14 }}>
                      <label>Extra Custom URLs (one per line)</label>
                      <textarea
                        rows={5}
                        placeholder="/custom-landing-page"
                        value={form.extraUrlsText || ''}
                        onChange={(e) => setForm({ ...form, extraUrlsText: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            {/* HERO BANNERS FORM */}
            {activeTab === 'heroBanners' && (
              <>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Banner Alt Text *</label>
                    <input required value={form.alt || ''} onChange={(e) => setForm({ ...form, alt: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Sort Order</label>
                    <input type="number" value={form.sortOrder ?? 1} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Duration (ms)</label>
                    <input type="number" value={form.durationMs ?? 5000} onChange={(e) => setForm({ ...form, durationMs: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Active?</label>
                    <select value={form.isActive !== false ? 'true' : 'false'} onChange={(e) => setForm({ ...form, isActive: e.target.value === 'true' })}>
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>
                </div>
                {['desktop', 'tablet', 'mobile'].map((size) => (
                  <div className="hp-admin-field" key={size}>
                    <label>{size.toUpperCase()} Banner Image</label>
                    <div className="hp-admin-upload-row">
                      <input style={{ flex: 1 }} value={form[size] || ''} onChange={(e) => setForm({ ...form, [size]: e.target.value })} />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const url = await uploadSingleFile(f, `banners/${size}`);
                          setForm((prev) => ({ ...prev, [size]: url }));
                        }}
                      />
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* COLOR SHADES PDF FORM */}
            {activeTab === 'colorShades' && (
              <>
                <div className="hp-admin-field">
                  <label>Shade Card Label *</label>
                  <input required value={form.label || ''} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="e.g. Grout Color Shades" />
                </div>
                <div className="hp-admin-field">
                  <label>PDF File (Upload or URL) *</label>
                  <div className="hp-admin-upload-row">
                    <input required style={{ flex: 1 }} value={form.pdfUrl || ''} onChange={(e) => setForm({ ...form, pdfUrl: e.target.value })} />
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadSingleFile(f, 'color-shades');
                        setForm((prev) => ({ ...prev, pdfUrl: url }));
                      }}
                    />
                  </div>
                </div>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Sort Order</label>
                    <input type="number" value={form.sortOrder ?? 1} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Active?</label>
                    <select value={form.isActive !== false ? 'true' : 'false'} onChange={(e) => setForm({ ...form, isActive: e.target.value === 'true' })}>
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {/* SOLUTIONS & CLIENTS FORMS */}
            {(activeTab === 'solutions' || activeTab === 'clients') && (
              <>
                <div className="hp-admin-field">
                  <label>{activeTab === 'solutions' ? 'Title *' : 'Client Name *'}</label>
                  <input
                    required
                    value={(activeTab === 'solutions' ? form.title : form.name) || ''}
                    onChange={(e) => setForm({ ...form, [activeTab === 'solutions' ? 'title' : 'name']: e.target.value })}
                  />
                </div>
                <div className="hp-admin-field">
                  <label>Image (Upload or URL)</label>
                  <div className="hp-admin-upload-row">
                    <input style={{ flex: 1 }} value={form.image || ''} onChange={(e) => setForm({ ...form, image: e.target.value })} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadSingleFile(f, activeTab);
                        setForm((prev) => ({ ...prev, image: url }));
                      }}
                    />
                  </div>
                </div>
                <div className="hp-admin-field">
                  <label>Image Alt Text</label>
                  <input value={form.alt || ''} onChange={(e) => setForm({ ...form, alt: e.target.value })} />
                </div>
                {activeTab === 'solutions' && (
                  <>
                    <div className="hp-admin-field">
                      <label>Description (HTML Editor)</label>
                      <HtmlEditor value={form.description || ''} onChange={(val) => setForm((prev) => ({ ...prev, description: val }))} />
                    </div>
                    <div className="hp-admin-field">
                      <label>Link Href</label>
                      <input value={form.href || '/tile-adhesive'} onChange={(e) => setForm({ ...form, href: e.target.value })} />
                    </div>
                  </>
                )}
              </>
            )}

            {/* PAGE SEO FORM */}
            {activeTab === 'pageSeo' && (
              <>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Page Path (e.g. / or /products) *</label>
                    <input required value={form.pagePath || ''} onChange={(e) => setForm({ ...form, pagePath: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Page Name *</label>
                    <input required value={form.pageName || ''} onChange={(e) => setForm({ ...form, pageName: e.target.value })} />
                  </div>
                </div>
                <div className="hp-admin-field">
                  <label>Meta Title *</label>
                  <input required value={form.title || ''} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="hp-admin-field">
                  <label>Meta Description</label>
                  <textarea rows={2} value={form.description || ''} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="hp-admin-form-grid">
                  <div className="hp-admin-field">
                    <label>Keywords</label>
                    <input value={form.keywords || ''} onChange={(e) => setForm({ ...form, keywords: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Canonical URL / Path</label>
                    <input value={form.canonical || ''} onChange={(e) => setForm({ ...form, canonical: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>OG Title</label>
                    <input value={form.ogTitle || ''} onChange={(e) => setForm({ ...form, ogTitle: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Robots</label>
                    <select value={form.robots || 'index, follow'} onChange={(e) => setForm({ ...form, robots: e.target.value })}>
                      <option value="index, follow">index, follow</option>
                      <option value="noindex, nofollow">noindex, nofollow</option>
                    </select>
                  </div>
                </div>
                <div className="hp-admin-field">
                  <label>OG Image (Upload or URL)</label>
                  <div className="hp-admin-upload-row">
                    <input style={{ flex: 1 }} value={form.ogImage || ''} onChange={(e) => setForm({ ...form, ogImage: e.target.value })} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadSingleFile(f, 'seo');
                        setForm((prev) => ({ ...prev, ogImage: url }));
                      }}
                    />
                  </div>
                </div>
                <div className="hp-admin-section-box">
                  <h3>Twitter Card &amp; Schema.org (JSON-LD)</h3>
                  <div className="hp-admin-form-grid">
                    <div className="hp-admin-field">
                      <label>Twitter Title</label>
                      <input value={form.twitterTitle || ''} onChange={(e) => setForm({ ...form, twitterTitle: e.target.value })} />
                    </div>
                    <div className="hp-admin-field">
                      <label>Twitter Image URL</label>
                      <input value={form.twitterImage || ''} onChange={(e) => setForm({ ...form, twitterImage: e.target.value })} />
                    </div>
                  </div>
                  <div className="hp-admin-field">
                    <label>Twitter Description</label>
                    <textarea rows={2} value={form.twitterDescription || ''} onChange={(e) => setForm({ ...form, twitterDescription: e.target.value })} />
                  </div>
                  <div className="hp-admin-field">
                    <label>Schema.org JSON-LD (Optional custom schema)</label>
                    <textarea
                      rows={5}
                      style={{ fontFamily: 'monospace', fontSize: '12px' }}
                      placeholder='{"@context":"https://schema.org","@type":"WebPage","name":"Home Pride"}'
                      value={form.schemaJson || ''}
                      onChange={(e) => setForm({ ...form, schemaJson: e.target.value })}
                    />
                  </div>
                </div>
              </>
            )}

            {/* SEO USERS FORM */}
            {activeTab === 'users' && (
              <>
                <div className="hp-admin-field">
                  <label>Name *</label>
                  <input required value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="hp-admin-field">
                  <label>Email *</label>
                  <input type="email" required value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="hp-admin-field">
                  <label>Password *</label>
                  <input type="password" required value={form.password || ''} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                </div>
              </>
            )}

            {saveError && <p style={{ color: '#e31e24', fontWeight: 600 }}>{saveError}</p>}
            {uploading && <p style={{ color: '#2563eb', fontWeight: 600 }}>Uploading file...</p>}

            <div className="hp-admin-modal-footer">
              <button type="button" className="hp-admin-btn hp-admin-btn-secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" disabled={uploading} className="hp-admin-btn hp-admin-btn-primary">
                {isSeo && activeTab !== 'blogs' ? 'Save SEO Update' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
