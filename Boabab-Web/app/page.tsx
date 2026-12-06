'use client'

import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  Command,
  Compass,
  ExternalLink,
  Flower2,
  Gift,
  HandHeart,
  LayoutDashboard,
  Leaf,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  ShieldCheck,
  Sprout,
  Trees,
  Wallet,
  X,
} from 'lucide-react'

type Section = 'Overview' | 'Endowments' | 'Grants' | 'Impact'

const navItems: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Endowments', icon: Trees },
  { label: 'Grants', icon: Gift },
  { label: 'Impact', icon: Compass },
]

const grants = [
  { initials: 'AM', name: 'Amina Mwangi', cause: 'Education · Nairobi, Kenya', amount: '$2,400', status: 'Ready to claim', tone: 'sage' },
  { initials: 'KL', name: 'Kijiji Health Collective', cause: 'Community health · Arusha, Tanzania', amount: '$1,850', status: 'In review', tone: 'gold' },
  { initials: 'JM', name: 'Josephine Mensah', cause: 'Clean water · Accra, Ghana', amount: '$1,200', status: 'Ready to claim', tone: 'clay' },
]

export default function Page() {
  const [section, setSection] = useState<Section>('Overview')
  const [donateOpen, setDonateOpen] = useState(false)
  const [donationSent, setDonationSent] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [amount, setAmount] = useState('100')
  const [period, setPeriod] = useState<'month' | 'year'>('month')

  const sectionCopy: Record<Section, { eyebrow: string; title: string; description: string }> = {
    Overview: { eyebrow: 'MONDAY, OCTOBER 21, 2024', title: 'Good morning, Maya', description: 'Your generosity is growing into something lasting.' },
    Endowments: { eyebrow: 'YOUR PORTFOLIO', title: 'Endowments', description: 'A living record of the communities growing together.' },
    Grants: { eyebrow: 'COMMUNITY DISTRIBUTIONS', title: 'Grants in motion', description: 'See the good work your endowment makes possible.' },
    Impact: { eyebrow: 'THE LONG VIEW', title: 'A legacy that grows', description: 'Every gift becomes part of a story that keeps giving.' },
  }
  const copy = sectionCopy[section]

  function submitDonation() {
    setDonationSent(true)
  }

  return (
    <main className="baobab-app">
      <div className="ambient-tree" aria-hidden="true" />
      <aside className={`sidebar ${mobileMenuOpen ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#overview" onClick={() => setSection('Overview')} aria-label="Baobab home">
          <span className="brand-mark"><Sprout size={21} strokeWidth={1.7} /></span>
          <span className="brand-name">baobab<span>.</span></span>
        </a>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <button className="workspace-switch" type="button">
          <span className="workspace-avatar">M</span>
          <span className="workspace-text"><strong>Maya’s giving</strong><small>Personal account</small></span>
          <ChevronDown size={15} />
        </button>
        <div className="nav-label">MENU</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${section === label ? 'active' : ''}`} type="button" onClick={() => { setSection(label); setMobileMenuOpen(false) }} aria-current={section === label ? 'page' : undefined}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>{label === 'Grants' && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note"><span className="note-icon"><ShieldCheck size={16} /></span><p><strong>Your principal is protected.</strong><br />Every gift stays yours to verify.</p><ArrowRight size={14} /></div>
          <button className="nav-item quiet" type="button"><CircleHelp size={18} /><span>Help & resources</span></button>
          <div className="profile-row"><div className="profile-avatar">MC</div><div className="profile-copy"><strong>Maya Chen</strong><small>Trustee</small></div><MoreHorizontal size={19} /></div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <button className="mobile-menu" type="button" aria-label="Open menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>{mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-divider">/</span><strong>{section}</strong></div>
          <div className="topbar-actions"><button type="button" className="search-control"><Search size={16} /><span>Search</span><kbd><Command size={10} /> K</kbd></button><button type="button" className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-avatar">MC</div></div>
        </header>

        <div className="page-content" key={section}>
          <div className="page-heading"><div><p className="eyebrow">{copy.eyebrow}</p><h1>{copy.title}</h1><p className="heading-description">{copy.description}</p></div><button className="primary-button" type="button" onClick={() => { setDonationSent(false); setDonateOpen(true) }}><Plus size={17} /> Make a gift</button></div>

          <div className="portfolio-banner"><div className="banner-copy"><span className="banner-overline"><span className="live-dot" /> THE BAOBAB COMMUNITY FUND</span><h2>Small seeds.<br /><em>Generations</em> of good.</h2><p>A permanent endowment for the future we grow together.</p><button type="button" className="banner-link" onClick={() => setSection('Endowments')}>Explore endowment <ArrowRight size={15} /></button></div><div className="banner-art" aria-hidden="true"><div className="ring ring-one" /><div className="ring ring-two" /><div className="tree-seal"><Trees size={38} strokeWidth={1.15} /></div><span className="orbit-label orbit-top">ROOTED IN COMMUNITY</span><span className="orbit-label orbit-bottom">GROWING FOR GOOD</span><span className="orbit-dot" /></div><div className="banner-footer"><span><ShieldCheck size={13} /> PRINCIPAL PROTECTED ON STELLAR</span><span>EST. 2024</span></div></div>

          <div className="metrics-grid">
            <article className="metric-card"><div className="metric-head"><span>Total contributed</span><span className="metric-icon"><HandHeart size={16} /></span></div><strong className="metric-number">$24,850<span className="metric-currency">USDC</span></strong><div className="metric-foot"><span className="trend"><ArrowUpRight size={14} /> 12.8%</span><span>since you started</span></div></article>
            <article className="metric-card"><div className="metric-head"><span>Yield generated</span><span className="metric-icon"><Leaf size={16} /></span></div><strong className="metric-number">$1,284<span className="metric-currency">USDC</span></strong><div className="metric-foot"><span className="trend"><ArrowUpRight size={14} /> 5.2%</span><span>annualized yield</span></div></article>
            <article className="metric-card metric-protected"><div className="metric-head"><span>Principal protected</span><span className="metric-icon"><ShieldCheck size={16} /></span></div><strong className="metric-number">100<span className="metric-percent">%</span></strong><div className="metric-foot"><span className="lock-indicator"><span /> On-chain verified</span></div></article>
          </div>

          <div className="content-grid">
            <section className="panel endowment-panel"><div className="panel-heading"><div><p className="eyebrow">GROWING TOGETHER</p><h3>Your endowments</h3></div><button type="button" className="text-link" onClick={() => setSection('Endowments')}>View all <ArrowRight size={14} /></button></div>
              <div className="endowment-list"><article className="endowment-row"><div className="fund-icon fund-green"><Trees size={20} /></div><div className="fund-details"><strong>Baobab Community Fund</strong><span>General community · Stellar</span></div><div className="fund-value"><strong>$18,400</strong><span>your contribution</span></div><div className="fund-status"><span className="status-dot" /> Growing</div><ArrowRight className="row-arrow" size={16} /></article>
              <article className="endowment-row"><div className="fund-icon fund-gold"><Flower2 size={19} /></div><div className="fund-details"><strong>Girls’ Education Circle</strong><span>Scholarships · East Africa</span></div><div className="fund-value"><strong>$6,450</strong><span>your contribution</span></div><div className="fund-status"><span className="status-dot" /> Growing</div><ArrowRight className="row-arrow" size={16} /></article></div>
              <button className="add-endowment" type="button" onClick={() => setSection('Endowments')}><span><Plus size={16} /></span>Explore more endowments</button>
            </section>

            <section className="panel activity-panel"><div className="panel-heading"><div><p className="eyebrow">YOUR GIVING STORY</p><h3>Recent activity</h3></div><button type="button" className="icon-button subtle" aria-label="More activity options"><MoreHorizontal size={19} /></button></div><div className="activity-list"><article className="activity-item"><div className="activity-icon donation"><ArrowUpRight size={16} /></div><div className="activity-copy"><strong>Gift to Baobab Community Fund</strong><span>Oct 18 · Growth ring #248</span></div><strong className="activity-amount">−$250</strong></article><article className="activity-item"><div className="activity-icon yield"><Sprout size={16} /></div><div className="activity-copy"><strong>Yield shared with grants</strong><span>Oct 14 · Epoch 08</span></div><strong className="activity-amount positive">+$64.20</strong></article><article className="activity-item"><div className="activity-icon donation"><ArrowUpRight size={16} /></div><div className="activity-copy"><strong>Gift to Girls’ Education Circle</strong><span>Oct 02 · Growth ring #391</span></div><strong className="activity-amount">−$100</strong></article></div><button type="button" className="activity-link" onClick={() => setSection('Impact')}>See your impact story <ArrowRight size={14} /></button></section>
          </div>

          <section className="grants-section"><div className="panel-heading grants-heading"><div><p className="eyebrow">GOOD THINGS TAKE ROOT</p><h3>Community grants</h3></div><button type="button" className="text-link" onClick={() => setSection('Grants')}>All grants <ArrowRight size={14} /></button></div><div className="grant-grid">{grants.map((grant, index) => <article className="grant-card" key={grant.name} style={{ animationDelay: `${index * 90}ms` }}><div className={`recipient-avatar ${grant.tone}`}>{grant.initials}</div><div className="grant-info"><div className="grant-top"><strong>{grant.name}</strong><span className={`grant-state ${grant.status === 'In review' ? 'review' : ''}`}><i />{grant.status}</span></div><span className="grant-cause">{grant.cause}</span><div className="grant-bottom"><strong>{grant.amount}<small> USDC / epoch</small></strong><button type="button" aria-label={`View ${grant.name} grant`} onClick={() => setSection('Grants')}><ArrowRight size={15} /></button></div></div></article>)}</div></section>
          <footer className="page-footer"><span><span className="footer-tree"><Sprout size={14} /></span> Plant it once. Let it grow.</span><span>Built on Stellar <span className="footer-separator">·</span> Transparent by nature <ExternalLink size={12} /></span></footer>
        </div>
      </section>

      {donateOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDonateOpen(false) }}><section className="donation-modal" role="dialog" aria-modal="true" aria-labelledby="donation-title"><button className="modal-close" type="button" aria-label="Close donation dialog" onClick={() => setDonateOpen(false)}><X size={18} /></button>{donationSent ? <div className="success-state"><div className="success-mark"><Check size={26} /></div><p className="eyebrow">A NEW RING ON THE TREE</p><h2>Your gift is planted.</h2><p>Your ${amount} USDC ${period === 'month' ? 'monthly' : 'yearly'} pledge is ready to grow with the Baobab Community Fund.</p><button className="primary-button" type="button" onClick={() => setDonateOpen(false)}>Lovely, thank you <ArrowRight size={16} /></button><small>Demo interface · no transaction was submitted</small></div> : <><div className="modal-icon"><HandHeart size={21} /></div><p className="eyebrow">GIVE WITH PURPOSE</p><h2 id="donation-title">Plant a seed.</h2><p className="modal-description">Your principal stays protected. Its yield keeps giving back.</p><label className="field-label" htmlFor="gift-amount">Gift amount</label><div className="amount-field"><span>$</span><input id="gift-amount" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value.replace(/[^0-9.]/g, ''))} aria-label="Gift amount in USDC" /><span>USDC</span></div><div className="period-toggle"><button className={period === 'month' ? 'selected' : ''} type="button" onClick={() => setPeriod('month')}>Monthly</button><button className={period === 'year' ? 'selected' : ''} type="button" onClick={() => setPeriod('year')}>One-time</button></div><div className="modal-assurance"><ShieldCheck size={16} /><span>Principal is protected by a transparent on-chain rule.</span></div><button className="primary-button modal-submit" type="button" onClick={submitDonation} disabled={!amount || Number(amount) <= 0}><Wallet size={16} /> Continue with wallet <ArrowRight size={15} /></button><p className="demo-note">Wallet connection shown as a product preview</p></>}</section></div>}
    </main>
  )
}
