import { useMemo, useState } from "react";
import {
  Activity, ArrowDown, ArrowLeftRight, ArrowUpRight, BarChart3, BookOpen, Camera,
  Box, Braces, Check, ChevronDown, ChevronRight, CircleHelp, Code2,
  Command, Copy, CreditCard, Database, Download, FileCode2, Gamepad2,
  Gauge, Grid2X2, Layers3, LayoutDashboard, LifeBuoy, Menu, Moon,
  MoreHorizontal, Search, Settings2, ShieldCheck, Sparkles, Sun, Table2,
  Terminal, Users, WalletCards, X, Zap
} from "lucide-react";

type PageKey = "overview" | "foundations" | "components" | "patterns" | "developer" | "finance" | "gaming" | "instagram" | "guidelines";
type Theme = "light" | "dark";

const navGroups = [
  { title: "GETTING STARTED", items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }, { id: "foundations", label: "Foundations", icon: Layers3 }] },
  { title: "LIBRARY", items: [{ id: "components", label: "Components", icon: Grid2X2 }, { id: "patterns", label: "Patterns", icon: Box }] },
  { title: "EXPERIENCES", items: [{ id: "developer", label: "Developer portal", icon: Code2 }, { id: "finance", label: "Finance", icon: WalletCards }, { id: "gaming", label: "Gaming", icon: Gamepad2 }, { id: "instagram", label: "Instagram", icon: Camera }] },
  { title: "RESOURCES", items: [{ id: "guidelines", label: "Guidelines", icon: BookOpen }] }
] as const;

const pageTitles: Record<PageKey, { title: string; subtitle: string; eyebrow: string }> = {
  overview: { title: "Design system overview", subtitle: "A shared visual language for high-performance digital experiences.", eyebrow: "GETTING STARTED / OVERVIEW" },
  foundations: { title: "Foundations", subtitle: "The visual primitives behind every Institutional Digital experience.", eyebrow: "DESIGN LANGUAGE / FOUNDATIONS" },
  components: { title: "Component library", subtitle: "Reusable interface building blocks, states and interaction patterns.", eyebrow: "LIBRARY / CORE UI" },
  patterns: { title: "Interface patterns", subtitle: "Composed layouts for common product and workflow needs.", eyebrow: "LIBRARY / PATTERNS" },
  developer: { title: "Developer portal", subtitle: "A reference experience for APIs, integrations and technical workflows.", eyebrow: "EXPERIENCES / DEVELOPER" },
  finance: { title: "Finance experience", subtitle: "Precision interfaces for markets, portfolios and transaction workflows.", eyebrow: "EXPERIENCES / FINANCE" },
  gaming: { title: "Gaming experience", subtitle: "A premium competitive environment built on the same design foundations.", eyebrow: "EXPERIENCES / GAMING" },
  instagram: { title: "Instagram experience", subtitle: "A creator workspace for publishing, audience insights and content performance.", eyebrow: "EXPERIENCES / SOCIAL" },
  guidelines: { title: "Usage guidelines", subtitle: "Principles for consistent, accessible and maintainable product interfaces.", eyebrow: "RESOURCES / GUIDELINES" }
};

function App() {
  const [page, setPage] = useState<PageKey>("overview");
  const [theme, setTheme] = useState<Theme>("light");
  const [mobileNav, setMobileNav] = useState(false);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [activeTab, setActiveTab] = useState("Overview");

  const navigate = (id: PageKey) => {
    setPage(id);
    setMobileNav(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };
  const current = pageTitles[page];

  return (
    <div className={`app theme-${theme}`}>
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><span></span><span></span><span></span></div>
          <div className="brand-copy"><strong>INSTITUTIONAL</strong><span>DIGITAL SYSTEM</span></div>
          <button className="icon-btn sidebar-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={17}/></button>
        </div>
        <div className="workspace-switch">
          <div className="workspace-icon"><Command size={16}/></div>
          <div><strong>Design System</strong><small>Workspace · v1.0.0</small></div>
          <ChevronDown size={15} className="muted"/>
        </div>
        <nav className="side-nav">
          {navGroups.map(group => (
            <div className="nav-group" key={group.title}>
              <div className="nav-heading">{group.title}</div>
              {group.items.map(item => {
                const Icon = item.icon;
                return <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => navigate(item.id as PageKey)}>
                  <Icon size={16} strokeWidth={1.8}/><span>{item.label}</span>{page === item.id && <span className="active-marker"/>}
                </button>;
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><LifeBuoy size={16}/></div>
            <div><strong>Need a hand?</strong><span>Read the usage guide</span></div>
            <ArrowUpRight size={14}/>
          </div>
          <div className="profile-row">
            <div className="avatar">ID</div>
            <div className="profile-copy"><strong>Design team</strong><span>Local environment</span></div>
            <MoreHorizontal size={17} className="muted"/>
          </div>
        </div>
      </aside>

      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close menu"/>}

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={19}/></button>
            <div className="breadcrumbs"><span>Institutional Digital</span><ChevronRight size={13}/><strong>{current.title}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="searchbox"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search components..." /><kbd>⌘ K</kbd></label>
            <span className="topbar-divider"/>
            <button className="icon-btn" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label="Toggle theme">{theme === "light" ? <Moon size={17}/> : <Sun size={17}/>}</button>
            <button className="icon-btn" onClick={() => notify("All systems operational")} aria-label="System status"><Activity size={17}/></button>
            <div className="top-avatar">DS</div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot"/>{current.eyebrow}</div>
              <h1>{current.title}</h1>
              <p>{current.subtitle}</p>
            </div>
            <div className="heading-actions">
              <span className="version-pill"><span className="status-dot"/> Stable · v1.0.0</span>
              <button className="btn btn-secondary btn-sm" onClick={() => notify("Documentation link copied")}><Copy size={14}/> Share</button>
            </div>
          </div>

          {search.trim() && <div className="search-result-note">Showing local reference context for <strong>“{search}”</strong>. Use the navigation to explore matching sections.</div>}

          {page === "overview" && <Overview navigate={navigate} />}
          {page === "foundations" && <Foundations />}
          {page === "components" && <Components notify={notify} />}
          {page === "patterns" && <Patterns />}
          {page === "developer" && <Developer notify={notify} activeTab={activeTab} setActiveTab={setActiveTab}/>}
          {page === "finance" && <Finance />}
          {page === "gaming" && <Gaming />}\n          {page === "instagram" && <Instagram />}
          {page === "guidelines" && <Guidelines />}
        </div>
        <footer className="footer"><span>INSTITUTIONAL DIGITAL SYSTEM</span><span>Design with precision. Build with consistency.</span><span>© 2026</span></footer>
      </main>
      {toast && <div className="toast"><Check size={16}/>{toast}</div>}
    </div>
  );
}

function SectionTitle({ kicker, title, desc, action }: { kicker?: string; title: string; desc?: string; action?: React.ReactNode }) {
  return <div className="section-title"><div>{kicker && <div className="section-kicker">{kicker}</div>}<h2>{title}</h2>{desc && <p>{desc}</p>}</div>{action}</div>;
}

function Overview({ navigate }: { navigate: (id: PageKey) => void }) {
  return <>
    <div className="hero-panel">
      <div className="hero-copy">
        <div className="hero-label"><Sparkles size={14}/> THE SHARED DESIGN LANGUAGE</div>
        <h2>One system.<br/><em>Four experiences.</em></h2>
        <p>Institutional Digital brings structure, clarity and precision to every product surface — from API platforms to financial workspaces, gaming environments and creator tools.</p>
        <div className="hero-actions"><button className="btn btn-beige" onClick={() => navigate("components")}>Explore components <ArrowUpRight size={15}/></button><button className="btn btn-outline-light" onClick={() => navigate("foundations")}>View foundations</button></div>
      </div>
      <div className="hero-graphic">
        <div className="graphic-orbit orbit-one"/><div className="graphic-orbit orbit-two"/>
        <div className="graphic-center"><div className="brand-mark large"><span></span><span></span><span></span></div><small>INSTITUTIONAL<br/>DIGITAL</small></div>
        <div className="graphic-node node-a"><Code2 size={17}/><span>Developer</span></div>
        <div className="graphic-node node-b"><WalletCards size={17}/><span>Finance</span></div>
        <div className="graphic-node node-c"><Gamepad2 size={17}/><span>Gaming</span></div>
      </div>
      <div className="hero-index">01 — 03</div>
    </div>
    <div className="stat-strip">
      <div><strong>04</strong><span>Experience domains</span></div><div><strong>24<span>+</span></strong><span>Core UI components planned</span></div><div><strong>02</strong><span>Color themes</span></div><div><strong>04px</strong><span>Base spacing unit</span></div>
    </div>
    <SectionTitle kicker="SYSTEM ARCHITECTURE" title="A consistent foundation, purpose-built experiences" desc="Shared primitives and components keep every interface coherent. Domain-specific patterns give each product its own utility."/>
    <div className="experience-grid">
      <ExperienceCard icon={<Code2 size={19}/>} index="01" title="Developer portal" label="PRIMARY EXPERIENCE" desc="API discovery, documentation, credentials, usage analytics and integration workflows." tags={["API reference","Developer tools","Usage"]} onClick={() => navigate("developer")} tone="navy"/>
      <ExperienceCard icon={<WalletCards size={19}/>} index="02" title="Finance" label="REFERENCE EXPERIENCE" desc="Market data, portfolio visibility, transaction records and analytical workspaces." tags={["Markets","Portfolio","Data tables"]} onClick={() => navigate("finance")} tone="green"/>
      <ExperienceCard icon={<Gamepad2 size={19}/>} index="03" title="Gaming" label="REFERENCE EXPERIENCE" desc="Player profiles, rankings, performance metrics and progression systems." tags={["Player data","Leaderboards","Stats"]} onClick={() => navigate("gaming")} tone="beige"/>\n      <ExperienceCard icon={<Camera size={19}/>} index="04" title="Instagram" label="CREATOR EXPERIENCE" desc="Content planning, publishing workflows, audience insights and post performance." tags={["Publishing","Audience","Insights"]} onClick={() => navigate("instagram")} tone="navy"/>
    </div>
    <SectionTitle kicker="DESIGN PRINCIPLES" title="Institutional by nature. Digital by design."/>
    <div className="principle-grid">
      <Principle icon={<Grid2X2/>} title="Structured" desc="Clear grids, precise alignment and deliberate information hierarchy."/>
      <Principle icon={<ShieldCheck/>} title="Trustworthy" desc="Restrained color, explicit states and predictable interactions."/>
      <Principle icon={<Zap/>} title="Efficient" desc="Balanced density designed for repeated, task-focused use."/>
      <Principle icon={<Layers3/>} title="Composable" desc="Reusable components that scale across products and teams."/>
    </div>
  </>;
}

function ExperienceCard({ icon, index, title, label, desc, tags, onClick, tone }: any) {
  return <button className={`experience-card tone-${tone}`} onClick={onClick}><div className="exp-card-top"><div className="exp-icon">{icon}</div><span>{index}</span></div><div className="exp-label">{label}</div><h3>{title}</h3><p>{desc}</p><div className="tag-row">{tags.map((t: string) => <span key={t}>{t}</span>)}</div><div className="exp-link">Explore experience <ArrowUpRight size={15}/></div></button>;
}
function Principle({ icon, title, desc }: any) { return <div className="principle"><div className="principle-icon">{icon}</div><div><h3>{title}</h3><p>{desc}</p></div></div>; }

function Foundations() {
  const colors = [{name:"Institutional Navy",hex:"#233746",role:"Primary structure"},{name:"Heritage Beige",hex:"#D8C6A5",role:"Signature accent"},{name:"Institutional Green",hex:"#244638",role:"Secondary identity"},{name:"Neutral 50",hex:"#FAF8F3",role:"Surface"},{name:"Neutral 900",hex:"#202A30",role:"Deep text"}];
  const spacing = [4,8,12,16,20,24,32,40,48,64];
  return <>
    <SectionTitle kicker="01 / COLOR" title="A restrained, functional palette" desc="Brand colors establish identity. Semantic tokens communicate purpose and state."/>
    <div className="color-grid">{colors.map(c => <div className="color-card" key={c.name}><div className="color-swatch" style={{background:c.hex}}/><div className="color-meta"><strong>{c.name}</strong><span>{c.hex}</span><small>{c.role}</small></div></div>)}</div>
    <div className="two-col-section">
      <div className="surface-card"><SectionTitle kicker="SEMANTIC COLORS" title="Status and feedback"/><div className="semantic-list"><div><i className="semantic-dot success"/>Success <code>#345C49</code></div><div><i className="semantic-dot warning"/>Warning <code>#927A55</code></div><div><i className="semantic-dot danger"/>Danger <code>#963F3B</code></div><div><i className="semantic-dot info"/>Information <code>#456577</code></div></div></div>
      <div className="surface-card"><SectionTitle kicker="THEMES" title="Light & dark"/><div className="theme-preview"><div className="theme-sample light-sample"><span>LIGHT</span><b>Surface / 01</b><small>Institutional Navy</small></div><div className="theme-sample dark-sample"><span>DARK</span><b>Surface / 01</b><small>Heritage Beige</small></div></div></div>
    </div>
    <SectionTitle kicker="02 / TYPOGRAPHY" title="Clear hierarchy, technical precision" desc="Inter for interface text. IBM Plex Mono for data, identifiers and technical values."/>
    <div className="type-specimen">
      <div className="type-row"><span>DISPLAY / 40</span><strong className="type-display">Institutional clarity.</strong><code>40 / 48 · 600</code></div>
      <div className="type-row"><span>HEADING 1 / 32</span><strong className="type-h1">Developer workspace</strong><code>32 / 40 · 600</code></div>
      <div className="type-row"><span>HEADING 2 / 24</span><strong className="type-h2">Component reference</strong><code>24 / 32 · 600</code></div>
      <div className="type-row"><span>BODY / 14</span><p>Purposeful interfaces make complex information easier to navigate and understand.</p><code>14 / 20 · 400</code></div>
      <div className="type-row"><span>MONO / 14</span><strong className="mono-sample">API_KEY_7F3A92 · € 2,481,590.00</strong><code>14 / 20 · 500</code></div>
    </div>
    <SectionTitle kicker="03 / SPACING" title="A 4px spatial system" desc="Balanced density: consistent rhythm without unnecessary whitespace."/>
    <div className="spacing-card">{spacing.map((n) => <div className="space-row" key={n}><code>{n}px</code><div className="space-track"><span style={{width:`${n*2}px`}}/></div><small>{n/4} units</small></div>)}</div>
    <SectionTitle kicker="04 / GEOMETRY" title="Square, precise, deliberate"/>
    <div className="geometry-grid"><div><div className="geometry-square"/><strong>0px radius</strong><span>Right-angle geometry</span></div><div><div className="geometry-border"/><strong>1px border</strong><span>Quiet separation</span></div><div><div className="geometry-shadow"/><strong>No default shadow</strong><span>Surface hierarchy</span></div><div><div className="geometry-gridmark"><span/><span/><span/><span/></div><strong>12-column grid</strong><span>Responsive structure</span></div></div>
  </>;
}

function Components({ notify }: { notify: (s:string)=>void }) {
  const [input, setInput] = useState("developer@institutional.digital");
  const [select, setSelect] = useState("Production");
  const [tab, setTab] = useState("Overview");
  const [checked, setChecked] = useState(true);
  const [toggle, setToggle] = useState(true);
  const [sort, setSort] = useState<"asc"|"desc">("asc");
  const rows = useMemo(() => {
    const data = [{name:"Market data API",status:"Operational",calls:"1,284,902",latency:"42 ms"},{name:"Identity service",status:"Operational",calls:"482,109",latency:"18 ms"},{name:"Order gateway",status:"Degraded",calls:"91,442",latency:"126 ms"},{name:"Reporting API",status:"Operational",calls:"64,018",latency:"34 ms"}];
    return data.sort((a,b)=>sort==="asc"?a.name.localeCompare(b.name):b.name.localeCompare(a.name));
  },[sort]);
  return <>
    <div className="component-toolbar"><div><span className="live-dot"/> Interactive playground</div><span>CORE UI · 06 PRIMITIVES</span></div>
    <SectionTitle kicker="01 / ACTIONS" title="Buttons" desc="Use primary for the most important action. Keep secondary actions visually quieter."/>
    <div className="showcase-card"><div className="showcase-head"><div><strong>Button variants</strong><span>Default · Hover · Disabled</span></div><code>Button</code></div><div className="showcase-body"><div className="button-line"><button className="btn btn-primary" onClick={()=>notify("Primary action triggered")}>Primary action <ArrowUpRight size={14}/></button><button className="btn btn-secondary" onClick={()=>notify("Secondary action triggered")}>Secondary</button><button className="btn btn-ghost" onClick={()=>notify("Ghost action triggered")}>Ghost action</button><button className="btn btn-danger" onClick={()=>notify("Danger action triggered")}>Delete item</button><button className="btn btn-primary" disabled>Disabled</button></div><div className="button-line"><button className="btn btn-primary btn-sm">Small / 36px</button><button className="btn btn-primary">Medium / 44px</button><button className="btn btn-primary btn-lg">Large / 48px</button></div></div><CodeSnippet code={'<Button variant="primary" size="md">\\n  Create API key\\n</Button>'} onCopy={()=>notify("Code snippet copied")}/></div>
    <SectionTitle kicker="02 / FORMS" title="Form controls" desc="Labels, hints and validation messages are part of the component contract."/>
    <div className="showcase-card"><div className="showcase-head"><div><strong>Input fields</strong><span>Default · Focus · Error · Disabled</span></div><code>Input</code></div><div className="form-demo-grid"><label className="field"><span>Email address <b>*</b></span><input value={input} onChange={e=>setInput(e.target.value)}/><small>Used for account notifications.</small></label><label className="field"><span>Environment</span><select value={select} onChange={e=>setSelect(e.target.value)}><option>Production</option><option>Sandbox</option><option>Development</option></select><small>Choose the target environment.</small></label><label className="field"><span>API secret</span><input className="input-error" value="id_live_xxxxxxxxx" readOnly/><small className="error-text">This key is masked for security.</small></label><label className="field"><span>Organization</span><input value="Institutional Digital" disabled/><small>Read-only field.</small></label></div><div className="form-options"><label className="check-control"><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/><span className="fake-check"><Check size={12}/></span>Enable usage notifications</label><label className="switch-control"><input type="checkbox" checked={toggle} onChange={e=>setToggle(e.target.checked)}/><span className="switch-track"/><span>Webhook delivery</span></label></div></div>
    <SectionTitle kicker="03 / INFORMATION" title="Badges and status"/>
    <div className="showcase-card"><div className="showcase-head"><div><strong>Status badges</strong><span>Use concise labels with explicit meaning.</span></div><code>Badge</code></div><div className="showcase-body"><div className="badge-line"><span className="badge badge-neutral">Draft</span><span className="badge badge-success">Operational</span><span className="badge badge-warning">Degraded</span><span className="badge badge-danger">Failed</span><span className="badge badge-info">Information</span></div></div></div>
    <SectionTitle kicker="04 / NAVIGATION" title="Tabs"/>
    <div className="showcase-card"><div className="tabs">{["Overview","Credentials","Usage","Logs"].map(t=><button key={t} className={tab===t?"selected":""} onClick={()=>setTab(t)}>{t}</button>)}</div><div className="tab-content"><strong>{tab}</strong><p>{tab==="Overview"?"A concise summary of the selected resource and its current state.":`${tab} information and controls for this resource.`}</p></div></div>
    <SectionTitle kicker="05 / DATA DISPLAY" title="Data table" desc="Right-aligned numeric values, clear status and restrained row separators."/>
    <div className="table-card"><div className="table-head"><div><strong>Service health</strong><span>4 services · Updated just now</span></div><button className="btn btn-secondary btn-sm" onClick={()=>setSort(sort==="asc"?"desc":"asc")}>Sort name <ArrowDown size={13}/></button></div><div className="table-wrap"><table><thead><tr><th><button onClick={()=>setSort(sort==="asc"?"desc":"asc")}>SERVICE <ArrowDown size={11}/></button></th><th>STATUS</th><th className="numeric">API CALLS</th><th className="numeric">LATENCY</th></tr></thead><tbody>{rows.map(r=><tr key={r.name}><td className="table-primary">{r.name}</td><td><span className={`badge ${r.status==="Operational"?"badge-success":"badge-warning"}`}>{r.status}</span></td><td className="numeric mono">{r.calls}</td><td className="numeric mono">{r.latency}</td></tr>)}</tbody></table></div><div className="table-foot"><span>Showing 1–4 of 4 results</span><span>Rows per page: 10</span></div></div>
    <SectionTitle kicker="06 / CONTAINERS" title="Cards and panels"/>
    <div className="card-demo-grid"><div className="demo-card"><div className="demo-card-head"><span>API REQUESTS</span><MoreHorizontal size={16}/></div><strong className="demo-number">1,842,390</strong><div className="demo-foot"><span className="positive">↗ 12.8%</span><small>vs previous 30 days</small></div></div><div className="demo-card dark-demo"><div className="demo-card-head"><span>ACCOUNT STATUS</span><ShieldCheck size={16}/></div><strong className="demo-number">Verified</strong><div className="demo-foot"><span className="dark-status">● All checks passed</span></div></div></div>
  </>;
}
function CodeSnippet({code,onCopy}:{code:string;onCopy:()=>void}) { return <div className="code-snippet"><pre>{code}</pre><button onClick={onCopy} aria-label="Copy code"><Copy size={14}/></button></div>; }

function Patterns() {
  return <>
    <SectionTitle kicker="COMPOSITION / 01" title="Application shell" desc="A persistent navigation frame with a focused content canvas."/>
    <div className="pattern-window"><div className="pattern-sidebar"><div className="mini-brand"><span/> INSTITUTIONAL</div><div className="mini-nav active">Overview</div><div className="mini-nav">API products</div><div className="mini-nav">Credentials</div><div className="mini-nav">Usage</div></div><div className="pattern-main"><div className="pattern-top"><span>Developer portal / Overview</span><span className="mini-avatar">DS</span></div><div className="pattern-content"><span className="mini-kicker">WORKSPACE</span><h3>Good morning, Alex.</h3><p>Here's what's happening across your workspace.</p><div className="mini-metrics"><div><small>API REQUESTS</small><b>1.84M</b></div><div><small>ACTIVE KEYS</small><b>08</b></div><div><small>SUCCESS RATE</small><b>99.98%</b></div></div><div className="mini-chart"><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/><div/></div></div></div></div>
    <SectionTitle kicker="COMPOSITION / 02" title="Page header and action hierarchy"/>
    <div className="pageheader-demo"><div><span className="mini-kicker">API MANAGEMENT / CREDENTIALS</span><h3>API credentials</h3><p>Manage keys and access permissions for your applications.</p></div><button className="btn btn-primary btn-sm">Create new key <span>＋</span></button></div>
    <SectionTitle kicker="COMPOSITION / 03" title="Filter bar"/>
    <div className="filter-demo"><div className="filter-search"><Search size={15}/> <span>Search transactions...</span></div><button className="filter-chip">All statuses <ChevronDown size={13}/></button><button className="filter-chip">Last 30 days <ChevronDown size={13}/></button><button className="filter-chip">More filters <Settings2 size={13}/></button><button className="filter-reset">Reset</button></div>
    <SectionTitle kicker="COMPOSITION / 04" title="Empty state"/>
    <div className="empty-demo"><div className="empty-icon"><Database size={24}/></div><h3>No API keys yet</h3><p>Create your first key to start making authenticated requests.</p><button className="btn btn-primary btn-sm">Create API key</button></div>
  </>;
}

function Developer({ notify, activeTab, setActiveTab }: { notify:(s:string)=>void; activeTab:string; setActiveTab:(s:string)=>void }) {
  const [endpoint,setEndpoint] = useState("GET");
  const [copied,setCopied] = useState(false);
  return <>
    <div className="dev-banner"><div><div className="hero-label"><Terminal size={14}/> DEVELOPER WORKSPACE</div><h2>Build with confidence.</h2><p>Everything you need to integrate, test and monitor your applications.</p><div className="dev-banner-actions"><button className="btn btn-beige" onClick={()=>notify("API reference opened in demo")}>Explore API reference <ArrowUpRight size={14}/></button><button className="btn btn-outline-light" onClick={()=>notify("Quickstart guide selected")}>Quickstart guide</button></div></div><div className="dev-code-art"><div className="code-art-top"><span/><span/><span/> <small>request.ts</small></div><pre><span className="code-purple">const</span> client = <span className="code-blue">new</span> APIClient(&#123;{"\n"}  apiKey: <span className="code-green">"id_live_••••••"</span>,{"\n"}  environment: <span className="code-green">"production"</span>{"\n"}&#125;);{"\n\n"}<span className="code-purple">const</span> response = <span className="code-blue">await</span>{"\n"}client.<span className="code-yellow">get</span>(<span className="code-green">"/v1/accounts"</span>);</pre></div></div>
    <div className="dev-metrics"><Metric label="API REQUESTS" value="1.84M" change="+12.8%"/> <Metric label="SUCCESS RATE" value="99.98%" change="+0.02%"/> <Metric label="AVG. LATENCY" value="42 ms" change="−8 ms"/> <Metric label="ACTIVE API KEYS" value="08" change="2 environments"/></div>
    <div className="dev-two-col"><div className="panel"><div className="panel-heading"><div><span className="section-kicker">GET STARTED</span><h3>Quickstart guides</h3></div><button className="text-action" onClick={()=>notify("All guides selected")}>View all <ArrowUpRight size={13}/></button></div>{[{icon:<FileCode2/>,name:"Make your first API call",detail:"Authentication · 5 min"},{icon:<ShieldCheck/>,name:"Set up authentication",detail:"API keys · 4 min"},{icon:<Activity/>,name:"Monitor API usage",detail:"Analytics · 6 min"}].map((x:any)=><div className="guide-row" key={x.name}><div className="guide-icon">{x.icon}</div><div><strong>{x.name}</strong><small>{x.detail}</small></div><ChevronRight size={16}/></div>)}</div>
      <div className="panel"><div className="panel-heading"><div><span className="section-kicker">API STATUS</span><h3>Service health</h3></div><span className="badge badge-success">All operational</span></div>{["Core API","Authentication","Market data","Webhooks"].map((x,i)=><div className="health-row" key={x}><span>{x}</span><div className="health-track"><span style={{width:["98%","100%","94%","100%"][i]}}/></div><b>{["Operational","Operational","Operational","Operational"][i]}</b></div>)}</div></div>
    <SectionTitle kicker="API EXPLORER" title="Try an endpoint" desc="Interactive reference panel — example request and response payload."/>
    <div className="api-explorer"><div className="api-request"><div className="api-explorer-head"><strong>Request builder</strong><span className="badge badge-info">Sandbox</span></div><div className="endpoint-line"><select value={endpoint} onChange={e=>setEndpoint(e.target.value)}><option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option></select><code>/v1/accounts</code></div><div className="request-field"><label>Base URL</label><div>https://api.institutional.digital</div></div><div className="request-field"><label>Authorization</label><div>Bearer id_test_••••••••••••</div></div><button className="btn btn-primary run-btn" onClick={()=>notify(`${endpoint} request sent · 200 OK`)}><Zap size={14}/> Send request</button></div><div className="api-response"><div className="api-explorer-head"><strong>Response</strong><span className="response-code">200 OK · 84 ms</span></div><pre>{`{
  "data": {
    "accounts": [
      {
        "id": "acc_8f31a2",
        "name": "Primary account",
        "currency": "EUR",
        "status": "active"
      }
    ]
  },
  "meta": {
    "request_id": "req_92bd71"
  }
}`}</pre><button className="copy-response" onClick={()=>{setCopied(true);notify("Response copied");}}><Copy size={13}/>{copied?"Copied":"Copy response"}</button></div></div>
    <SectionTitle kicker="RECENT ACTIVITY" title="Workspace activity"/>
    <div className="activity-table"><div className="activity-row activity-header"><span>EVENT</span><span>RESOURCE</span><span>TIME</span><span>STATUS</span></div>{[{event:"API request completed",resource:"GET /v1/accounts",time:"10:42:18",status:"Success"},{event:"API key created",resource:"Production key",time:"09:18:42",status:"Success"},{event:"Webhook delivery retried",resource:"wh_83a1f2",time:"Yesterday",status:"Retried"}].map(r=><div className="activity-row" key={r.event}><strong>{r.event}</strong><code>{r.resource}</code><span>{r.time}</span><span className={`badge ${r.status==="Retried"?"badge-warning":"badge-success"}`}>{r.status}</span></div>)}</div>
  </>;
}
function Metric({label,value,change}:any){return <div className="dev-metric"><span>{label}</span><strong>{value}</strong><small><i/> {change}</small></div>}

function Finance() {
  const [period,setPeriod] = useState("1M");
  return <>
    <div className="experience-banner finance-banner"><div><div className="hero-label"><WalletCards size={14}/> FINANCIAL WORKSPACE</div><h2>Market intelligence.<br/><em>In clear focus.</em></h2><p>A reference layout for portfolio monitoring, market data and transaction workflows.</p></div><div className="banner-side-stat"><span>PORTFOLIO VALUE</span><strong>€ 2,481,590</strong><small className="positive">↗ 4.82% <i>vs previous period</i></small></div></div>
    <div className="dev-metrics"><Metric label="NET ASSET VALUE" value="€ 2.48M" change="+4.82%"/> <Metric label="DAILY P&L" value="+€ 18,420" change="+0.74%"/> <Metric label="OPEN POSITIONS" value="128" change="12 markets"/> <Metric label="CASH BALANCE" value="€ 482K" change="19.4% allocation"/></div>
    <div className="finance-layout"><div className="panel chart-panel"><div className="panel-heading"><div><span className="section-kicker">PORTFOLIO PERFORMANCE</span><h3>Portfolio value</h3></div><div className="segmented">{["1W","1M","3M","1Y","ALL"].map(p=><button className={period===p?"active":""} onClick={()=>setPeriod(p)} key={p}>{p}</button>)}</div></div><div className="chart-value"><strong>€ 2,481,590</strong><span className="positive">↗ 4.82%</span></div><div className="chart-visual"><div className="chart-ylabels"><span>2.5M</span><span>2.3M</span><span>2.1M</span><span>1.9M</span></div><svg viewBox="0 0 720 210" preserveAspectRatio="none" role="img" aria-label="Illustrative portfolio performance chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8FB39D" stopOpacity=".25"/><stop offset="100%" stopColor="#8FB39D" stopOpacity="0"/></linearGradient></defs><path d="M0 166 C30 156 42 160 65 145 S110 152 135 126 S176 137 204 111 S245 120 270 103 S315 112 344 86 S390 104 420 75 S460 83 490 65 S530 76 560 53 S602 69 630 36 S675 48 720 18 L720 210 L0 210Z" fill="url(#chartFill)"/><path d="M0 166 C30 156 42 160 65 145 S110 152 135 126 S176 137 204 111 S245 120 270 103 S315 112 344 86 S390 104 420 75 S460 83 490 65 S530 76 560 53 S602 69 630 36 S675 48 720 18" fill="none" stroke="#48785F" strokeWidth="2.5"/></svg><div className="chart-xlabels"><span>01 {period==="1W"?"Mon":"Nov"}</span><span>07</span><span>14</span><span>21</span><span>28</span></div></div></div>
      <div className="panel allocation-panel"><div className="panel-heading"><div><span className="section-kicker">ASSET ALLOCATION</span><h3>By asset class</h3></div><MoreHorizontal size={17}/></div><div className="donut-wrap"><div className="donut"><div><strong>100%</strong><small>Allocation</small></div></div></div><div className="allocation-legend"><div><i className="legend-a"/>Equities <b>48%</b></div><div><i className="legend-b"/>Fixed income <b>32%</b></div><div><i className="legend-c"/>Alternatives <b>12%</b></div><div><i className="legend-d"/>Cash <b>8%</b></div></div></div></div>
    <SectionTitle kicker="MARKET DATA" title="Watchlist"/>
    <div className="activity-table"><div className="activity-row market-header"><span>INSTRUMENT</span><span>LAST PRICE</span><span>CHANGE</span><span>MARKET</span></div>{[{name:"Euro Stoxx 50",ticker:"SX5E",price:"4,982.40",change:"+0.84%",pos:true,market:"EU"},{name:"DAX Index",ticker:"DAX",price:"18,492.10",change:"+0.42%",pos:true,market:"DE"},{name:"EUR / USD",ticker:"EURUSD",price:"1.0842",change:"−0.12%",pos:false,market:"FX"},{name:"Bund 10Y",ticker:"DE10Y",price:"2.412%",change:"+0.03%",pos:true,market:"RATES"}].map(r=><div className="activity-row market-row" key={r.ticker}><div><strong>{r.name}</strong><small>{r.ticker}</small></div><code>{r.price}</code><span className={r.pos?"positive":"negative"}>{r.change}</span><span className="market-tag">{r.market}</span></div>)}</div>
    <div className="demo-disclaimer"><CircleHelp size={14}/> Illustrative market data for design-system demonstration only. Not connected to a live market feed.</div>
  </>;
}

function Gaming() {
  const [leaderTab,setLeaderTab] = useState("Global");
  return <>
    <div className="experience-banner gaming-banner"><div><div className="hero-label"><Gamepad2 size={14}/> COMPETITIVE INTELLIGENCE</div><h2>Performance is<br/><em>a discipline.</em></h2><p>A premium gaming reference experience focused on progression, competition and player insights.</p></div><div className="player-card"><div className="player-avatar">NX</div><div><span>FEATURED PLAYER</span><strong>NEXUS_01</strong><small>Elite division · Level 84</small></div><div className="player-rank">#04</div></div></div>
    <div className="dev-metrics"><Metric label="RANKED RATING" value="2,840" change="+124 this season"/> <Metric label="WIN RATE" value="68.4%" change="+3.2%"/> <Metric label="MATCHES PLAYED" value="1,284" change="Season 08"/> <Metric label="GLOBAL RANK" value="# 04" change="Top 0.1%"/></div>
    <div className="gaming-layout"><div className="panel leaderboard-panel"><div className="panel-heading"><div><span className="section-kicker">COMPETITIVE RANKING</span><h3>Leaderboard</h3></div><div className="segmented">{["Global","Friends"].map(t=><button key={t} className={leaderTab===t?"active":""} onClick={()=>setLeaderTab(t)}>{t}</button>)}</div></div><div className="leader-list">{(leaderTab==="Global"?[["01","VOLTEX","3,120","98%"],["02","ARCADIA","2,960","94%"],["03","KAIROS","2,910","91%"],["04","NEXUS_01","2,840","88%"],["05","MIRAGE","2,790","86%"]]:[["01","NEXUS_01","2,840","88%"],["02","ORBITAL","2,620","82%"],["03","SPECTRE","2,540","79%"]]).map((r:any)=><div className={`leader-row ${r[1]==="NEXUS_01"?"current-player":""}`} key={r[1]}><span className="rank-num">{r[0]}</span><div className="leader-avatar">{r[1].slice(0,2)}</div><strong>{r[1]}</strong><code>{r[2]}</code><span className="leader-progress"><i style={{width:r[3]}}/></span></div>)}</div></div>
      <div className="panel progression-panel"><div className="panel-heading"><div><span className="section-kicker">PLAYER PROGRESSION</span><h3>Season 08</h3></div><span className="badge badge-success">Active</span></div><div className="level-block"><div className="level-number">84</div><div><strong>Elite operative</strong><span>Level 85 · 8,420 / 10,000 XP</span></div></div><div className="progress-track"><span style={{width:"84%"}}/></div><div className="progress-labels"><span>8,420 XP</span><span>10,000 XP</span></div><div className="achievement-list"><div><span className="achievement-icon"><ShieldCheck size={16}/></span><div><strong>Perfect execution</strong><small>10 wins without a loss</small></div><Check size={15}/></div><div><span className="achievement-icon"><Zap size={16}/></span><div><strong>Momentum</strong><small>5 consecutive victories</small></div><Check size={15}/></div></div></div></div>
    <SectionTitle kicker="MATCH ANALYTICS" title="Recent performance"/>
    <div className="activity-table"><div className="activity-row game-header"><span>MODE</span><span>RESULT</span><span>K / D / A</span><span>RATING</span></div>{[{mode:"Ranked · Control",map:"Sector 09",result:"Victory",kda:"24 / 8 / 12",rating:"+28"},{mode:"Ranked · Elimination",map:"The Foundry",result:"Victory",kda:"18 / 6 / 4",rating:"+22"},{mode:"Ranked · Control",map:"Meridian",result:"Defeat",kda:"14 / 11 / 7",rating:"−12"}].map(r=><div className="activity-row game-row" key={r.map}><div><strong>{r.mode}</strong><small>{r.map}</small></div><span className={`badge ${r.result==="Victory"?"badge-success":"badge-danger"}`}>{r.result}</span><code>{r.kda}</code><span className={r.rating.startsWith("+")?"positive":"negative"}>{r.rating}</span></div>)}</div>
    <div className="demo-disclaimer"><CircleHelp size={14}/> Fictional player profiles, rankings and match statistics. No game service is connected.</div>
  </>;
}

function Instagram() {
  const [contentTab,setContentTab] = useState("Published");
  const [range,setRange] = useState("30D");
  const posts = [
    {type:"REEL",title:"Studio notes · 00:24",reach:"24.8K",engagement:"8.6%",date:"Today · 09:14",tone:"post-one"},
    {type:"CAROUSEL",title:"A study in material",reach:"18.2K",engagement:"6.2%",date:"Yesterday · 17:40",tone:"post-two"},
    {type:"PHOTO",title:"Objects & light",reach:"12.6K",engagement:"5.9%",date:"Dec 18 · 12:05",tone:"post-three"},
    {type:"REEL",title:"Process / chapter 04",reach:"31.4K",engagement:"9.1%",date:"Dec 16 · 18:22",tone:"post-four"}
  ];
  return <>
    <div className="experience-banner instagram-banner">
      <div><div className="hero-label"><Camera size={14}/> CREATOR STUDIO</div><h2>Make it matter.<br/><em>Measure what moves.</em></h2><p>A social publishing workspace bringing content operations, community signals and performance insights into one clear view.</p></div>
      <div className="creator-profile"><div className="creator-avatar">ST</div><div className="creator-details"><span>CREATOR ACCOUNT</span><strong>@studio.objects</strong><small>Design · Visual culture · 128 posts</small></div><span className="creator-verified"><Check size={13}/></span></div>
    </div>
    <div className="dev-metrics">
      <Metric label="FOLLOWERS" value="48.2K" change="+8.4% this month"/>
      <Metric label="REACH" value="186.4K" change="+12.8% vs prior period"/>
      <Metric label="ENGAGEMENT RATE" value="6.8%" change="+0.6 pts"/>
      <Metric label="CONTENT PUBLISHED" value="24" change="This month"/>
    </div>
    <div className="instagram-layout">
      <div className="panel creator-performance">
        <div className="panel-heading"><div><span className="section-kicker">ACCOUNT PERFORMANCE</span><h3>Audience growth</h3></div><div className="segmented">{["7D","30D","90D"].map(p=><button key={p} className={range===p?"active":""} onClick={()=>setRange(p)}>{p}</button>)}</div></div>
        <div className="chart-value"><strong>+3,742</strong><span className="positive">↗ 8.4%</span></div>
        <div className="audience-chart"><div className="audience-y"><span>50K</span><span>45K</span><span>40K</span><span>35K</span></div><svg viewBox="0 0 720 190" preserveAspectRatio="none" role="img" aria-label="Illustrative audience growth chart"><path className="audience-fill" d="M0 158 C45 150 62 151 100 139 S158 143 190 120 S245 128 280 106 S335 113 370 91 S425 99 460 72 S520 84 555 55 S620 61 660 33 S690 38 720 18 L720 190 L0 190Z"/><path className="audience-line" d="M0 158 C45 150 62 151 100 139 S158 143 190 120 S245 128 280 106 S335 113 370 91 S425 99 460 72 S520 84 555 55 S620 61 660 33 S690 38 720 18"/></svg><div className="chart-xlabels"><span>01</span><span>07</span><span>14</span><span>21</span><span>30</span></div></div>
      </div>
      <div className="panel audience-panel"><div className="panel-heading"><div><span className="section-kicker">COMMUNITY</span><h3>Audience snapshot</h3></div><Users size={17}/></div><div className="audience-total"><strong>48,216</strong><span>Total followers</span></div><div className="audience-split"><div><span>Top location</span><strong>Berlin, DE</strong></div><div><span>Most active</span><strong>18:00–21:00</strong></div><div><span>Core age group</span><strong>25–34</strong></div></div><div className="audience-note">Audience insights are illustrative and intended to demonstrate the interface pattern.</div></div>
    </div>
    <SectionTitle kicker="CONTENT MANAGEMENT" title="Recent content" desc="Review publishing status and compare post-level performance." action={<div className="segmented">{["Published","Scheduled"].map(t=><button key={t} className={contentTab===t?"active":""} onClick={()=>setContentTab(t)}>{t}</button>)}</div>}/>
    <div className="content-grid">{(contentTab==="Published"?posts:posts.slice(0,2).map((p,i)=>({...p,type:"SCHEDULED",date:i===0?"Today · 18:30":"Tomorrow · 12:00"}))).map(p=><div className="content-post" key={p.title}><div className={`post-art ${p.tone}`}><span>{p.type}</span><strong>{p.title}</strong></div><div className="post-meta"><strong>{p.title}</strong><small>{p.date}</small><div><span><Activity size={12}/>{p.reach} reach</span><span>{p.engagement} engagement</span></div></div></div>)}</div>
    <div className="demo-disclaimer"><CircleHelp size={14}/> Illustrative creator account, audience metrics and content records. No Instagram account is connected.</div>\n    <SectionTitle kicker="VISUAL CONTENT / PROFILE GRID" title="The visual feed" desc="A dense, edge-to-edge gallery inspired by Instagram’s three-column profile layout."/>
    <div className="instagram-gallery" aria-label="Gallery of nine visual posts">
      {[
        ["https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=85","Interior still life"],
        ["https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=85","Fashion editorial"],
        ["https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=85","Floral composition"],
        ["https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=800&q=85","Architectural detail"],
        ["https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=85","Landscape study"],
        ["https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=85&sat=-35","Material study"],
        ["https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=85","Creative process"],
        ["https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=85","Object styling"],
        ["https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=85&hue=25","Studio atmosphere"]
      ].map(([src,alt],i)=><div className="instagram-gallery-item" key={alt+i}><img src={src} alt={alt} loading="lazy"/><div className="gallery-hover"><strong>{alt}</strong><span>♡ {["2,481","1,906","3,214","1,248","4,802","1,672","2,094","3,108","1,856"][i]}</span></div></div>)}
    </div>
    <div className="gallery-caption"><span>3 × 3 PROFILE GRID</span><span>9 POSTS · VISUAL-FIRST DENSITY</span></div>

  </>;
}

function Guidelines() {
  return <>
    <SectionTitle kicker="FOUNDATIONAL PRINCIPLES" title="Design with intent" desc="A small set of principles keeps the system coherent as products and teams scale."/>
    <div className="guideline-list">{[{n:"01",title:"Use semantic tokens",desc:"Reference surface, text, border and action tokens instead of hard-coded palette values. Components should adapt to Light and Dark themes without custom overrides."},{n:"02",title:"Make hierarchy explicit",desc:"One primary action per region. Use typography, spacing and alignment to communicate priority before adding color or decoration."},{n:"03",title:"Design for real data",desc:"Support long labels, empty values, loading states, large numbers and dense datasets. Avoid layouts that only work with ideal sample content."},{n:"04",title:"Accessibility is part of the component",desc:"Provide keyboard operation, visible focus, meaningful labels, appropriate contrast and reduced-motion behavior. Never rely on color alone."},{n:"05",title:"Keep domain logic outside Core UI",desc:"Core components expose composable primitives. Finance, Gaming and Developer experiences own their domain-specific behavior and terminology."},{n:"06",title:"Prefer useful restraint",desc:"Avoid decorative gradients, excessive shadows, unnecessary rounded corners and motion without functional purpose."}].map(g=><div className="guideline-row" key={g.n}><span>{g.n}</span><div><h3>{g.title}</h3><p>{g.desc}</p></div><ChevronRight size={17}/></div>)}</div>
    <SectionTitle kicker="ACCESSIBILITY CHECKLIST" title="Before a component ships"/>
    <div className="checklist-grid"><div><Check size={15}/> Keyboard accessible</div><div><Check size={15}/> Visible focus state</div><div><Check size={15}/> Label and error association</div><div><Check size={15}/> WCAG AA contrast review</div><div><Check size={15}/> Reduced-motion support</div><div><Check size={15}/> Responsive behavior</div><div><Check size={15}/> Loading and empty states</div><div><Check size={15}/> Screen-reader semantics</div></div>
  </>;
}

export default App;
