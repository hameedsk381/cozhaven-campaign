import { useState, useEffect } from 'react';
import {
  BarChart3,
  Users,
  Send,
  Settings,
  MessageSquare,
  Plus,
  Upload,
  TrendingUp,
  Tag,
  RefreshCw,
  Zap,
  Phone,
  Search,
  CheckCircle2,
  Clock,
  ArrowRight,
  Heart,
  Star,
  ChevronDown,
  Filter,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
});

// --- COMPONENTS ---

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.02 }}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="card"
    style={{ position: 'relative', overflow: 'hidden' }}
  >
    <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: `${color}15`, filter: 'blur(20px)' }} />
    <div className="flex items-center justify-between" style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 10 }}>
      <div>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.875rem', marginBottom: '0.5rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{title}</p>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', letterSpacing: '-0.02em', background: `linear-gradient(135deg, white 0%, ${color} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{value}</h2>
        {trend && (
          <p style={{ fontSize: '0.75rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}>
            <TrendingUp size={12} /> {trend} this week
          </p>
        )}
      </div>
      <div style={{ backgroundColor: `${color}20`, padding: '1rem', borderRadius: '1rem', border: `1px solid ${color}40`, boxShadow: `0 4px 20px ${color}20` }}>
        <Icon size={28} color={color} />
      </div>
    </div>
  </motion.div>
);

const Sidebar = ({ activeTab, setActiveTab }: any) => (
  <aside className="sidebar">
    <div style={{ marginBottom: '3rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: '900', background: 'linear-gradient(to right, #8b5cf6, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0.15em' }}>
          COZHAVEN
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' }} />
          <p style={{ fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '0.25em', textTransform: 'uppercase' }}>System Active</p>
        </div>
      </motion.div>
    </div>
    <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {[
        { id: 'overview', icon: BarChart3, label: 'Intelligence' },
        { id: 'leads', icon: Users, label: 'Customers' },
        { id: 'products', icon: Tag, label: 'Product Lab' },
        { id: 'campaigns', icon: Zap, label: 'Sequences' },
        { id: 'messages', icon: MessageSquare, label: 'Conversations' },
        { id: 'settings', icon: Settings, label: 'Settings' },
      ].map((item, idx) => (
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.05 }}
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
          style={{ background: 'transparent', border: '1px solid transparent', cursor: 'pointer', textAlign: 'left', width: '100%', fontSize: '0.95rem' }}
        >
          <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} color={activeTab === item.id ? '#a78bfa' : 'currentColor'} />
          {item.label}
        </motion.button>
      ))}
    </nav>
  </aside>
);

// --- TABS ---

const Overview = ({ stats }: any) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="main-content">
    <div className="header">
      <div>
        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Overview</h2>
        <p style={{ color: 'var(--text-dim)' }}>Spring Campaign Performance & AI Intelligence</p>
      </div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button className="badge badge-success" style={{ border: 'none', cursor: 'default', padding: '0.75rem 1.5rem', fontSize: '0.85rem' }}>
          <RefreshCw size={14} className="animate-spin" style={{ marginRight: '0.5rem' }} /> Live Synced
        </button>
      </div>
    </div>

    <div className="stat-grid">
      <StatCard title="Total Audience" value={stats.total_leads || 0} icon={Users} color="#8b5cf6" trend="+12%" />
      <StatCard title="Delivered" value={stats.messages_delivered || 0} icon={Send} color="#10b981" />
      <StatCard title="Failures" value={stats.messages_failed || 0} icon={Zap} color="#f43f5e" />
      <StatCard title="Deliverability" value={`${(stats.success_rate || 0).toFixed(1)}%`} icon={TrendingUp} color="#3b82f6" />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', padding: '0 2.5rem', marginTop: '2.5rem' }}>
      <div className="card">
        <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '1.5rem', color: 'var(--text-dim)' }}>CAMPAIGN HEALTH</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <span>Reply Engagement</span>
              <span>{(stats.reply_rate || 0).toFixed(1)}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
              <div style={{ width: `${stats.reply_rate || 0}%`, height: '100%', background: '#8b5cf6', borderRadius: '4px' }} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <span>Success Rate</span>
              <span>{(stats.success_rate || 0).toFixed(1)}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
              <div style={{ width: `${stats.success_rate || 0}%`, height: '100%', background: '#10b981', borderRadius: '4px' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <Zap color="#eab308" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>AI Intelligence Breakdown</h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1.25rem' }}>
          {Object.entries(stats.intents || {}).length === 0 ? (
            <p style={{ color: 'var(--text-dim)' }}>Waiting for lead interactions...</p>
          ) : (
            Object.entries(stats.intents || {}).map(([intent, count]: any) => (
              <motion.div
                key={intent}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="card"
                style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.01)', textAlign: 'center', border: '1px solid rgba(255,255,255,0.03)' }}
              >
                <div style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '0.25rem', color: 'white' }}>{count}</div>
                <div style={{ textTransform: 'uppercase', fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '0.05em', fontWeight: 600 }}>
                  {intent.replace('_', ' ')}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  </motion.div>
);

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchLeads = async () => {
    try {
      const res = await api.get('/leads');
      setLeads(res.data);
    } catch (e) {
      console.error("Failed to fetch leads", e);
    }
  };

  useEffect(() => { fetchLeads(); }, []);

  const handleFileUpload = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);
    try {
      await api.post('/leads/import', formData);
      await fetchLeads();
    } catch (e) {
      alert("Import failed. Check CSV format.");
    } finally {
      setUploading(false);
    }
  };

  const filteredLeads = leads.filter((l: any) =>
    l.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.phone_number?.includes(searchTerm)
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="main-content">
      <div className="header">
        <div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Lead Database</h2>
          <p style={{ color: 'var(--text-dim)', marginTop: '0.5rem' }}>{filteredLeads.length} active opt-in profiles</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
            <input
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search leads..."
              style={{ padding: '0.75rem 1rem 0.75rem 2.5rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '0.75rem', color: 'white', width: '250px' }}
            />
          </div>
          <label className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', margin: 0 }}>
            <Upload size={18} />
            {uploading ? 'Processing...' : 'Merge CSV'}
            <input type="file" onChange={handleFileUpload} style={{ display: 'none' }} accept=".csv" />
          </label>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Customer Profile</th>
              <th>Contact Number</th>
              <th>Region</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.length === 0 && (
              <tr><td colSpan={4} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-dim)' }}>No leads found matching criteria.</td></tr>
            )}
            {filteredLeads.map((lead: any) => (
              <tr key={lead.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {lead.first_name?.charAt(0) || '?'}
                    </div>
                    <span style={{ fontWeight: 500 }}>{lead.first_name}</span>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-dim)' }}>
                    <Phone size={14} /> {lead.phone_number}
                  </div>
                </td>
                <td style={{ color: 'var(--text-dim)' }}>{lead.area || 'Mississauga'}</td>
                <td>
                  <span className="badge badge-success"><CheckCircle2 size={12} /> Active</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState('Spring Sale Launch');
  const [template, setTemplate] = useState('Hi {{FirstName}}, our Spring Sale starts today! Visit us for 50% off sofas! Store: 123 Budget St.');
  const [mediaUrl, setMediaUrl] = useState('');
  const [channel, setChannel] = useState('sms');

  const fetchCampaigns = async () => {
    try {
      const res = await api.get('/campaigns');
      setCampaigns(res.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchCampaigns(); }, []);

  const createCampaign = async () => {
    try {
      await api.post('/campaigns', { name, template, media_url: mediaUrl, channel, status: 'scheduled' });
      setShowNew(false);
      fetchCampaigns();
    } catch (e) { alert("Failed to create sequence"); }
  };

  const triggerSend = async (id: number) => {
    try {
      await api.post(`/campaigns/${id}/send`);
      fetchCampaigns();
    } catch (e) { alert("Failed to trigger sequence"); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="main-content">
      <div className="header">
        <div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Campaign Sequences</h2>
          <p style={{ color: 'var(--text-dim)', marginTop: '0.5rem' }}>Send mass targeted SMS leveraging AI</p>
        </div>
        <button onClick={() => setShowNew(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={18} /> New Sequence
        </button>
      </div>

      <div style={{ padding: '0 2.5rem' }}>
        <AnimatePresence>
          {showNew && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden', marginBottom: '2rem' }}
            >
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', border: '1px solid var(--primary)' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Sequence Configuration</h3>
                <input
                  value={name} onChange={e => setName(e.target.value)}
                  placeholder="Campaign Name"
                  style={{ padding: '1rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '0.75rem', fontSize: '1rem' }}
                />
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    onClick={() => setChannel('sms')}
                    style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: `1px solid ${channel === 'sms' ? 'var(--primary)' : 'var(--glass-border)'}`, background: channel === 'sms' ? 'rgba(139, 92, 246, 0.2)' : 'transparent', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                  >
                    <MessageSquare size={18} /> SMS
                  </button>
                  <button 
                    onClick={() => setChannel('whatsapp')}
                    style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: `1px solid ${channel === 'whatsapp' ? '#25d366' : 'var(--glass-border)'}`, background: channel === 'whatsapp' ? 'rgba(37, 211, 102, 0.2)' : 'transparent', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                  >
                    <Phone size={18} /> WhatsApp
                  </button>
                </div>
                <textarea
                  value={template} onChange={e => setTemplate(e.target.value)}
                  placeholder="SMS Template (use {{FirstName}} for dynamic tags)"
                  rows={4}
                  style={{ padding: '1rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '0.75rem', fontSize: '1rem', resize: 'vertical' }}
                />
                <input
                  value={mediaUrl} onChange={e => setMediaUrl(e.target.value)}
                  placeholder="Image URL (Public URL for MMS - Optional)"
                  style={{ padding: '1rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '0.75rem', fontSize: '1rem' }}
                />
                <div style={{ display: 'flex', gap: '1rem', paddingTop: '0.5rem' }}>
                  <button onClick={createCampaign} className="btn-primary">Initialize Engine</button>
                  <button onClick={() => setShowNew(false)} style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.75rem', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="stat-grid" style={{ gridTemplateColumns: '1fr', padding: 0 }}>
          {campaigns.length === 0 && !showNew && (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)', border: '1px dashed var(--glass-border)', borderRadius: '1rem' }}>
              No sequences configured. Build your first campaign.
            </div>
          )}
          {campaigns.map((camp: any) => (
            <motion.div whileHover={{ scale: 1.01 }} key={camp.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{camp.name}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                     {camp.channel === 'whatsapp' ? (
                       <span className="badge" style={{ background: 'rgba(37, 211, 102, 0.2)', color: '#25d366', border: '1px solid rgba(37, 211, 102, 0.3)' }}>
                         <Phone size={10} /> WhatsApp
                       </span>
                     ) : (
                       <span className="badge" style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                         <MessageSquare size={10} /> SMS
                       </span>
                     )}
                     <span className={`badge ${camp.status === 'active' ? 'badge-success' : camp.status === 'completed' ? 'badge-info' : 'badge-warning'}`}>
                       {camp.status === 'active' ? <RefreshCw size={10} className="animate-spin" /> : <Clock size={10} />}
                       {camp.status}
                     </span>
                  </div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '0.5rem', borderLeft: '3px solid var(--primary)', marginTop: '1rem', display: 'inline-block', minWidth: '60%' }}>
                  <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', fontFamily: 'monospace' }}>{camp.template}</p>
                </div>
              </div>

              <div style={{ marginLeft: '2rem' }}>
                {camp.status === 'scheduled' ? (
                  <button onClick={() => triggerSend(camp.id)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem' }}>
                    <Zap size={18} /> Launch Sequence
                  </button>
                ) : (
                  <button className="btn-primary" disabled style={{ opacity: 0.5, cursor: 'not-allowed', background: 'var(--glass)', boxShadow: 'none' }}>
                    Process Locked
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Messages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMsgs = async () => {
      try {
        const res = await api.get('/messages');
        setMessages(res.data);
      } catch (e) { }
    };
    fetchMsgs();
    const inv = setInterval(fetchMsgs, 3000);
    return () => clearInterval(inv);
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="main-content">
      <div className="header">
        <div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Live AI Terminal</h2>
          <p style={{ color: 'var(--text-dim)', marginTop: '0.5rem' }}>Real-time automated customer interactions</p>
        </div>
      </div>

      <div style={{ padding: '0 2.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '1000px', margin: '0 auto' }}>
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-dim)', border: '1px dashed var(--glass-border)', borderRadius: '1rem' }}>
            Awaiting incoming signals...
          </div>
        ) : (
          messages.map((msg: any) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              key={msg.id}
              className={`chat-bubble ${msg.direction}`}
              style={{
                alignSelf: msg.direction === 'inbound' ? 'flex-start' : 'flex-end',
                borderLeft: msg.direction === 'inbound' ? '4px solid #f43f5e' : 'none',
              }}
            >
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: 0.8 }}>
                <span style={{ fontWeight: 600 }}>{msg.direction === 'inbound' ? 'CUSTOMER' : 'AI CONCIERGE'}</span>
                {msg.intent && (
                  <span className="badge badge-warning" style={{ background: 'rgba(0,0,0,0.2)', padding: '0.15rem 0.5rem' }}>
                    INTENT: {msg.intent}
                  </span>
                )}
              </div>
              {msg.media_url && (
                <div style={{ marginBottom: '1rem', borderRadius: '0.5rem', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <img src={msg.media_url} alt="MMS Content" style={{ width: '100%', display: 'block' }} />
                </div>
              )}
              <p style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</p>
              <div style={{ fontSize: '0.65rem', textAlign: 'right', marginTop: '0.5rem', opacity: 0.5 }}>
                {new Date(msg.created_at).toLocaleTimeString()}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}

const ProductCard = ({ product }: any) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="ikea-card shadow-sm"
    >
      <button className="wishlist-btn">
        <Heart size={20} />
      </button>

      <div className="img-container">
        <img
          src={`https://images.unsplash.com/photo-${product.sku.length % 2 === 0 ? '1555041469-a586c61ea9bc' : '1586023492125-27b2c045efd7'}?auto=format&fit=crop&q=80&w=400`}
          alt={product.name}
        />
        <div className="compare-checkbox" style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
          <input type="checkbox" style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
        </div>
      </div>

      <div className="card-info">
        <h4 className="product-name">{product.name}</h4>
        <p className="product-desc">{product.category} • {product.color || 'Standard Finish'}</p>

        <div className="product-price">
          <span className="currency">$</span>
          {product.price.toFixed(0)}
          <span className="price-unit">.{(product.price % 1 * 100).toFixed(0).padStart(2, '0')}</span>
        </div>

        <div className="rating">
          <div style={{ display: 'flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={12} fill={s <= 4 ? "#111" : "none"} color="#111" />
            ))}
          </div>
          <span>(12{product.sku.length % 9})</span>
        </div>

        <div className="color-swatch-group">
          <div className="color-swatch" style={{ background: '#4a3728' }} />
          <div className="color-swatch" style={{ background: '#c4a484' }} />
          <div className="color-swatch" style={{ background: '#111' }} />
        </div>

        <button className="add-to-cart">
          <Plus size={24} />
        </button>
      </div>
    </motion.div>
  );
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [syncing, setSyncing] = useState(false);

  const fetchItems = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (e) { }
  };

  useEffect(() => { fetchItems(); }, []);

  const runSync = async () => {
    setSyncing(true);
    try {
      await api.post('/sync/products');
      await fetchItems();
    } catch (e) { alert("Sync failed"); }
    finally { setSyncing(false); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="main-content" style={{ padding: 0 }}>
      {/* Premium Shop Header */}
      <div className="shop-header-premium">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#0058ab', fontWeight: 600, fontSize: '0.875rem' }}>
              <span>Products</span>
              <ArrowRight size={14} />
              <span>Catalog</span>
            </div>
            <h2>Product Matrix</h2>
            <p>Functional, beautiful furniture solutions for every room in your home.</p>
          </div>
          <button
            onClick={runSync}
            className="btn-primary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              background: '#0058ab',
              borderRadius: '9999px',
              padding: '1rem 2rem'
            }}
          >
            <RefreshCw size={18} className={syncing ? 'animate-spin' : ''} />
            {syncing ? 'Updating Catalog...' : 'Sync Enterprise Matrix'}
          </button>
        </div>
      </div>

      <div className="shop-view">
        <div className="shop-main-layout">
          {/* IKEA Sidebar */}
          <aside className="shop-sidebar">
            <h3>Filter</h3>

            <div className="filter-group">
              <h4>Sort by <ChevronDown size={18} /></h4>
            </div>

            <div className="filter-group">
              <h4>Category <ChevronDown size={18} /></h4>
              <div className="filter-item">Sub-category</div>
              <div className="filter-item">Storage & Organization</div>
              <div className="filter-item">Tables & Desks</div>
              <div className="filter-item">Beds & Mattresses</div>
            </div>

            <div className="filter-group">
              <h4>Price <ChevronDown size={18} /></h4>
              <div className="filter-item">$0 - $100</div>
              <div className="filter-item">$100 - $500</div>
              <div className="filter-item">$500+</div>
            </div>

            <div className="filter-group">
              <h4>Weight <ChevronDown size={18} /></h4>
            </div>

            <div className="filter-group">
              <h4>Colour <ChevronDown size={18} /></h4>
              <div className="color-swatch-group" style={{ flexWrap: 'wrap' }}>
                <div className="color-swatch" style={{ background: '#111' }} title="Black" />
                <div className="color-swatch" style={{ background: '#fff', border: '1px solid #ddd' }} title="White" />
                <div className="color-swatch" style={{ background: '#0058ab' }} title="Blue" />
                <div className="color-swatch" style={{ background: '#ffdb00' }} title="Yellow" />
                <div className="color-swatch" style={{ background: '#4a3728' }} title="Brown" />
                <div className="color-swatch" style={{ background: '#c4a484' }} title="Beige" />
              </div>
            </div>

            <div className="filter-group">
              <h4>Material <ChevronDown size={18} /></h4>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="shop-grid-container">
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ color: '#484848' }}>{products.length} products found</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{ background: 'white', border: '1px solid #ddd', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Filter size={14} /> More filters
                </button>
              </div>
            </div>

            <div className="shop-grid">
              {products.length === 0 ? (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '10rem 0' }}>
                  <ShoppingBag size={48} color="#ccc" style={{ marginBottom: '1rem' }} />
                  <p style={{ color: '#666', fontSize: '1.25rem' }}>No products found in the database.</p>
                  <button onClick={runSync} style={{ marginTop: '1rem', color: '#0058ab', background: 'none', border: 'none', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}>
                    Sync catalog now
                  </button>
                </div>
              ) : (
                products.map((p: any) => (
                  <ProductCard key={p.id} product={p} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- APP ROOT ---

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState<any>({});

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/stats');
        setStats(res.data);
      } catch (e) { }
    };
    fetchStats();
    const interval = setInterval(fetchStats, 5000); // Fast Polling
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main style={{ overflowX: 'hidden' }}>
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && <Overview key="overview" stats={stats} />}
          {activeTab === 'leads' && <Leads key="leads" />}
          {activeTab === 'products' && <Products key="products" />}
          {activeTab === 'campaigns' && <Campaigns key="campaigns" />}
          {activeTab === 'messages' && <Messages key="messages" />}
          {activeTab === 'settings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="main-content" key="settings">
              <div className="header">
                <div>
                  <h2 style={{ fontSize: '2.25rem', fontWeight: 800 }}>Platform Settings</h2>
                  <p style={{ color: 'var(--text-dim)', marginTop: '0.5rem' }}>System configuration and integrations</p>
                </div>
              </div>
              <div style={{ padding: '0 2.5rem' }}>
                <div className="card" style={{ borderLeft: '4px solid #f43f5e' }}>
                  <h3 style={{ marginBottom: '1rem', color: '#f43f5e' }}>Security Notice</h3>
                  <p style={{ color: 'var(--text-dim)' }}>Twilio routing and Groq LLM logic components are hardware-locked to prevent accidental token exposure during demonstrations.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
