/* SafarStay Mobile PWA — 12 Connected Screens */
const HOTELS = [
  {
    id: "hunza-eagle",
    name: "Eagle's Nest View Resort",
    region: "Hunza",
    location: "Duikar, Karimabad",
    altitude: "2,850m",
    price: 16500,
    rating: 4.9,
    image: "assets/img/hunza.svg",
    amenities: ["Heater", "Solar Backup", "Wi-Fi", "Mountain View"],
    rooms: [
      { tier: "Standard Cozy Room", price: 16500 },
      { tier: "Deluxe Rakaposhi Balcony", price: 22500 }
    ]
  },
  {
    id: "skardu-kachura",
    name: "Kachura Lakefront Retreat",
    region: "Skardu",
    location: "Upper Kachura, Skardu",
    altitude: "2,500m",
    price: 14500,
    rating: 4.8,
    image: "assets/img/skardu.svg",
    amenities: ["Heater", "Wi-Fi", "Mountain View"],
    rooms: [
      { tier: "Lakefront Standard", price: 14500 },
      { tier: "Emerald Cabin", price: 20500 }
    ]
  },
  {
    id: "swat-kalam-pine",
    name: "Kalam Pine Haven Lodge",
    region: "Swat",
    location: "Ushu Forest Road, Kalam",
    altitude: "2,000m",
    price: 11500,
    rating: 4.7,
    image: "assets/img/swat.svg",
    amenities: ["Heater", "Solar Backup", "Wi-Fi"],
    rooms: [
      { tier: "Pine Standard Room", price: 11500 },
      { tier: "Cedar Forest Deluxe", price: 16000 }
    ]
  },
  {
    id: "naran-kunhar",
    name: "Kunhar Riverside Lodge",
    region: "Naran",
    location: "Jheel Road, Naran",
    altitude: "2,409m",
    price: 13000,
    rating: 4.6,
    image: "assets/img/naran.svg",
    amenities: ["Heater", "Mountain View"],
    rooms: [
      { tier: "Riverside Twin", price: 13000 },
      { tier: "Valley Deluxe", price: 17500 }
    ]
  },
  {
    id: "fairy-meadows",
    name: "Nanga Base Timber Huts",
    region: "Fairy Meadows",
    location: "Fairy Meadows, Diamer",
    altitude: "3,300m",
    price: 15500,
    rating: 4.9,
    image: "assets/img/fairy.svg",
    amenities: ["Heater", "Solar Backup", "Mountain View"],
    rooms: [
      { tier: "Alpine Wooden Hut", price: 15500 },
      { tier: "Glacier View Cabin", price: 21000 }
    ]
  },
  {
    id: "chitral-kalash",
    name: "Hindukush Heritage Inn",
    region: "Chitral",
    location: "Bumburet, Chitral",
    altitude: "1,950m",
    price: 10500,
    rating: 4.7,
    image: "assets/img/chitral.svg",
    amenities: ["Solar Backup", "Wi-Fi", "Mountain View"],
    rooms: [
      { tier: "Heritage Standard", price: 10500 },
      { tier: "Orchard View Room", price: 14000 }
    ]
  }
];

const state = {
  screen: "onboarding",
  onboardSlide: 0,
  user: JSON.parse(localStorage.getItem("ssa_user") || "null"),
  selectedRegion: "All",
  searchQuery: "",
  filterSolarOnly: false,
  selectedHotelId: "hunza-eagle",
  selectedRoomIdx: 0,
  nights: 3,
  guests: 2,
  addons: { jeep: false, breakfast: false },
  paymentMethod: "Easypaisa",
  discount: 0,
  tripTab: "Upcoming",
  savedIds: JSON.parse(localStorage.getItem("ssa_saved") || '["hunza-eagle","fairy-meadows"]'),
  bookings: JSON.parse(localStorage.getItem("ssa_bookings") || JSON.stringify([
    {
      bookingId: "SS-MOB-702",
      hotelId: "hunza-eagle",
      hotelName: "Eagle's Nest View Resort",
      region: "Hunza",
      roomTier: "Deluxe Rakaposhi Balcony",
      nights: 3,
      guests: 2,
      total: 67500,
      paymentMethod: "Easypaisa",
      status: "Upcoming",
      wifiPass: "HunzaPeak2026",
      roomNo: "Suite 204"
    },
    {
      bookingId: "SS-MOB-518",
      hotelId: "swat-kalam-pine",
      hotelName: "Kalam Pine Haven Lodge",
      region: "Swat",
      roomTier: "Pine Standard Room",
      nights: 2,
      guests: 2,
      total: 23000,
      paymentMethod: "JazzCash",
      status: "Completed",
      wifiPass: "KalamPine77",
      roomNo: "Room 108"
    }
  ])),
  activePassId: "SS-MOB-702",
  pendingCancelId: null
};

const pkr = n => "PKR " + Number(n).toLocaleString("en-PK");

function saveState() {
  localStorage.setItem("ssa_saved", JSON.stringify(state.savedIds));
  localStorage.setItem("ssa_bookings", JSON.stringify(state.bookings));
  if (state.user) localStorage.setItem("ssa_user", JSON.stringify(state.user));
}

function toast(msg) {
  const el = document.getElementById("app-toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2600);
}

function go(screen) {
  state.screen = screen;
  if (window.location.hash !== "#" + screen) {
    history.replaceState(null, "", "#" + screen);
  }
  render();
}

function getHotel() {
  return HOTELS.find(h => h.id === state.selectedHotelId) || HOTELS[0];
}

function calcTotal() {
  const hotel = getHotel();
  const room = hotel.rooms[state.selectedRoomIdx] || hotel.rooms[0];
  let total = room.price * state.nights;
  if (state.addons.jeep) total += 3500;
  if (state.addons.breakfast) total += 1800;
  return { room, subtotal: total, net: Math.max(0, total - state.discount) };
}

function render() {
  if (localStorage.getItem("ssa_hc") === "1") document.body.classList.add("high-contrast");
  else document.body.classList.remove("high-contrast");
  if (localStorage.getItem("ssa_lg") === "1") document.body.classList.add("large-text");
  else document.body.classList.remove("large-text");

  const vp = document.getElementById("app-viewport");
  const sticky = document.getElementById("sticky-slot");
  const nav = document.getElementById("bottom-nav");
  sticky.innerHTML = "";
  vp.scrollTop = 0;

  const hideBottomNav = ["onboarding", "login", "booking", "checkout", "confirmation"].includes(state.screen);
  nav.style.display = hideBottomNav ? "none" : "grid";
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === state.screen));

  // Screen 1: Onboarding
  if (state.screen === "onboarding") {
    const slides = [
      { title: "Northern Stays Made Simple", desc: "Book verified mountain lodges in Hunza, Skardu, Swat, Naran & Fairy Meadows.", img: "assets/img/hunza.svg" },
      { title: "Solar & Heater Verified", desc: "Know heating, 24/7 solar backup, and KKH road status before you leave home.", img: "assets/img/skardu.svg" },
      { title: "Offline QR Check-In Pass", desc: "Access your room details and digital pass even in zero-signal mountain valleys.", img: "assets/img/fairy.svg" }
    ];
    const s = slides[state.onboardSlide];
    vp.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="badge badge-green">SafarStay App</span>
        <button class="btn btn-sm btn-secondary" id="ob-skip">Skip</button>
      </div>
      <img src="${s.img}" alt="${s.title}" style="width:100%; height:240px; object-fit:cover; border-radius:18px;" />
      <div style="text-align:center; padding:8px 4px;">
        <h1 style="font-size:1.45rem; margin-bottom:8px;">${s.title}</h1>
        <p class="muted">${s.desc}</p>
        <div style="display:flex; justify-content:center; gap:6px; margin:16px 0;">
          ${slides.map((_, i) => `<span style="width:${i === state.onboardSlide ? 22 : 8}px; height:8px; border-radius:99px; background:${i === state.onboardSlide ? 'var(--primary)' : 'var(--border)'};"></span>`).join("")}
        </div>
      </div>
      <button class="btn btn-primary" id="ob-next" style="margin-top:auto;">
        ${state.onboardSlide < 2 ? "Next →" : "Get Started"}
      </button>
    `;
    document.getElementById("ob-skip").onclick = () => go("login");
    document.getElementById("ob-next").onclick = () => {
      if (state.onboardSlide < 2) { state.onboardSlide++; render(); }
      else go("login");
    };
    return;
  }

  // Screen 2: Mobile Sign In
  if (state.screen === "login") {
    vp.innerHTML = `
      <div class="app-header">
        <button class="icon-btn" id="lg-back" aria-label="Back">←</button>
        <strong>Sign In</strong>
        <span style="width:42px;"></span>
      </div>
      <div class="card card-pad">
        <h2>Welcome Traveler</h2>
        <p class="muted">Sign in with your mobile or email to sync trips across web &amp; mobile.</p>
        <button type="button" class="btn btn-secondary" id="mob-demo-fill">1-Tap Demo Tourist Fill</button>
        <div class="field">
          <label for="m-email">Email or Mobile</label>
          <input id="m-email" class="input" placeholder="ali.hamza@safarstay.pk" />
          <span class="err" id="m-err-email"></span>
        </div>
        <div class="field">
          <label for="m-pass">Password</label>
          <input id="m-pass" type="password" class="input" placeholder="Minimum 6 chars" />
          <span class="err" id="m-err-pass"></span>
        </div>
        <button class="btn btn-primary" id="m-login-btn">Sign In &amp; Continue</button>
        <button class="btn btn-secondary" id="m-guest-btn">Continue as Guest</button>
      </div>
    `;
    document.getElementById("lg-back").onclick = () => go("onboarding");
    document.getElementById("mob-demo-fill").onclick = () => {
      document.getElementById("m-email").value = "ali.hamza@safarstay.pk";
      document.getElementById("m-pass").value = "Hunza2026!";
      toast("Demo credentials filled");
    };
    document.getElementById("m-login-btn").onclick = () => {
      const em = document.getElementById("m-email").value.trim();
      const pw = document.getElementById("m-pass").value.trim();
      document.getElementById("m-err-email").textContent = em.length < 4 ? "Enter valid email/phone" : "";
      document.getElementById("m-err-pass").textContent = pw.length < 6 ? "Minimum 6 characters" : "";
      if (em.length < 4 || pw.length < 6) return;
      state.user = { name: "Ali Hamza", email: em };
      saveState();
      toast("Signed in!");
      go("home");
    };
    document.getElementById("m-guest-btn").onclick = () => {
      state.user = { name: "Guest Traveler", email: "guest@safarstay.pk" };
      saveState();
      go("home");
    };
    return;
  }

  // Screen 3: Home Feed
  if (state.screen === "home") {
    const regions = ["All", "Hunza", "Skardu", "Swat", "Naran", "Fairy Meadows"];
    vp.innerHTML = `
      <div class="app-header">
        <div>
          <span class="muted">Assalam-o-Alaikum,</span>
          <h2 style="font-size:1.2rem;">${state.user ? state.user.name : "Ali Hamza"}</h2>
        </div>
        <button class="icon-btn" id="home-pass-shortcut" aria-label="Open QR Pass">▣</button>
      </div>

      <div class="card card-pad" style="background:var(--primary); color:#fff; border:none;">
        <span class="badge badge-amber" style="align-self:flex-start;">KKH Live Status: Open</span>
        <strong style="font-size:1.05rem;">Where are you heading this weekend?</strong>
        <button class="btn btn-secondary" id="home-search-cta" style="background:#fff;">Search Northern Hotels →</button>
      </div>

      <div class="chip-row">
        ${regions.map(r => `<button class="chip ${state.selectedRegion === r ? 'active' : ''}" data-reg="${r}">${r}</button>`).join("")}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong>Trending Mountain Stays</strong>
        <button class="btn btn-sm btn-secondary" id="home-see-all">See All</button>
      </div>

      <div class="h-scroll">
        ${HOTELS.slice(0, 4).map(h => `
          <div class="card" style="min-width:235px;">
            <img src="${h.image}" alt="${h.name}" style="width:100%; height:125px; object-fit:cover;" />
            <div class="card-pad">
              <span class="badge badge-green" style="align-self:flex-start;">${h.region} • ★ ${h.rating}</span>
              <strong style="font-size:0.95rem;">${h.name}</strong>
              <span class="muted">${pkr(h.price)} / night</span>
              <button class="btn btn-primary btn-sm open-hotel" data-id="${h.id}">View Room</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    document.getElementById("home-pass-shortcut").onclick = () => go("pass");
    document.getElementById("home-search-cta").onclick = () => go("explore");
    document.getElementById("home-see-all").onclick = () => go("explore");
    vp.querySelectorAll("[data-reg]").forEach(c => c.onclick = () => { state.selectedRegion = c.dataset.reg; go("explore"); });
    vp.querySelectorAll(".open-hotel").forEach(b => b.onclick = () => { state.selectedHotelId = b.dataset.id; state.selectedRoomIdx = 0; go("details"); });
    return;
  }

  // Screen 4: Search & Filter
  if (state.screen === "explore") {
    const filtered = HOTELS.filter(h => {
      if (state.selectedRegion !== "All" && h.region !== state.selectedRegion) return false;
      if (state.filterSolarOnly && !h.amenities.includes("Solar Backup")) return false;
      if (state.searchQuery && !`${h.name} ${h.region} ${h.location}`.toLowerCase().includes(state.searchQuery.toLowerCase())) return false;
      return true;
    });
    vp.innerHTML = `
      <div class="app-header">
        <h2>Explore Stays</h2>
        <button class="btn btn-sm btn-secondary" id="open-filter-sheet">⚙ Filters</button>
      </div>
      <input id="mob-search" class="input" placeholder="Search Hunza, Skardu, Lake..." value="${state.searchQuery}" />
      <div class="chip-row">
        ${["All", "Hunza", "Skardu", "Swat", "Naran", "Fairy Meadows", "Chitral"].map(r =>
          `<button class="chip ${state.selectedRegion === r ? 'active' : ''}" data-r="${r}">${r}</button>`
        ).join("")}
      </div>
      <span class="muted">${filtered.length} properties found ${state.filterSolarOnly ? "• Solar Backup Only" : ""}</span>
      ${filtered.length === 0 ? `<div class="card card-pad"><strong>No matching stays</strong><button class="btn btn-primary btn-sm" id="mob-reset-f">Reset Filters</button></div>` : ""}
      ${filtered.map(h => {
        const isSaved = state.savedIds.includes(h.id);
        return `
          <div class="card">
            <img src="${h.image}" alt="${h.name}" style="width:100%; height:145px; object-fit:cover;" />
            <div class="card-pad">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge badge-green">${h.region} • ${h.altitude}</span>
                <button class="btn btn-sm btn-secondary mob-save" data-id="${h.id}">${isSaved ? "♥ Saved" : "♡ Save"}</button>
              </div>
              <strong>${h.name}</strong>
              <span class="muted">${h.location} • ★ ${h.rating}</span>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
                <strong>${pkr(h.price)}/nt</strong>
                <button class="btn btn-primary btn-sm open-det" data-id="${h.id}">Select Room</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    `;
    const srch = document.getElementById("mob-search");
    srch.oninput = e => { state.searchQuery = e.target.value; render(); };
    vp.querySelectorAll("[data-r]").forEach(c => c.onclick = () => { state.selectedRegion = c.dataset.r; render(); });
    vp.querySelectorAll(".open-det").forEach(b => b.onclick = () => { state.selectedHotelId = b.dataset.id; state.selectedRoomIdx = 0; go("details"); });
    vp.querySelectorAll(".mob-save").forEach(b => b.onclick = () => {
      const id = b.dataset.id;
      const has = state.savedIds.includes(id);
      state.savedIds = has ? state.savedIds.filter(x => x !== id) : [...state.savedIds, id];
      saveState();
      toast(has ? "Removed from Saved" : "Saved to Wishlist");
      render();
    });
    const rf = document.getElementById("mob-reset-f");
    if (rf) rf.onclick = () => { state.selectedRegion = "All"; state.searchQuery = ""; state.filterSolarOnly = false; render(); };
    document.getElementById("open-filter-sheet").onclick = () => {
      document.getElementById("sheet-content").innerHTML = `
        <h3>Filter Mountain Amenities</h3>
        <label style="display:flex; align-items:center; gap:10px; font-weight:600;">
          <input type="checkbox" id="sheet-solar" ${state.filterSolarOnly ? "checked" : ""} /> 24/7 Solar Power Backup Only
        </label>
        <button class="btn btn-primary" id="sheet-apply">Apply Filters</button>
      `;
      document.getElementById("sheet-backdrop").classList.add("open");
      document.getElementById("sheet-apply").onclick = () => {
        state.filterSolarOnly = document.getElementById("sheet-solar").checked;
        document.getElementById("sheet-backdrop").classList.remove("open");
        render();
      };
    };
    return;
  }

  // Screen 5: Hotel Details
  if (state.screen === "details") {
    const h = getHotel();
    const isSaved = state.savedIds.includes(h.id);
    const room = h.rooms[state.selectedRoomIdx] || h.rooms[0];
    vp.innerHTML = `
      <div class="app-header">
        <button class="icon-btn" id="det-back">←</button>
        <strong>Hotel Details</strong>
        <button class="icon-btn" id="det-save">${isSaved ? "♥" : "♡"}</button>
      </div>
      <img src="${h.image}" alt="${h.name}" style="width:100%; height:175px; object-fit:cover; border-radius:16px;" />
      <div>
        <span class="badge badge-amber">★ ${h.rating} • Altitude ${h.altitude}</span>
        <h2 style="margin-top:6px;">${h.name}</h2>
        <p class="muted">${h.location}</p>
      </div>
      <div class="chip-row">
        ${h.amenities.map(a => `<span class="badge badge-green">✓ ${a}</span>`).join("")}
      </div>
      <strong>Choose Room Tier</strong>
      ${h.rooms.map((r, idx) => `
        <div class="card card-pad room-pick" data-idx="${idx}" style="cursor:pointer; border:2px solid ${idx === state.selectedRoomIdx ? 'var(--primary)' : 'var(--border)'}; background:${idx === state.selectedRoomIdx ? 'var(--primary-soft)' : 'var(--surface)'};">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>${r.tier}</strong>
            <strong>${pkr(r.price)}/nt</strong>
          </div>
        </div>
      `).join("")}
    `;
    sticky.innerHTML = `
      <div><span class="muted">Selected</span><br><strong>${pkr(room.price)} / night</strong></div>
      <button class="btn btn-primary" style="width:auto; padding:0 22px;" id="det-book-cta">Book Now →</button>
    `;
    document.getElementById("det-back").onclick = () => go("explore");
    document.getElementById("det-save").onclick = () => {
      const has = state.savedIds.includes(h.id);
      state.savedIds = has ? state.savedIds.filter(x => x !== h.id) : [...state.savedIds, h.id];
      saveState();
      toast(has ? "Removed from Saved" : "Saved!");
      render();
    };
    vp.querySelectorAll(".room-pick").forEach(el => el.onclick = () => { state.selectedRoomIdx = Number(el.dataset.idx); render(); });
    document.getElementById("det-book-cta").onclick = () => go("booking");
    return;
  }

  // Screen 6: Stay Dates & Add-ons
  if (state.screen === "booking") {
    const h = getHotel();
    const { room, subtotal } = calcTotal();
    vp.innerHTML = `
      <div class="app-header">
        <button class="icon-btn" id="bk-back">←</button>
        <strong>Customize Stay (1/2)</strong>
        <span style="width:42px;"></span>
      </div>
      <div class="card card-pad">
        <span class="badge badge-green">${h.region}</span>
        <strong>${h.name}</strong>
        <span class="muted">${room.tier} (${pkr(room.price)}/nt)</span>
      </div>
      <div class="card card-pad">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Number of Nights</strong>
          <div style="display:flex; gap:10px; align-items:center;">
            <button class="icon-btn" id="n-dec">−</button>
            <strong>${state.nights}</strong>
            <button class="icon-btn" id="n-inc">+</button>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>Guests</strong>
          <div style="display:flex; gap:10px; align-items:center;">
            <button class="icon-btn" id="g-dec">−</button>
            <strong>${state.guests}</strong>
            <button class="icon-btn" id="g-inc">+</button>
          </div>
        </div>
      </div>
      <div class="card card-pad">
        <strong>Mountain Add-ons</strong>
        <label style="display:flex; justify-content:space-between;">
          <span><input type="checkbox" id="ad-jeep" ${state.addons.jeep ? "checked" : ""} /> 4x4 Jeep Transfer</span>
          <strong>+PKR 3,500</strong>
        </label>
        <label style="display:flex; justify-content:space-between;">
          <span><input type="checkbox" id="ad-bf" ${state.addons.breakfast ? "checked" : ""} /> Local Breakfast</span>
          <strong>+PKR 1,800</strong>
        </label>
      </div>
    `;
    sticky.innerHTML = `
      <div><span class="muted">${state.nights} Nights Total</span><br><strong>${pkr(subtotal)}</strong></div>
      <button class="btn btn-primary" style="width:auto; padding:0 20px;" id="bk-next">Checkout →</button>
    `;
    document.getElementById("bk-back").onclick = () => go("details");
    document.getElementById("n-dec").onclick = () => { if (state.nights > 1) { state.nights--; render(); } };
    document.getElementById("n-inc").onclick = () => { state.nights++; render(); };
    document.getElementById("g-dec").onclick = () => { if (state.guests > 1) { state.guests--; render(); } };
    document.getElementById("g-inc").onclick = () => { state.guests++; render(); };
    document.getElementById("ad-jeep").onchange = e => { state.addons.jeep = e.target.checked; render(); };
    document.getElementById("ad-bf").onchange = e => { state.addons.breakfast = e.target.checked; render(); };
    document.getElementById("bk-next").onclick = () => go("checkout");
    return;
  }

  // Screen 7: Mobile Checkout
  if (state.screen === "checkout") {
    const h = getHotel();
    const { subtotal, net } = calcTotal();
    vp.innerHTML = `
      <div class="app-header">
        <button class="icon-btn" id="ck-back">←</button>
        <strong>Checkout (2/2)</strong>
        <span style="width:42px;"></span>
      </div>
      <div class="card card-pad">
        <strong>Payment Method</strong>
        <div class="chip-row">
          ${["Easypaisa", "JazzCash", "Card", "Pay at Hotel"].map(m =>
            `<button class="chip ${state.paymentMethod === m ? 'active' : ''}" data-pm="${m}">${m}</button>`
          ).join("")}
        </div>
        <div class="field">
          <label>Account / Reference</label>
          <input class="input" value="${state.paymentMethod === 'Pay at Hotel' ? 'Pay at Reception (CNIC)' : '0300-1234567'}" />
        </div>
      </div>
      <div class="card card-pad">
        <strong>Promo Code (Try NORTH10)</strong>
        <div style="display:flex; gap:8px;">
          <input id="m-promo" class="input" placeholder="NORTH10" />
          <button class="btn btn-secondary btn-sm" id="m-apply-p">Apply</button>
        </div>
      </div>
      <div class="card card-pad">
        <div style="display:flex; justify-content:space-between;"><span>Subtotal</span><strong>${pkr(subtotal)}</strong></div>
        <div style="display:flex; justify-content:space-between; color:var(--success);"><span>Discount</span><strong>-${pkr(state.discount)}</strong></div>
        <div style="display:flex; justify-content:space-between; font-size:1.1rem; border-top:1px solid var(--border); padding-top:8px;">
          <strong>Total Payable</strong><strong style="color:var(--primary);">${pkr(net)}</strong>
        </div>
      </div>
    `;
    sticky.innerHTML = `
      <button class="btn btn-primary" id="m-pay-btn">Confirm &amp; Pay ${pkr(net)}</button>
    `;
    document.getElementById("ck-back").onclick = () => go("booking");
    vp.querySelectorAll("[data-pm]").forEach(c => c.onclick = () => { state.paymentMethod = c.dataset.pm; render(); });
    document.getElementById("m-apply-p").onclick = () => {
      if (document.getElementById("m-promo").value.trim().toUpperCase() === "NORTH10") {
        state.discount = Math.round(subtotal * 0.1);
        toast("NORTH10 applied (10% off)!");
      } else {
        state.discount = 0;
        toast("Invalid code. Use NORTH10.");
      }
      render();
    };
    document.getElementById("m-pay-btn").onclick = () => {
      const id = "SS-MOB-" + Math.floor(100 + Math.random() * 900);
      const { room } = calcTotal();
      state.bookings.unshift({
        bookingId: id,
        hotelId: h.id,
        hotelName: h.name,
        region: h.region,
        roomTier: room.tier,
        nights: state.nights,
        guests: state.guests,
        total: net,
        paymentMethod: state.paymentMethod,
        status: "Upcoming",
        wifiPass: "SafarStay2026",
        roomNo: "Room 302"
      });
      state.activePassId = id;
      state.discount = 0;
      saveState();
      go("confirmation");
    };
    return;
  }

  // Screen 8: Confirmation
  if (state.screen === "confirmation") {
    const rec = state.bookings[0];
    vp.innerHTML = `
      <div class="card card-pad" style="text-align:center; margin-top:20px;">
        <div style="width:62px; height:62px; border-radius:50%; background:var(--primary-soft); color:var(--primary); display:grid; place-items:center; font-size:1.8rem; margin:0 auto;">✓</div>
        <h2>Booking Confirmed!</h2>
        <p class="muted">Reference: <strong>${rec.bookingId}</strong></p>
        <div style="background:var(--bg); padding:12px; border-radius:12px; text-align:left; display:grid; gap:6px; font-size:0.88rem;">
          <div><strong>Hotel:</strong> ${rec.hotelName}</div>
          <div><strong>Room:</strong> ${rec.roomTier}</div>
          <div><strong>Stay:</strong> ${rec.nights} Nights • ${rec.guests} Guests</div>
          <div><strong>Paid (${rec.paymentMethod}):</strong> ${pkr(rec.total)}</div>
        </div>
        <button class="btn btn-primary" id="cf-pass">Open Offline QR Pass</button>
        <button class="btn btn-secondary" id="cf-trips">View My Trips</button>
      </div>
    `;
    document.getElementById("cf-pass").onclick = () => go("pass");
    document.getElementById("cf-trips").onclick = () => go("trips");
    return;
  }

  // Screen 9: My Trips
  if (state.screen === "trips") {
    const list = state.bookings.filter(b => b.status === state.tripTab);
    vp.innerHTML = `
      <div class="app-header"><h2>My Trips</h2></div>
      <div class="chip-row">
        ${["Upcoming", "Completed", "Cancelled"].map(t =>
          `<button class="chip ${state.tripTab === t ? 'active' : ''}" data-tt="${t}">${t}</button>`
        ).join("")}
      </div>
      ${list.length === 0 ? `<div class="card card-pad"><span class="muted">No ${state.tripTab.toLowerCase()} trips.</span></div>` : ""}
      ${list.map(b => `
        <div class="card card-pad">
          <div style="display:flex; justify-content:space-between;">
            <strong>${b.bookingId}</strong>
            <span class="badge ${b.status === 'Upcoming' ? 'badge-green' : b.status === 'Completed' ? 'badge-amber' : 'badge-red'}">${b.status}</span>
          </div>
          <strong>${b.hotelName}</strong>
          <span class="muted">${b.roomTier} • ${b.nights} Nights • ${pkr(b.total)}</span>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-primary btn-sm view-pass" data-id="${b.bookingId}">QR Pass</button>
            ${b.status === "Upcoming" ? `<button class="btn btn-danger btn-sm mob-cancel" data-id="${b.bookingId}">Cancel</button>` : ""}
          </div>
        </div>
      `).join("")}
    `;
    vp.querySelectorAll("[data-tt]").forEach(c => c.onclick = () => { state.tripTab = c.dataset.tt; render(); });
    vp.querySelectorAll(".view-pass").forEach(b => b.onclick = () => { state.activePassId = b.dataset.id; go("pass"); });
    vp.querySelectorAll(".mob-cancel").forEach(b => b.onclick = () => {
      state.pendingCancelId = b.dataset.id;
      document.getElementById("sheet-content").innerHTML = `
        <h3>Cancel Trip ${state.pendingCancelId}?</h3>
        <p class="muted">Free cancellation applies if > 48 hrs before check-in.</p>
        <button class="btn btn-danger" id="confirm-mob-cancel">Yes, Cancel Trip</button>
        <button class="btn btn-secondary" id="abort-mob-cancel">Keep Booking</button>
      `;
      document.getElementById("sheet-backdrop").classList.add("open");
      document.getElementById("abort-mob-cancel").onclick = () => document.getElementById("sheet-backdrop").classList.remove("open");
      document.getElementById("confirm-mob-cancel").onclick = () => {
        state.bookings = state.bookings.map(x => x.bookingId === state.pendingCancelId ? { ...x, status: "Cancelled" } : x);
        saveState();
        document.getElementById("sheet-backdrop").classList.remove("open");
        toast("Trip cancelled");
        render();
      };
    });
    return;
  }

  // Screen 10: Digital QR Check-in Pass
  if (state.screen === "pass") {
    const b = state.bookings.find(x => x.bookingId === state.activePassId) || state.bookings[0];
    vp.innerHTML = `
      <div class="app-header">
        <h2>Offline QR Pass</h2>
        <span class="badge badge-green">Available Offline</span>
      </div>
      <div class="card card-pad" style="text-align:center;">
        <strong>${b.hotelName}</strong>
        <span class="muted">${b.region} • ${b.roomNo || "Room 204"}</span>
        <svg width="140" height="140" viewBox="0 0 96 96" style="margin:8px auto; border:1px solid var(--border); padding:8px; border-radius:12px; background:#fff;">
          <rect x="6" y="6" width="24" height="24" fill="#0f172a"/><rect x="11" y="11" width="14" height="14" fill="#fff"/><rect x="15" y="15" width="6" height="6" fill="#0f172a"/>
          <rect x="66" y="6" width="24" height="24" fill="#0f172a"/><rect x="71" y="11" width="14" height="14" fill="#fff"/><rect x="75" y="15" width="6" height="6" fill="#0f172a"/>
          <rect x="6" y="66" width="24" height="24" fill="#0f172a"/><rect x="11" y="71" width="14" height="14" fill="#fff"/><rect x="15" y="75" width="6" height="6" fill="#0f172a"/>
          <rect x="38" y="14" width="18" height="8" fill="#0f5132"/><rect x="38" y="38" width="22" height="22" fill="#0f5132"/>
          <rect x="66" y="42" width="22" height="12" fill="#0f172a"/><rect x="44" y="68" width="40" height="18" fill="#0f172a"/>
        </svg>
        <strong>${b.bookingId}</strong>
        <div style="background:var(--bg); padding:10px; border-radius:10px; text-align:left; font-size:0.86rem;">
          <div><strong>Room Tier:</strong> ${b.roomTier}</div>
          <div><strong>Hotel Wi-Fi:</strong> ${b.wifiPass || "HunzaPeak2026"}</div>
          <div><strong>Check-in Time:</strong> 2:00 PM</div>
        </div>
        <button class="btn btn-secondary" id="call-host-btn">☎ Call Hotel Reception</button>
      </div>
    `;
    document.getElementById("call-host-btn").onclick = () => toast("Dialing hotel desk: +92 345 5550192");
    return;
  }

  // Screen 11: Saved Stays
  if (state.screen === "saved") {
    const items = HOTELS.filter(h => state.savedIds.includes(h.id));
    vp.innerHTML = `
      <div class="app-header"><h2>Saved Stays (${items.length})</h2></div>
      ${items.length === 0 ? `<div class="card card-pad"><strong>No saved stays</strong><button class="btn btn-primary btn-sm" id="sv-exp">Explore Hotels</button></div>` : ""}
      ${items.map(h => `
        <div class="card">
          <img src="${h.image}" alt="${h.name}" style="width:100%; height:130px; object-fit:cover;" />
          <div class="card-pad">
            <strong>${h.name}</strong>
            <span class="muted">${h.region} • ${pkr(h.price)}/nt</span>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-primary btn-sm sv-book" data-id="${h.id}">Book</button>
              <button class="btn btn-secondary btn-sm sv-rem" data-id="${h.id}">Remove</button>
            </div>
          </div>
        </div>
      `).join("")}
    `;
    const se = document.getElementById("sv-exp");
    if (se) se.onclick = () => go("explore");
    vp.querySelectorAll(".sv-book").forEach(b => b.onclick = () => { state.selectedHotelId = b.dataset.id; go("details"); });
    vp.querySelectorAll(".sv-rem").forEach(b => b.onclick = () => {
      state.savedIds = state.savedIds.filter(x => x !== b.dataset.id);
      saveState();
      toast("Removed from Saved");
      render();
    });
    return;
  }

  // Screen 12: Profile & Accessibility
  if (state.screen === "profile") {
    const hc = localStorage.getItem("ssa_hc") === "1";
    const lg = localStorage.getItem("ssa_lg") === "1";
    vp.innerHTML = `
      <div class="app-header"><h2>Profile &amp; Settings</h2></div>
      <div class="card card-pad">
        <strong>${state.user ? state.user.name : "Ali Hamza"}</strong>
        <span class="muted">${state.user ? state.user.email : "ali.hamza@safarstay.pk"}</span>
        <span class="badge badge-green" style="align-self:flex-start;">Verified Traveler</span>
      </div>
      <div class="card card-pad">
        <strong>HCI Accessibility Controls</strong>
        <label style="display:flex; justify-content:space-between; align-items:center;">
          <span>High-Contrast Mode</span>
          <input type="checkbox" id="p-hc" ${hc ? "checked" : ""} />
        </label>
        <label style="display:flex; justify-content:space-between; align-items:center;">
          <span>Large Readable Text</span>
          <input type="checkbox" id="p-lg" ${lg ? "checked" : ""} />
        </label>
      </div>
      <div class="card card-pad">
        <strong>SaaS Partner Tools</strong>
        <p class="muted">Manage your mountain lodge bookings on our full web SaaS portal.</p>
        <button class="btn btn-secondary" id="p-saas-info">Preview SaaS Partner Summary</button>
      </div>
      <button class="btn btn-danger" id="p-logout">Sign Out</button>
    `;
    document.getElementById("p-hc").onchange = e => { localStorage.setItem("ssa_hc", e.target.checked ? "1" : "0"); render(); toast("Contrast updated"); };
    document.getElementById("p-lg").onchange = e => { localStorage.setItem("ssa_lg", e.target.checked ? "1" : "0"); render(); toast("Text size updated"); };
    document.getElementById("p-saas-info").onclick = () => toast("SaaS Occupancy: 84% • 6 Active Stays");
    document.getElementById("p-logout").onclick = () => {
      localStorage.removeItem("ssa_user");
      state.user = null;
      toast("Signed out");
      go("login");
    };
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => go(btn.dataset.tab));
  });
  document.getElementById("toggle-frame-btn").addEventListener("click", () => {
    document.body.classList.toggle("fullscreen-mode");
  });
  document.getElementById("sheet-backdrop").addEventListener("click", e => {
    if (e.target.id === "sheet-backdrop") e.target.classList.remove("open");
  });

  const hash = window.location.hash.replace("#", "");
  const validScreens = ["onboarding","login","home","explore","details","booking","checkout","confirmation","trips","pass","saved","profile"];
  if (validScreens.includes(hash)) state.screen = hash;
  render();
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}
