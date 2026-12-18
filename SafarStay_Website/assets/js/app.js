/* SafarStay Shared Data & Interactive State (Website) */
const DEFAULT_HOTELS = [
  {
    id: "hunza-eagle",
    name: "Eagle's Nest View Resort",
    region: "Hunza",
    location: "Duikar, Karimabad, Hunza",
    altitude: "2,850m",
    price: 16500,
    rating: 4.9,
    reviews: 142,
    image: "assets/img/hunza.svg",
    amenities: ["Heater", "Solar Backup", "Wi-Fi", "Mountain View", "Halal Kitchen"],
    roadStatus: "Open (KKH Paved)",
    description: "Panoramic sunrise views over Rakaposhi and Ultar Sar with 24/7 solar power backup and traditional Hunza apricot breakfast.",
    rooms: [
      { tier: "Standard Cozy Room", price: 16500, beds: "1 Queen Bed", maxGuests: 2 },
      { tier: "Deluxe Rakaposhi Balcony", price: 22500, beds: "1 King Bed + Balcony", maxGuests: 3 },
      { tier: "Family Alpine Suite", price: 32000, beds: "2 Queen Beds + Lounge", maxGuests: 5 }
    ],
    available: true
  },
  {
    id: "skardu-kachura",
    name: "Kachura Lakefront Retreat",
    region: "Skardu",
    location: "Upper Kachura, Skardu",
    altitude: "2,500m",
    price: 14500,
    rating: 4.8,
    reviews: 98,
    image: "assets/img/skardu.svg",
    amenities: ["Heater", "Wi-Fi", "Mountain View", "Halal Kitchen"],
    roadStatus: "Open (Skardu Airport 25m)",
    description: "Peaceful timber chalets nestled right beside emerald Upper Kachura waters with trout dining and bonfire evenings.",
    rooms: [
      { tier: "Lakefront Standard", price: 14500, beds: "1 Queen Bed", maxGuests: 2 },
      { tier: "Emerald Cabin", price: 20500, beds: "1 King Bed + Deck", maxGuests: 3 },
      { tier: "Family Chalet", price: 29500, beds: "2 Double Beds", maxGuests: 4 }
    ],
    available: true
  },
  {
    id: "swat-kalam-pine",
    name: "Kalam Pine Haven Lodge",
    region: "Swat",
    location: "Ushu Forest Road, Kalam",
    altitude: "2,000m",
    price: 11500,
    rating: 4.7,
    reviews: 116,
    image: "assets/img/swat.svg",
    amenities: ["Heater", "Solar Backup", "Wi-Fi", "Halal Kitchen"],
    roadStatus: "Open (M-16 Motorway)",
    description: "Surrounded by tall cedar forests with family-friendly heated rooms, high-speed fiber Wi-Fi for remote work, and river access.",
    rooms: [
      { tier: "Pine Standard Room", price: 11500, beds: "1 Queen Bed", maxGuests: 2 },
      { tier: "Cedar Forest Deluxe", price: 16000, beds: "1 King Bed", maxGuests: 3 },
      { tier: "Executive Family Villa", price: 24500, beds: "2 King Beds", maxGuests: 5 }
    ],
    available: true
  },
  {
    id: "naran-kunhar",
    name: "Kunhar Riverside Lodge",
    region: "Naran",
    location: "Jheel Road, Naran Valley",
    altitude: "2,409m",
    price: 13000,
    rating: 4.6,
    reviews: 84,
    image: "assets/img/naran.svg",
    amenities: ["Heater", "Mountain View", "Halal Kitchen"],
    roadStatus: "Seasonal (May–Nov)",
    description: "Steps away from the rushing Kunhar River and jeep stand for Saif-ul-Malook, offering warm wood-paneled rooms.",
    rooms: [
      { tier: "Riverside Twin", price: 13000, beds: "2 Single Beds", maxGuests: 2 },
      { tier: "Valley Deluxe", price: 17500, beds: "1 King Bed", maxGuests: 3 },
      { tier: "Group Family Suite", price: 27000, beds: "3 Queen Beds", maxGuests: 6 }
    ],
    available: true
  },
  {
    id: "fairy-meadows",
    name: "Nanga Base Timber Huts",
    region: "Fairy Meadows",
    location: "Fairy Meadows, Diamer",
    altitude: "3,300m",
    price: 15500,
    rating: 4.9,
    reviews: 73,
    image: "assets/img/fairy.svg",
    amenities: ["Heater", "Solar Backup", "Mountain View", "Halal Kitchen"],
    roadStatus: "4x4 Jeep + 3hr Trek",
    description: "Iconic alpine wooden huts facing Nanga Parbat's Raikot Face, equipped with wood stoves, solar charging, and guided trek support.",
    rooms: [
      { tier: "Alpine Wooden Hut", price: 15500, beds: "2 Twin Beds", maxGuests: 2 },
      { tier: "Glacier View Cabin", price: 21000, beds: "1 Queen + Wood Stove", maxGuests: 3 },
      { tier: "Expedition Family Hut", price: 30000, beds: "4 Beds", maxGuests: 4 }
    ],
    available: true
  },
  {
    id: "chitral-kalash",
    name: "Hindukush Heritage Inn",
    region: "Chitral",
    location: "Bumburet Valley, Chitral",
    altitude: "1,950m",
    price: 10500,
    rating: 4.7,
    reviews: 61,
    image: "assets/img/chitral.svg",
    amenities: ["Solar Backup", "Wi-Fi", "Mountain View", "Halal Kitchen"],
    roadStatus: "Open (Lowari Tunnel)",
    description: "Authentic carved walnut architecture in tranquil Bumburet valley with cultural tours and organic orchard breakfasts.",
    rooms: [
      { tier: "Heritage Standard", price: 10500, beds: "1 Queen Bed", maxGuests: 2 },
      { tier: "Orchard View Room", price: 14000, beds: "1 King Bed", maxGuests: 3 },
      { tier: "Kalash Family Suite", price: 22000, beds: "2 Queen Beds", maxGuests: 4 }
    ],
    available: true
  }
];

const DEFAULT_BOOKINGS = [
  {
    bookingId: "SS-PK-4821",
    hotelId: "hunza-eagle",
    hotelName: "Eagle's Nest View Resort",
    region: "Hunza",
    roomTier: "Deluxe Rakaposhi Balcony",
    checkIn: "2026-12-20",
    checkOut: "2026-12-23",
    nights: 3,
    guests: 2,
    total: 67500,
    paymentMethod: "JazzCash",
    status: "Upcoming",
    guestName: "Ali Hamza"
  },
  {
    bookingId: "SS-PK-3190",
    hotelId: "swat-kalam-pine",
    hotelName: "Kalam Pine Haven Lodge",
    region: "Swat",
    roomTier: "Pine Standard Room",
    checkIn: "2026-10-04",
    checkOut: "2026-10-06",
    nights: 2,
    guests: 2,
    total: 23000,
    paymentMethod: "Debit Card",
    status: "Completed",
    guestName: "Ali Hamza"
  }
];

const Store = {
  getHotels() {
    const custom = JSON.parse(localStorage.getItem("ss_custom_hotels") || "[]");
    const statusMap = JSON.parse(localStorage.getItem("ss_avail_map") || "{}");
    return [...DEFAULT_HOTELS, ...custom].map(h => ({
      ...h,
      available: statusMap[h.id] !== undefined ? statusMap[h.id] : h.available
    }));
  },
  addCustomHotel(hotel) {
    const custom = JSON.parse(localStorage.getItem("ss_custom_hotels") || "[]");
    custom.unshift(hotel);
    localStorage.setItem("ss_custom_hotels", JSON.stringify(custom));
  },
  toggleHotelAvailability(id) {
    const statusMap = JSON.parse(localStorage.getItem("ss_avail_map") || "{}");
    const current = this.getHotels().find(h => h.id === id)?.available ?? true;
    statusMap[id] = !current;
    localStorage.setItem("ss_avail_map", JSON.stringify(statusMap));
  },
  getSaved() {
    return JSON.parse(localStorage.getItem("ss_saved") || '["hunza-eagle","fairy-meadows"]');
  },
  toggleSaved(id) {
    let saved = this.getSaved();
    const exists = saved.includes(id);
    saved = exists ? saved.filter(x => x !== id) : [...saved, id];
    localStorage.setItem("ss_saved", JSON.stringify(saved));
    return !exists;
  },
  getBookings() {
    const stored = localStorage.getItem("ss_bookings");
    if (!stored) {
      localStorage.setItem("ss_bookings", JSON.stringify(DEFAULT_BOOKINGS));
      return DEFAULT_BOOKINGS;
    }
    return JSON.parse(stored);
  },
  addBooking(b) {
    const list = this.getBookings();
    list.unshift(b);
    localStorage.setItem("ss_bookings", JSON.stringify(list));
  },
  cancelBooking(bookingId) {
    const list = this.getBookings().map(b =>
      b.bookingId === bookingId ? { ...b, status: "Cancelled" } : b
    );
    localStorage.setItem("ss_bookings", JSON.stringify(list));
  },
  getUser() {
    return JSON.parse(localStorage.getItem("ss_user") || "null");
  },
  setUser(user) {
    localStorage.setItem("ss_user", JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem("ss_user");
  },
  setDraftBooking(draft) {
    localStorage.setItem("ss_draft_booking", JSON.stringify(draft));
  },
  getDraftBooking() {
    return JSON.parse(localStorage.getItem("ss_draft_booking") || "null");
  }
};

function formatPKR(amount) {
  return "PKR " + Number(amount).toLocaleString("en-PK");
}

function showToast(message) {
  let toast = document.getElementById("ss-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "ss-toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function applyAccessibilityPrefs() {
  if (localStorage.getItem("ss_high_contrast") === "1") {
    document.body.classList.add("high-contrast");
  }
  if (localStorage.getItem("ss_large_text") === "1") {
    document.body.classList.add("large-text");
  }
}

function renderChrome(activePage) {
  applyAccessibilityPrefs();
  const user = Store.getUser();
  const savedCount = Store.getSaved().length;

  const navHost = document.getElementById("navbar-root");
  if (navHost) {
    navHost.innerHTML = `
      <header class="navbar">
        <div class="container nav-inner">
          <a href="index.html" class="brand" aria-label="SafarStay Home">
            <span class="brand-badge">▲</span>
            <span>SafarStay</span>
          </a>
          <nav class="nav-links" aria-label="Main Navigation">
            <a class="nav-link ${activePage === 'index' ? 'active' : ''}" href="index.html">Home</a>
            <a class="nav-link ${activePage === 'explore' ? 'active' : ''}" href="explore.html">Explore Stays</a>
            <a class="nav-link ${activePage === 'saved' ? 'active' : ''}" href="saved.html">Saved (${savedCount})</a>
            <a class="nav-link ${activePage === 'my-bookings' ? 'active' : ''}" href="my-bookings.html">My Bookings</a>
            <a class="nav-link ${activePage === 'host-dashboard' ? 'active' : ''}" href="host-dashboard.html">Host SaaS</a>
            <a class="nav-link ${activePage === 'support' ? 'active' : ''}" href="support.html">Support</a>
          </nav>
          <div class="nav-actions">
            ${
              user
                ? `<span class="badge badge-green">${user.name} (${user.role})</span>
                   <button class="btn btn-secondary btn-sm" id="nav-logout-btn">Sign Out</button>`
                : `<a href="login.html" class="btn btn-secondary btn-sm">Sign In</a>
                   <a href="signup.html" class="btn btn-primary btn-sm">Join Free</a>`
            }
          </div>
        </div>
      </header>
    `;

    const logoutBtn = document.getElementById("nav-logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        Store.logout();
        showToast("Signed out safely.");
        setTimeout(() => (window.location.href = "index.html"), 500);
      });
    }
  }

  const footerHost = document.getElementById("footer-root");
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="footer">
        <div class="container footer-grid">
          <div>
            <h3 style="color:#fff; margin-bottom:8px;">SafarStay Northern Pakistan</h3>
            <p style="font-size:0.9rem;">SaaS Hospitality &amp; Verified Room Booking Platform for Hunza, Skardu, Swat, Naran, Fairy Meadows &amp; Chitral.</p>
          </div>
          <div>
            <strong style="color:#fff; display:block; margin-bottom:8px;">Traveler Links</strong>
            <a href="explore.html">Browse Northern Hotels</a>
            <a href="my-bookings.html">Manage My Bookings</a>
            <a href="saved.html">Saved &amp; Compare</a>
            <a href="support.html">Road Alerts &amp; Accessibility</a>
          </div>
          <div>
            <strong style="color:#fff; display:block; margin-bottom:8px;">SaaS Hotel Partners</strong>
            <a href="host-dashboard.html">Partner Revenue Dashboard</a>
            <a href="signup.html">Register Your Hotel</a>
            <a href="login.html">Partner Login</a>
          </div>
        </div>
      </footer>
    `;
  }
}
