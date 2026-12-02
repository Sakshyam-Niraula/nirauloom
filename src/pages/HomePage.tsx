import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { WovenNIcon } from '../components/brand/Logo';
import { CreationCard } from '../components/creations/CreationCard';
import { usePlatform } from '../context/PlatformContext';
import { useAuth } from '../context/AuthContext';
import { trackConversion } from '../lib/analytics';

type SortMode = 'trending' | 'newest' | 'top';

export const HomePage: React.FC = () => {
  const { creations, categories, loading } = usePlatform();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sort, setSort] = useState<SortMode>('trending');
  useEffect(() => { trackConversion('homepage_view'); }, []);
  const published = useMemo(() => creations.filter((item) => item.status === 'approved'), [creations]);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = published.filter((item) => {
      const categoryMatch = activeCategory === 'All' || item.category_id === activeCategory;
      const searchable = [item.name, item.tagline, item.description, item.creator?.display_name, item.creator?.username, item.category?.name, ...(item.tags || [])].filter(Boolean).join(' ').toLowerCase();
      return categoryMatch && (!term || searchable.includes(term));
    });
    return matches.sort((a, b) => {
      if (sort === 'newest') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      if (sort === 'top') return b.appreciations_count - a.appreciations_count;
      const score = (item: typeof a) => item.appreciations_count * 3 + (item.is_featured ? 8 : 0) + Math.max(0, 7 - (Date.now() - new Date(item.created_at).getTime()) / 86400000);
      return score(b) - score(a);
    });
  }, [published, query, activeCategory, sort]);
  const featured = useMemo(() => {
    const official = published.filter((item) => item.is_featured);
    const popular = [...published].filter((item) => !official.some((x) => x.id === item.id)).sort((a, b) => b.appreciations_count - a.appreciations_count);
    return [...official, ...popular].slice(0, 2);
  }, [published]);
  const creatorCount = new Set(published.map((item) => item.creator_id).filter(Boolean)).size;
  const signupClick = () => { if (!user) trackConversion('signup_cta_click'); };
  const searchExplore = (event: React.FormEvent) => { event.preventDefault(); navigate(query.trim() ? '/explore?q=' + encodeURIComponent(query.trim()) : '/explore'); };

  return <div className="loom-home nira-home">
    <section className="loom-hero nira-hero">
      <div className="loom-hero-inner nira-hero-inner">
        <div className="loom-hero-copy">
          <div className="loom-kicker"><span className="loom-kicker-mark"><WovenNIcon size={20} theme="light" /></span><span>THE INDEPENDENT INTERNET</span></div>
          <p className="loom-eyebrow">A living directory of things made with intention</p>
          <h1>Good ideas<br /><em>find their people.</em></h1>
          <p className="loom-lede">Discover thoughtful tools, curious experiments, open-source work, and the people behind them.</p>
          <form className="loom-search" onSubmit={searchExplore}><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, makers, or ideas..." aria-label="Search projects and makers" /><button type="submit"><span>Explore</span><ArrowUpRight size={16} /></button></form>
          <div className="loom-hero-actions"><Link to="/submit" onClick={signupClick} className="loom-button loom-button-primary">Submit your project <ArrowUpRight size={17} /></Link><button type="button" className="loom-button loom-button-quiet" onClick={() => document.getElementById('project-directory')?.scrollIntoView({behavior:'smooth'})}>Browse projects <ArrowDownRight size={16} /></button></div>
          <div className="nira-real-stats">{published.length} approved projects <span>·</span> {creatorCount} makers</div>
        </div>
        <div className="loom-hero-art nira-hero-aside"><div className="loom-art-core"><WovenNIcon size={76} theme="light" /></div><p>MADE BY PEOPLE.<br />FOUND BY EVERYONE.</p></div>
      </div>
    </section>
    <section className="loom-section nira-featured-section">
      <div className="loom-section-heading"><div><p className="loom-eyebrow">MAKER SPOTLIGHT</p><h2>Worth a <em>first look.</em></h2></div><span className="nira-section-count">{published.length} live projects</span></div>
      {featured.length ? <div className="nira-featured-grid">{featured.map((item) => <Link key={item.id} to={'/creations/' + item.slug} className="nira-featured-card">{item.screenshots?.[0] || item.logo_url ? <img src={item.screenshots?.[0] || item.logo_url || ''} alt="" loading="lazy" /> : <div className="nira-featured-fallback"><WovenNIcon size={42} theme="light" /></div>}<div><span>{item.is_featured ? 'FEATURED' : item.appreciations_count > 0 ? 'MOST APPRECIATED' : 'RECENTLY ADDED'}</span><strong>{item.name}</strong><p>{item.tagline || item.description}</p><small>{item.creator?.display_name || 'Independent maker'}</small></div><ArrowUpRight size={17} /></Link>)}</div> : <p className="nira-muted">New projects will appear here once approved.</p>}
    </section>
    <section id="project-directory" className="loom-section nira-directory">
      <div className="loom-section-heading"><div><p className="loom-eyebrow">THE PROJECT DIRECTORY</p><h2>Find your next <em>favourite.</em></h2><p className="loom-section-subtitle">Fresh ideas, useful tools, and things worth exploring.</p></div><Link to="/explore" className="loom-text-link">Explore all <ArrowRight size={16} /></Link></div>
      <div className="nira-controls"><div className="nira-categories"><button type="button" className={activeCategory === 'All' ? 'active' : ''} onClick={() => setActiveCategory('All')}>All</button>{categories.map((cat) => <button key={cat.id} type="button" className={activeCategory === cat.id ? 'active' : ''} onClick={() => setActiveCategory(cat.id)}>{cat.name}</button>)}</div><label className="nira-sort">Sort <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)}><option value="trending">Trending</option><option value="newest">Newest</option><option value="top">Most appreciated</option></select></label></div>
      <form className="nira-inline-search" onSubmit={searchExplore}><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, tags, or makers..." aria-label="Filter projects" /><button type="submit">Search</button></form>
      {loading ? <div className="loom-loading-grid">{[1,2,3,4].map((n) => <div className="loom-skeleton" key={n}><div /><span /><span /></div>)}</div> : filtered.length ? <div className="loom-project-grid">{filtered.map((item) => <CreationCard key={item.id} creation={item} />)}</div> : <div className="nira-no-results"><strong>No projects match those filters.</strong><span>Try another keyword or category.</span><button type="button" onClick={() => {setQuery('');setActiveCategory('All');}}>Clear filters</button></div>}
    </section>
    <section className="loom-section nira-community-links"><div><p className="loom-eyebrow">COMMUNITY RECOGNITION</p><h2>Creators deserve <em>the spotlight.</em></h2><p className="loom-section-subtitle">Discover makers, celebrate progress, and take part in the community.</p></div><div><Link to="/spotlight" className="loom-button loom-button-primary">Weekly Creator Spotlight <ArrowUpRight size={16} /></Link><Link to="/creator-challenge" className="loom-button loom-button-quiet">30 Days Creator Challenge <ArrowUpRight size={16} /></Link></div></section>
    <section className="loom-maker-section"><div className="loom-maker-copy"><p className="loom-eyebrow">BUILT SOMETHING?</p><h2>Your work deserves<br /><em>to travel further.</em></h2><p>List your project for free, share what makes it useful, and help curious people discover your work.</p><div className="loom-maker-actions"><Link to="/submit" onClick={signupClick} className="loom-button loom-button-light">Submit your work <ArrowUpRight size={17} /></Link><Link to="/community" className="loom-maker-secondary">Discover the community <ArrowRight size={16} /></Link></div></div><div className="loom-maker-side"><div className="loom-maker-symbol"><WovenNIcon size={90} theme="light" /></div><span>BUILT INDEPENDENTLY.<br />FOUND TOGETHER.</span></div></section>
    <footer className="loom-last-note"><span>AN OPEN INVITATION TO CURIOSITY</span><Link to="/explore">Wander a little <ArrowUpRight size={16} /></Link></footer>
  </div>;
}