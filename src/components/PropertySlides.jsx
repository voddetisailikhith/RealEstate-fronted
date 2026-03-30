import { useState } from "react";

const slides = [
  {
    id: "overview",
    label: "Overview",
    icon: "🏠"
  },
  {
    id: "location",
    label: "Location",
    icon: "📍"
  },
  {
    id: "actions",
    label: "Connect",
    icon: "📞"
  }
];

const typeColors = {
  Apartment: { bg: "#e8f4fd", text: "#1a6fa8", dot: "#3b9edd" },
  Villa:      { bg: "#fef3e2", text: "#9a5700", dot: "#f59e0b" },
  Commercial: { bg: "#f0fdf4", text: "#166534", dot: "#22c55e" },
  Plot:       { bg: "#fdf4ff", text: "#7e22ce", dot: "#a855f7" },
  House:      { bg: "#fff1f2", text: "#9f1239", dot: "#f43f5e" },
};

const listingColors = {
  Sale:  { bg: "#1e3a5f", text: "white" },
  Rent:  { bg: "#0d7b5c", text: "white" },
  Lease: { bg: "#7c3aed", text: "white" },
};

function formatPrice(price, listingType) {
  if (listingType === "Sale") {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000)   return `₹${(price / 100000).toFixed(1)} L`;
    return `₹${price.toLocaleString("en-IN")}`;
  }
  return `₹${price.toLocaleString("en-IN")}/mo`;
}

function PropertySlides({ property }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [wishlist, setWishlist] = useState(false);
  const [visitModal, setVisitModal] = useState(false);
  const [chatModal, setChatModal] = useState(false);
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");
  const [chatMsg, setChatMsg] = useState("");
  const [chatSent, setChatSent] = useState(false);
  const [visitBooked, setVisitBooked] = useState(false);

  const typeStyle   = typeColors[property.type]    || typeColors.Apartment;
  const listStyle   = listingColors[property.listingType] || listingColors.Sale;

  const handleShare = () => {
    const text = `${property.title} — ${formatPrice(property.price, property.listingType)} | ${property.city}`;
    if (navigator.share) {
      navigator.share({ title: property.title, text });
    } else {
      navigator.clipboard.writeText(text);
      alert("Property details copied to clipboard!");
    }
  };

  const handleBookVisit = () => {
    if (!visitDate || !visitTime) { alert("Please select date and time."); return; }
    setVisitBooked(true);
    setTimeout(() => { setVisitModal(false); setVisitBooked(false); }, 2000);
  };

  const handleChat = () => {
    if (!chatMsg.trim()) return;
    setChatSent(true);
    setTimeout(() => { setChatModal(false); setChatSent(false); setChatMsg(""); }, 2000);
  };

  return (
    <div className="slides-wrapper">

      {/* ── Header ── */}
      <div className="prop-header">
        <div className="prop-header-left">
          <div className="prop-id-tag">ID #{String(property.id).padStart(4, "0")}</div>
          <div className="badge-row">
            <span className="badge" style={{ background: typeStyle.bg, color: typeStyle.text }}>
              <span className="badge-dot" style={{ background: typeStyle.dot }}></span>
              {property.type}
            </span>
            <span className="badge" style={{ background: listStyle.bg, color: listStyle.text }}>
              {property.listingType}
            </span>
            <span className={`badge status-badge ${property.status === "Available" ? "avail" : "sold"}`}>
              {property.status}
            </span>
          </div>
        </div>

        <button
          className={`wishlist-btn ${wishlist ? "active" : ""}`}
          onClick={() => setWishlist(!wishlist)}
          title="Save to Wishlist"
        >
          {wishlist ? "❤️" : "🤍"}
          <span>{wishlist ? "Saved" : "Save"}</span>
        </button>
      </div>

      <h2 className="prop-title">{property.title}</h2>
      <div className="prop-location-short">
        📍 {property.address}, {property.city} — {property.pincode}
      </div>

      {/* ── Price Hero ── */}
      <div className="price-hero">
        <div className="price-main">{formatPrice(property.price, property.listingType)}</div>
        <div className="price-sub">
          ₹{property.pricePerSqft.toLocaleString("en-IN")} / {property.areaUnit}
          &nbsp;·&nbsp;
          {property.areaSize.toLocaleString("en-IN")} {property.areaUnit}
        </div>
      </div>

      {/* ── Slide Tabs ── */}
      <div className="slide-tabs">
        {slides.map((s, i) => (
          <button
            key={s.id}
            className={`slide-tab ${activeSlide === i ? "active" : ""}`}
            onClick={() => setActiveSlide(i)}
          >
            <span className="tab-icon">{s.icon}</span>
            {s.label}
          </button>
        ))}
      </div>

      {/* ══════════════ SLIDE 1 — OVERVIEW ══════════════ */}
      {activeSlide === 0 && (
        <div className="slide-content slide-fade">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">🛏️</div>
              <div className="stat-value">{property.bedrooms || "—"}</div>
              <div className="stat-label">Bedrooms</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📐</div>
              <div className="stat-value">{property.areaSize}</div>
              <div className="stat-label">{property.areaUnit}</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-value">₹{property.pricePerSqft}</div>
              <div className="stat-label">Per {property.areaUnit}</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🏷️</div>
              <div className="stat-value">{property.listingType}</div>
              <div className="stat-label">Listing</div>
            </div>
          </div>

          <div className="section-block">
            <div className="section-title">About This Property</div>
            <p className="prop-desc">{property.description}</p>
          </div>

          <div className="section-block">
            <div className="section-title">Property Details</div>
            <div className="details-table">
              {[
                ["Property ID",   `#${String(property.id).padStart(4,"0")}`],
                ["Property Name", property.title],
                ["Type",          property.type],
                ["Listing Type",  property.listingType],
                ["Total Price",   formatPrice(property.price, property.listingType)],
                ["Price / Sqft",  `₹${property.pricePerSqft}`],
                ["Area",          `${property.areaSize} ${property.areaUnit}`],
                ["Bedrooms",      property.bedrooms || "N/A"],
                ["Status",        property.status],
              ].map(([k, v]) => (
                <div className="detail-row" key={k}>
                  <span className="detail-key">{k}</span>
                  <span className="detail-val">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ SLIDE 2 — LOCATION ══════════════ */}
      {activeSlide === 1 && (
        <div className="slide-content slide-fade">
          <div className="section-block">
            <div className="section-title">Location Details</div>
            <div className="details-table">
              {[
                ["Location",  property.location],
                ["Address",   property.address],
                ["City",      property.city],
                ["State",     property.state],
                ["Pincode",   property.pincode],
              ].map(([k, v]) => (
                <div className="detail-row" key={k}>
                  <span className="detail-key">{k}</span>
                  <span className="detail-val">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="map-placeholder">
            <div className="map-pin">📍</div>
            <div className="map-address-text">
              {property.address}<br />
              {property.city}, {property.state} — {property.pincode}
            </div>
            <a
              className="map-link"
              href={`https://maps.google.com?q=${encodeURIComponent(property.address + ", " + property.city)}`}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps →
            </a>
          </div>

          <div className="nearby-section">
            <div className="section-title">Nearby Amenities</div>
            <div className="nearby-grid">
              {["🏫 Schools", "🏥 Hospitals", "🛒 Malls", "🚇 Metro", "✈️ Airport", "🏦 Banks"].map(item => (
                <div className="nearby-chip" key={item}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ SLIDE 3 — ACTIONS / CONNECT ══════════════ */}
      {activeSlide === 2 && (
        <div className="slide-content slide-fade">

          <div className="owner-card">
            <div className="owner-avatar">{property.ownerName?.[0] || "O"}</div>
            <div className="owner-info">
              <div className="owner-name">{property.ownerName}</div>
              <div className="owner-label">Property Owner</div>
              <div className="owner-contact">{property.ownerPhone}</div>
            </div>
            <a href={`tel:${property.ownerPhone}`} className="call-btn">📞 Call</a>
          </div>

          <div className="section-title" style={{ marginTop: "24px" }}>Actions</div>
          <div className="actions-grid">

            <button className="action-btn primary-action"
              onClick={() => window.open(`tel:${property.ownerPhone}`)}>
              <span className="action-icon">📞</span>
              <span className="action-label">Contact Owner</span>
            </button>

            <button className="action-btn" onClick={() => setChatModal(true)}>
              <span className="action-icon">💬</span>
              <span className="action-label">Chat</span>
            </button>

            <button className="action-btn" onClick={() => setVisitModal(true)}>
              <span className="action-icon">📅</span>
              <span className="action-label">Schedule Visit</span>
            </button>

            <button className="action-btn" onClick={handleShare}>
              <span className="action-icon">📤</span>
              <span className="action-label">Share</span>
            </button>

            <button className="action-btn" onClick={() => setWishlist(!wishlist)}>
              <span className="action-icon">{wishlist ? "❤️" : "🤍"}</span>
              <span className="action-label">{wishlist ? "Saved" : "Wishlist"}</span>
            </button>

            <a
              className="action-btn"
              href={property.brochureUrl || "#"}
              download
              target="_blank"
              rel="noreferrer"
            >
              <span className="action-icon">🧾</span>
              <span className="action-label">Brochure</span>
            </a>
          </div>

          <div className="contact-chips">
            <a href={`mailto:${property.ownerEmail}`} className="contact-chip">
              ✉️ {property.ownerEmail}
            </a>
          </div>
        </div>
      )}

      {/* ══ MODAL: Schedule Visit ══ */}
      {visitModal && (
        <div className="modal-overlay" onClick={() => setVisitModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-title">📅 Schedule a Visit</div>
            <p className="modal-sub">{property.title}</p>
            {visitBooked ? (
              <div className="success-msg">✅ Visit booked! Owner will contact you.</div>
            ) : (
              <>
                <label className="modal-label">Select Date</label>
                <input type="date" className="modal-input" value={visitDate}
                  onChange={e => setVisitDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]} />
                <label className="modal-label">Select Time</label>
                <input type="time" className="modal-input" value={visitTime}
                  onChange={e => setVisitTime(e.target.value)} />
                <div className="modal-actions">
                  <button className="modal-cancel" onClick={() => setVisitModal(false)}>Cancel</button>
                  <button className="modal-confirm" onClick={handleBookVisit}>Confirm Visit</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ══ MODAL: Chat ══ */}
      {chatModal && (
        <div className="modal-overlay" onClick={() => setChatModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-title">💬 Message Owner</div>
            <p className="modal-sub">To: {property.ownerName}</p>
            {chatSent ? (
              <div className="success-msg">✅ Message sent! Owner will reply shortly.</div>
            ) : (
              <>
                <textarea
                  className="modal-textarea"
                  placeholder={`Hi, I'm interested in "${property.title}". Is it still available?`}
                  value={chatMsg}
                  onChange={e => setChatMsg(e.target.value)}
                  rows={4}
                />
                <div className="modal-actions">
                  <button className="modal-cancel" onClick={() => setChatModal(false)}>Cancel</button>
                  <button className="modal-confirm" onClick={handleChat}>Send Message</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default PropertySlides;

