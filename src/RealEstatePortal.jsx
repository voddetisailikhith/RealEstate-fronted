import React, { useState, useEffect } from "react";
import "../src/RealEstatePortal.css";

// Seed data (from RealEstatePortal.html)
const SEED = [
  {id:1,title:"Luxury 3BHK Apartment in Banjara Hills",type:"Apartment",listingType:"Sale",price:9500000,pricePerSqft:6500,areaSize:1460,areaUnit:"Sqft",bedrooms:3,location:"Banjara Hills",address:"Road No. 12, Banjara Hills",city:"Hyderabad",state:"Telangana",pincode:"500034",status:"Available",description:"A beautifully designed 3BHK apartment with premium fittings, modular kitchen, and stunning city views. Located in the heart of Banjara Hills with easy access to schools, hospitals, and malls. Features include marble flooring, false ceiling, and a spacious balcony.",ownerName:"Rajesh Kumar",ownerPhone:"+91 98765 43210",ownerEmail:"rajesh.kumar@email.com"},
  {id:2,title:"Spacious Villa with Pool in Jubilee Hills",type:"Villa",listingType:"Rent",price:85000,pricePerSqft:2800,areaSize:3200,areaUnit:"Sqft",bedrooms:4,location:"Jubilee Hills",address:"Plot 45, Road No. 36, Jubilee Hills",city:"Hyderabad",state:"Telangana",pincode:"500033",status:"Available",description:"An exquisite 4BHK villa with a private swimming pool, landscaped garden, home theatre, and smart home automation. Perfect for families seeking a premium lifestyle with top-notch security and amenities in a prime location.",ownerName:"Priya Sharma",ownerPhone:"+91 91234 56789",ownerEmail:"priya.sharma@email.com"},
  {id:3,title:"Prime Commercial Space in HITEC City",type:"Commercial",listingType:"Lease",price:150000,pricePerSqft:120,areaSize:1250,areaUnit:"Sqft",bedrooms:0,location:"HITEC City",address:"Cyber Towers, HITEC City, Madhapur",city:"Hyderabad",state:"Telangana",pincode:"500081",status:"Available",description:"Premium commercial office space in the IT hub of Hyderabad. Fully furnished with high-speed internet, 24/7 power backup, centralized AC, and dedicated parking. Ideal for IT companies, startups, and consulting firms.",ownerName:"Anil Mehta",ownerPhone:"+91 99887 76655",ownerEmail:"anil.mehta@email.com"}
];

function RealEstatePortal() {
  // State
  const [properties, setProperties] = useState([...SEED]);
  const [selected, setSelected] = useState(SEED[0]);
  const [wishlist, setWishlist] = useState(new Set());
  const [activeTab, setActiveTab] = useState(0);
  const [view, setView] = useState("browse");
  const [toast, setToast] = useState("");
  const [showVisit, setShowVisit] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [visitSuccess, setVisitSuccess] = useState(false);
  const [chatSuccess, setChatSuccess] = useState(false);

  // Toast auto-hide
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 2500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  // Helper functions
  const fmt = (price, type) => {
    if (type === "Sale") {
      if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
      if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
      return `₹${price.toLocaleString("en-IN")}`;
    }
    return `₹${price.toLocaleString("en-IN")}/mo`;
  };
  const typeCls = t => ({ Apartment: "b-apt", Villa: "b-villa", Commercial: "b-comm", Plot: "b-plot", House: "b-house" }[t] || "b-apt");
  const listCls = l => ({ Sale: "b-sale", Rent: "b-rent", Lease: "b-lease" }[l] || "b-sale");

  // UI Components
  const TopNav = () => (
    <div className="top-nav">
      <div className="logo">🏠 Real Estate Portal</div>
      <div className="nav-btns">
        <button className={`nav-btn${view === "browse" ? " active" : ""}`} onClick={() => setView("browse")}>Browse Properties</button>
        <button className={`nav-btn${view === "add" ? " active" : ""}`} onClick={() => setView("add")}>+ Add Property</button>
      </div>
    </div>
  );

  const PropertyCardsRow = () => (
    <div className="cards-row" id="cards-row">
      {properties.map(p => (
        <div key={p.id} className={`prop-thumb${selected?.id === p.id ? " sel" : ""}`} onClick={() => { setSelected(p); setActiveTab(0); }}>
          <div className="thumb-tag">{p.type} · {p.listingType}</div>
          <div className="thumb-name">{p.title}</div>
          <div className="thumb-price">{fmt(p.price, p.listingType)}</div>
          <div className="thumb-city">📍 {p.city}</div>
        </div>
      ))}
    </div>
  );

  const PropertySlide = () => {
    if (!selected) return null;
    const wOn = wishlist.has(selected.id);
    return (
      <div className="slide-card" id="slide-card">
        {/* HEADER */}
        <div className="card-header">
          <div className="badges">
            <span className="prop-id">ID #{String(selected.id).padStart(4, '0')}</span>
            <span className={`badge ${typeCls(selected.type)}`}><span className="badge-dot"></span>{selected.type}</span>
            <span className={`badge ${listCls(selected.listingType)}`}>{selected.listingType}</span>
            <span className={`badge ${selected.status === 'Available' ? 'b-avail' : 'b-sold'}`}>{selected.status}</span>
          </div>
          <button className={`wish-btn${wOn ? ' on' : ''}`} onClick={() => toggleWish(selected.id)}>
            {wOn ? '❤️' : '🤍'} {wOn ? 'Saved' : 'Save'}
          </button>
        </div>
        <h2 className="prop-title">{selected.title}</h2>
        <div className="prop-loc">📍 {selected.address}, {selected.city} — {selected.pincode}</div>
        {/* PRICE HERO */}
        <div className="price-hero">
          <div className="price-main">{fmt(selected.price, selected.listingType)}</div>
          <div className="price-right">
            <div className="price-sqft">₹{selected.pricePerSqft.toLocaleString('en-IN')} / {selected.areaUnit}</div>
            <div className="price-area">{selected.areaSize.toLocaleString('en-IN')} {selected.areaUnit} total</div>
          </div>
        </div>
        {/* TABS */}
        <div className="tabs">
          <button className={`tab${activeTab === 0 ? ' on' : ''}`} onClick={() => setActiveTab(0)}><span className="tab-ic">🏠</span> Overview</button>
          <button className={`tab${activeTab === 1 ? ' on' : ''}`} onClick={() => setActiveTab(1)}><span className="tab-ic">📍</span> Location</button>
          <button className={`tab${activeTab === 2 ? ' on' : ''}`} onClick={() => setActiveTab(2)}><span className="tab-ic">📞</span> Connect</button>
        </div>
        <div className="panel" id="panel">
          {activeTab === 0 ? renderOverview(selected) : activeTab === 1 ? renderLocation(selected) : renderConnect(selected)}
        </div>
      </div>
    );
  };

  function renderOverview(p) {
    return (
      <>
        <div className="stats">
          <div className="stat"><div className="stat-ic">🛏️</div><div className="stat-v">{p.bedrooms || '—'}</div><div className="stat-l">Bedrooms</div></div>
          <div className="stat"><div className="stat-ic">📐</div><div className="stat-v">{p.areaSize}</div><div className="stat-l">{p.areaUnit}</div></div>
          <div className="stat"><div className="stat-ic">💰</div><div className="stat-v">₹{p.pricePerSqft}</div><div className="stat-l">Per {p.areaUnit}</div></div>
          <div className="stat"><div className="stat-ic">🏷️</div><div className="stat-v">{p.listingType}</div><div className="stat-l">Listing</div></div>
        </div>
        <div className="sec">
          <div className="sec-title">About This Property</div>
          <p className="desc">{p.description || 'No description provided.'}</p>
        </div>
        <div className="sec">
          <div className="sec-title">Property Details</div>
          <div className="det-table">
            {[
              ['Property ID', `#${String(p.id).padStart(4, '0')}`],
              ['Property Name', p.title],
              ['Type', p.type],
              ['Listing Type', p.listingType],
              ['Total Price', fmt(p.price, p.listingType)],
              ['Price / Sq.ft', `₹${p.pricePerSqft}`],
              ['Area', `${p.areaSize} ${p.areaUnit}`],
              ['Bedrooms', p.bedrooms || 'N/A'],
              ['Status', p.status],
            ].map(([k, v]) => (
              <div className="det-row" key={k}><span className="det-k">{k}</span><span className="det-v">{v}</span></div>
            ))}
          </div>
        </div>
      </>
    );
  }

  function renderLocation(p) {
    const mapQ = encodeURIComponent(`${p.address}, ${p.city}`);
    return (
      <>
        <div className="sec">
          <div className="sec-title">Location Details</div>
          <div className="det-table">
            {[
              ['Location', p.location],
              ['Address', p.address],
              ['City', p.city],
              ['State', p.state],
              ['Pincode', p.pincode],
            ].map(([k, v]) => (
              <div className="det-row" key={k}><span className="det-k">{k}</span><span className="det-v">{v || '—'}</span></div>
            ))}
          </div>
        </div>
        <div className="map-box">
          <div className="map-pin-ic">📍</div>
          <div className="map-addr">{p.address}<br />{p.city}, {p.state} — {p.pincode}</div>
          <a className="map-btn" href={`https://maps.google.com?q=${mapQ}`} target="_blank" rel="noopener noreferrer">Open in Google Maps →</a>
        </div>
        <div className="sec">
          <div className="sec-title">Nearby Amenities</div>
          <div className="nearby-chips">
            {['🏫 Schools', '🏥 Hospitals', '🛒 Malls', '🚇 Metro', '✈️ Airport', '🏦 Banks', '🍽️ Restaurants', '🌳 Parks'].map(x => <span className="n-chip" key={x}>{x}</span>)}
          </div>
        </div>
      </>
    );
  }

  function renderConnect(p) {
    const wOn = wishlist.has(p.id);
    return (
      <>
        <div className="owner-card">
          <div className="owner-av">{(p.ownerName || 'O')[0]}</div>
          <div className="owner-info">
            <div className="owner-name">{p.ownerName || 'Owner'}</div>
            <div className="owner-role">Property Owner</div>
            <div className="owner-ph">{p.ownerPhone || ''}</div>
          </div>
          <a href={`tel:${p.ownerPhone}`} className="call-btn">📞 Call</a>
        </div>
        <div className="sec-title" style={{ marginBottom: 14 }}>Actions</div>
        <div className="actions-grid">
          <button className="act-btn primary" onClick={() => window.open(`tel:${p.ownerPhone}`)}>
            <span className="act-ic">📞</span><span className="act-l">Contact Owner</span>
          </button>
          <button className="act-btn" onClick={() => setShowChat(true)}>
            <span className="act-ic">💬</span><span className="act-l">Chat</span>
          </button>
          <button className="act-btn" onClick={() => setShowVisit(true)}>
            <span className="act-ic">📅</span><span className="act-l">Schedule Visit</span>
          </button>
          <button className="act-btn" onClick={shareProp}>
            <span className="act-ic">📤</span><span className="act-l">Share Property</span>
          </button>
          <button className={`act-btn${wOn ? ' on' : ''}`} onClick={() => { toggleWish(p.id); setActiveTab(2); }}>
            <span className="act-ic">{wOn ? '❤️' : '🤍'}</span><span className="act-l">{wOn ? 'Saved' : 'Wishlist'}</span>
          </button>
          <button className="act-btn" onClick={() => setToast('📥 Brochure download started!')}>
            <span className="act-ic">🧾</span><span className="act-l">Download Brochure</span>
          </button>
        </div>
        <div className="contact-row">
          <a href={`mailto:${p.ownerEmail}`} className="c-chip">✉️ {p.ownerEmail || 'N/A'}</a>
        </div>
      </>
    );
  }

  function toggleWish(id) {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      setToast(next.has(id) ? '❤️ Added to wishlist' : '🤍 Removed from wishlist');
      return next;
    });
  }

  function shareProp() {
    const p = selected;
    const text = `${p.title} — ${fmt(p.price, p.listingType)} | ${p.city}`;
    if (navigator.share) {
      navigator.share({ title: p.title, text });
    } else {
      navigator.clipboard.writeText(text).then(() => setToast('📋 Copied to clipboard!'));
    }
  }

  // Add Property Form
  function AddPropertyForm() {
    const [form, setForm] = useState({
      title: '', type: 'Apartment', listingType: 'Sale', price: '', pricePerSqft: '', areaSize: '', areaUnit: 'Sqft', bedrooms: '', location: '', address: '', city: '', state: '', pincode: '', status: 'Available', ownerName: '', ownerPhone: '', ownerEmail: '', description: ''
    });
    const handleChange = e => {
      setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    };
    const handleSubmit = e => {
      e.preventDefault();
      const p = { ...form, id: properties.length ? Math.max(...properties.map(x => x.id)) + 1 : 1 };
      setProperties(props => [...props, p]);
      setSelected(p);
      setView('browse');
      setToast('✅ Property added successfully!');
      setForm({ title: '', type: 'Apartment', listingType: 'Sale', price: '', pricePerSqft: '', areaSize: '', areaUnit: 'Sqft', bedrooms: '', location: '', address: '', city: '', state: '', pincode: '', status: 'Available', ownerName: '', ownerPhone: '', ownerEmail: '', description: '' });
    };
    return (
      <div className="add-card">
        <div className="form-title">Add New Property</div>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-sec">Basic Information</div>
          <div>
            <label className="f-label">Property Title</label>
            <input className="f-input" name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Luxury 3BHK Apartment" />
          </div>
          <div>
            <label className="f-label">Property Type</label>
            <select className="f-select" name="type" value={form.type} onChange={handleChange}>
              <option>Apartment</option><option>Villa</option><option>House</option><option>Plot</option><option>Commercial</option>
            </select>
          </div>
          <div>
            <label className="f-label">Listing Type</label>
            <select className="f-select" name="listingType" value={form.listingType} onChange={handleChange}>
              <option>Sale</option><option>Rent</option><option>Lease</option>
            </select>
          </div>
          <div>
            <label className="f-label">Status</label>
            <select className="f-select" name="status" value={form.status} onChange={handleChange}>
              <option>Available</option><option>Sold</option>
            </select>
          </div>
          <div className="form-sec">Pricing &amp; Area</div>
          <div>
            <label className="f-label">Total Price (₹)</label>
            <input className="f-input" type="number" name="price" value={form.price} onChange={handleChange} required placeholder="e.g. 9500000" />
          </div>
          <div>
            <label className="f-label">Price per Sq.ft (₹)</label>
            <input className="f-input" type="number" name="pricePerSqft" value={form.pricePerSqft} onChange={handleChange} placeholder="e.g. 6500" />
          </div>
          <div>
            <label className="f-label">Area Size</label>
            <input className="f-input" type="number" name="areaSize" value={form.areaSize} onChange={handleChange} placeholder="e.g. 1460" />
          </div>
          <div>
            <label className="f-label">Area Unit</label>
            <select className="f-select" name="areaUnit" value={form.areaUnit} onChange={handleChange}>
              <option>Sqft</option><option>Sqyd</option>
            </select>
          </div>
          <div>
            <label className="f-label">Bedrooms</label>
            <input className="f-input" type="number" name="bedrooms" value={form.bedrooms} onChange={handleChange} placeholder="e.g. 3" />
          </div>
          <div className="form-sec">Location Details</div>
          <div>
            <label className="f-label">Location / Area</label>
            <input className="f-input" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Banjara Hills" />
          </div>
          <div>
            <label className="f-label">Full Address</label>
            <input className="f-input" name="address" value={form.address} onChange={handleChange} placeholder="Street address" />
          </div>
          <div>
            <label className="f-label">City</label>
            <input className="f-input" name="city" value={form.city} onChange={handleChange} placeholder="e.g. Hyderabad" />
          </div>
          <div>
            <label className="f-label">State</label>
            <input className="f-input" name="state" value={form.state} onChange={handleChange} placeholder="e.g. Telangana" />
          </div>
          <div>
            <label className="f-label">Pincode</label>
            <input className="f-input" name="pincode" value={form.pincode} onChange={handleChange} placeholder="e.g. 500034" />
          </div>
          <div className="form-sec">Owner Details</div>
          <div>
            <label className="f-label">Owner Name</label>
            <input className="f-input" name="ownerName" value={form.ownerName} onChange={handleChange} placeholder="Full name" />
          </div>
          <div>
            <label className="f-label">Owner Phone</label>
            <input className="f-input" name="ownerPhone" value={form.ownerPhone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
          </div>
          <div className="f-full">
            <label className="f-label">Owner Email</label>
            <input className="f-input" type="email" name="ownerEmail" value={form.ownerEmail} onChange={handleChange} placeholder="email@example.com" />
          </div>
          <div className="f-full">
            <label className="f-label">Description</label>
            <textarea className="f-textarea" name="description" rows={4} value={form.description} onChange={handleChange} placeholder="Describe the property..."></textarea>
          </div>
          <div className="f-full">
            <button type="submit" className="submit-btn">Add Property →</button>
          </div>
        </form>
      </div>
    );
  }

  // Modals
  function VisitModal() {
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const minDate = new Date().toISOString().split('T')[0];
    const handleConfirm = () => {
      if (!date || !time) { alert('Please select date and time.'); return; }
      setVisitSuccess(true);
      setTimeout(() => { setShowVisit(false); setVisitSuccess(false); }, 2000);
    };
    if (!showVisit) return null;
    return (
      <div className="overlay" onClick={() => setShowVisit(false)}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-title">📅 Schedule a Visit</div>
          <div className="modal-sub">{selected?.title || ''}</div>
          {!visitSuccess ? (
            <div>
              <label className="f-label">Select Date</label>
              <input className="f-input" type="date" min={minDate} value={date} onChange={e => setDate(e.target.value)} style={{ marginBottom: 14 }} />
              <label className="f-label">Select Time</label>
              <input className="f-input" type="time" value={time} onChange={e => setTime(e.target.value)} style={{ marginBottom: 14 }} />
              <div className="modal-actions">
                <button className="m-cancel" onClick={() => setShowVisit(false)}>Cancel</button>
                <button className="m-confirm" onClick={handleConfirm}>Confirm Visit</button>
              </div>
            </div>
          ) : (
            <div className="success">✅ Visit booked! Owner will contact you soon.</div>
          )}
        </div>
      </div>
    );
  }
  function ChatModal() {
    const [msg, setMsg] = useState("");
    const handleSend = () => {
      if (!msg.trim()) { alert('Please enter a message.'); return; }
      setChatSuccess(true);
      setTimeout(() => { setShowChat(false); setChatSuccess(false); setMsg(""); }, 2000);
    };
    if (!showChat) return null;
    return (
      <div className="overlay" onClick={() => setShowChat(false)}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          <div className="modal-title">💬 Message Owner</div>
          <div className="modal-sub">To: {selected?.ownerName || 'Owner'}</div>
          {!chatSuccess ? (
            <div>
              <label className="f-label">Your Message</label>
              <textarea className="f-textarea" rows={4} value={msg} onChange={e => setMsg(e.target.value)} style={{ marginBottom: 14 }} placeholder="Hi, I'm interested in this property..."></textarea>
              <div className="modal-actions">
                <button className="m-cancel" onClick={() => setShowChat(false)}>Cancel</button>
                <button className="m-confirm" onClick={handleSend}>Send Message</button>
              </div>
            </div>
          ) : (
            <div className="success">✅ Message sent! Owner will reply shortly.</div>
          )}
        </div>
      </div>
    );
  }

  // Main render
  return (
    <div className="page">
      <TopNav />
      {view === "add" ? (
        <AddPropertyForm />
      ) : (
        <>
          {properties.length === 0 ? (
            <div id="empty-state" style={{ textAlign: "center", padding: 60, color: "var(--slate)" }}>
              No properties yet. <a href="#" onClick={() => setView('add')} style={{ color: "var(--navy)", fontWeight: 600 }}>Add one →</a>
            </div>
          ) : (
            <>
              <PropertyCardsRow />
              <PropertySlide />
            </>
          )}
        </>
      )}
      {toast && <div className="toast">{toast}</div>}
      <VisitModal />
      <ChatModal />
    </div>
  );
}

export default RealEstatePortal;
