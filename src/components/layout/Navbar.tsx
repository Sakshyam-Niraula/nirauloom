import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search, PlusCircle, Sparkles, User, Bookmark, ShieldCheck, LogOut,
  Menu, X, FolderPlus, LayoutGrid, Mail, ChevronDown
} from 'lucide-react';
import { Logo } from '../brand/Logo';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, signOut, switchDemoUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const primaryLinks = [
    { label: 'Home', path: '/' },
    { label: 'Explore', path: '/explore' },
    { label: 'Community', path: '/community' },
    { label: 'Categories', path: '/categories' },
    { label: 'Creators', path: '/creators' },
  ];
  const secondaryLinks = [
    { label: 'Collections', path: '/collections' },
    { label: 'Creator Rewards', path: '/creator-rewards' },
    { label: 'Creator Wall', path: '/creator-wall' },
    { label: 'AI Discover', path: '/ai-discover', icon: Sparkles },
  ];
  const allLinks = [...primaryLinks, ...secondaryLinks];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(\`/explore?q=\${encodeURIComponent(searchQuery.trim())}\`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const linkClass = (path: string) =>
    \`rounded-full px-3 py-2 text-[13px] font-semibold transition-colors \${
      isActive(path)
        ? 'bg-[#173F35] text-white shadow-sm'
        : 'text-[#43564D] hover:bg-[#E8DCC5]/65 hover:text-[#173F35]'
    }\`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#173F35]/10 bg-[#FAF9F5]/95 shadow-[0_3px_18px_rgba(23,63,53,0.05)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-5 xl:gap-8">
          <Logo variant="horizontal" theme="light" size="md" />
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5">
            {primaryLinks.map((link) => (
              <Link key={link.path} to={link.path} className={linkClass(link.path)}>
                {link.label}
              </Link>
            ))}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen(!moreOpen)}
                aria-expanded={moreOpen}
                className={\`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-semibold transition-colors \${
                  secondaryLinks.some((link) => isActive(link.path))
                    ? 'bg-[#E8DCC5]/75 text-[#173F35]'
                    : 'text-[#43564D] hover:bg-[#E8DCC5]/65 hover:text-[#173F35]'
                }\`}
              >
                More <ChevronDown className={\`h-3.5 w-3.5 transition-transform \${moreOpen ? 'rotate-180' : ''}\`} />
              </button>
              {moreOpen && (
                <div className="absolute left-0 top-full mt-2 w-52 rounded-2xl border border-[#173F35]/10 bg-white p-2 shadow-xl shadow-[#173F35]/10">
                  {secondaryLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setMoreOpen(false)}
                        className={\`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors \${
                          isActive(link.path) ? 'bg-[#E8DCC5]/70 text-[#173F35]' : 'text-[#43564D] hover:bg-[#F5F2EA] hover:text-[#173F35]'
                        }\`}
                      >
                        {Icon && <Icon className="h-4 w-4 text-[#8B5CF6]" />}
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>
        </div>

        <div className="hidden md:flex shrink-0 items-center gap-2">
          <form onSubmit={handleSearchSubmit} className="relative hidden xl:block w-48 2xl:w-56">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718078]" />
            <input
              type="search"
              aria-label="Search creations"
              placeholder="Search creations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-[#173F35]/15 bg-white py-2 pl-9 pr-3 text-xs text-[#173F35] outline-none transition focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/15"
            />
          </form>
          <Link
            to="/submit"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#173F35] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#205447] hover:shadow-md"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Submit a Project</span>
          </Link>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                aria-expanded={profileDropdownOpen}
                className="flex items-center gap-2 rounded-full border border-[#173F35]/15 bg-white p-1 pr-2 transition hover:border-[#173F35]/35"
                title={user.display_name}
              >
                <img
                  src={user.avatar_url || 'https://api.dicebear.com/7.x/identicon/svg?seed=user'}
                  alt={user.display_name}
                  className="h-8 w-8 rounded-full border border-[#173F35]/10 object-cover"
                />
                <span className="hidden max-w-[100px] truncate text-xs font-semibold text-[#173F35] xl:inline">
                  {user.display_name}
                </span>
                <ChevronDown className="hidden h-3.5 w-3.5 text-[#718078] xl:block" />
              </button>
              {profileDropdownOpen && (
                <div
                  className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-[#173F35]/10 bg-white py-2 text-[#173F35] shadow-xl shadow-[#173F35]/10"
                  onMouseLeave={() => setProfileDropdownOpen(false)}
                >
                  <div className="border-b border-[#173F35]/10 px-4 py-3">
                    <p className="truncate text-sm font-bold">{user.display_name}</p>
                    <p className="text-xs text-[#718078]">@{user.username}</p>
                    {user.is_admin && <span className="mt-2 inline-block rounded-full bg-[#8B5CF6]/10 px-2 py-1 text-[10px] font-bold uppercase text-[#7041C6]">Admin Moderator</span>}
                  </div>
                  <div className="py-1">
                    <Link to="/dashboard" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#43564D] hover:bg-[#F5F2EA]"><LayoutGrid className="h-4 w-4" />Creator Dashboard</Link>
                    <Link to={\`/creators/\${user.username}\`} onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#43564D] hover:bg-[#F5F2EA]"><User className="h-4 w-4" />Public Profile</Link>
                    <Link to="/dashboard?tab=bookmarks" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#43564D] hover:bg-[#F5F2EA]"><Bookmark className="h-4 w-4" />My Bookmarks</Link>
                    <Link to="/dashboard?tab=collections" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#43564D] hover:bg-[#F5F2EA]"><FolderPlus className="h-4 w-4" />My Collections</Link>
                    {user.is_admin && (
                      <>
                        <Link to="/moderation" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-[#7041C6] hover:bg-[#F5F2EA]"><ShieldCheck className="h-4 w-4" />Admin Moderation Panel</Link>
                        <Link to="/outreach-agent" onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-[#7041C6] hover:bg-[#F5F2EA]"><Mail className="h-4 w-4" />Autonomous Outreach Agent</Link>
                      </>
                    )}
                  </div>
                  <div className="border-t border-[#173F35]/10 px-4 py-3">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#87938D]">Switch Test Persona</p>
                    <div className="flex flex-wrap gap-1.5">
                      <button onClick={() => switchDemoUser('creator-1')} className={\`rounded-lg border px-2 py-1 text-[10px] \${user.id === 'creator-1' ? 'border-[#173F35] bg-[#173F35] text-white' : 'border-[#173F35]/15 text-[#43564D]'}\`}>Elena (Admin)</button>
                      <button onClick={() => switchDemoUser('creator-2')} className={\`rounded-lg border px-2 py-1 text-[10px] \${user.id === 'creator-2' ? 'border-[#173F35] bg-[#173F35] text-white' : 'border-[#173F35]/15 text-[#43564D]'}\`}>Tariq (Dev)</button>
                      <button onClick={() => switchDemoUser('creator-4')} className={\`rounded-lg border px-2 py-1 text-[10px] \${user.id === 'creator-4' ? 'border-[#173F35] bg-[#173F35] text-white' : 'border-[#173F35]/15 text-[#43564D]'}\`}>Devon (Student)</button>
                    </div>
                  </div>
                  <div className="border-t border-[#173F35]/10 pt-1">
                    <button onClick={() => { signOut(); setProfileDropdownOpen(false); }} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-rose-600 hover:bg-rose-50"><LogOut className="h-4 w-4" />Sign Out</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" className="rounded-full border border-[#173F35]/20 px-4 py-2.5 text-xs font-bold text-[#173F35] transition hover:border-[#173F35] hover:bg-[#E8DCC5]/45">
              Sign In
            </Link>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Link to="/submit" aria-label="Submit a project" className="rounded-xl bg-[#173F35] p-2.5 text-white transition hover:bg-[#205447]">
            <PlusCircle className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-xl border border-[#173F35]/15 p-2.5 text-[#173F35] transition hover:bg-[#E8DCC5]/50"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#173F35]/10 bg-[#FAF9F5] px-4 pb-5 pt-4 shadow-lg lg:hidden sm:px-6">
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718078]" />
            <input
              type="search"
              aria-label="Search creations"
              placeholder="Search creations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[#173F35]/15 bg-white py-3 pl-10 pr-3 text-sm text-[#173F35] outline-none focus:border-[#8B5CF6]"
            />
          </form>
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {allLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={\`rounded-xl px-3 py-3 text-center text-sm font-semibold transition \${
                  isActive(link.path) ? 'bg-[#173F35] text-white' : 'bg-white text-[#43564D] hover:bg-[#E8DCC5]/60'
                }\`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#173F35]/10 pt-4">
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img src={user.avatar_url || 'https://api.dicebear.com/7.x/identicon/svg?seed=user'} alt={user.display_name} className="h-10 w-10 rounded-full border border-[#173F35]/10" />
                  <div>
                    <p className="text-sm font-bold text-[#173F35]">{user.display_name}</p>
                    <p className="text-xs text-[#718078]">@{user.username}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white px-3 py-2.5 text-center text-sm font-semibold text-[#173F35]">Creator Dashboard</Link>
                  <Link to={\`/creators/\${user.username}\`} onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white px-3 py-2.5 text-center text-sm font-semibold text-[#173F35]">Public Profile</Link>
                  <Link to="/dashboard?tab=bookmarks" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white px-3 py-2.5 text-center text-sm font-semibold text-[#173F35]">My Bookmarks</Link>
                  <Link to="/dashboard?tab=collections" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-white px-3 py-2.5 text-center text-sm font-semibold text-[#173F35]">My Collections</Link>
                  {user.is_admin && <Link to="/moderation" onClick={() => setMobileMenuOpen(false)} className="rounded-xl bg-[#8B5CF6]/10 px-3 py-2.5 text-center text-sm font-semibold text-[#7041C6]">Admin Moderation</Link>}
                </div>
                <button onClick={() => { signOut(); setMobileMenuOpen(false); }} className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-3 py-2.5 text-sm font-semibold text-rose-600"><LogOut className="h-4 w-4" />Sign Out</button>
              </div>
            ) : (
              <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="block rounded-xl bg-[#173F35] py-3 text-center text-sm font-bold text-white">Sign In to NIRAULOOM</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
