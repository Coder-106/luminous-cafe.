import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Phone, MapPin, Star, Clock } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Reveal from "./Reveal";

// Gokarneshwor — Bagmati Corridor Rd area
const MAP_CENTER = [27.7150, 85.3620];

const darkIcon = L.divIcon({
  className: "",
  html: `<div style="width:14px;height:14px;border-radius:50%;background:#F2C94C;box-shadow:0 0 16px 4px rgba(242,201,76,0.6);border:2px solid #050505;"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

function DarkMap() {
  return (
    <div className="h-full min-h-[360px] rounded-xl overflow-hidden border border-white/10">
      <MapContainer
        center={MAP_CENTER}
        zoom={14}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%", background: "#050505" }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
        />
        <Marker position={MAP_CENTER} icon={darkIcon}>
          <Popup>
            <span style={{ color: "#050505", fontFamily: "sans-serif" }}>
              Luminous Cafe & Restaurant
            </span>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

function BookingForm() {
  const [phone, setPhone] = useState("");
  const [size, setSize] = useState("2");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setPhone("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="font-body text-xs tracking-[0.2em] uppercase text-platinum/40 mb-2 block">
          Phone Number
        </label>
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+977 ..."
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 font-body text-platinum placeholder:text-platinum/30 focus:border-amber/50 focus:outline-none transition-colors"
        />
      </div>
      <div>
        <label className="font-body text-xs tracking-[0.2em] uppercase text-platinum/40 mb-2 block">
          Party Size
        </label>
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 font-body text-platinum focus:border-amber/50 focus:outline-none transition-colors"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={n} className="bg-obsidian">
              {n} {n === 1 ? "Guest" : "Guests"}
            </option>
          ))}
          <option value="8+" className="bg-obsidian">8+ Guests</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full py-4 rounded-lg bg-amber/90 hover:bg-amber text-obsidian font-body text-sm font-medium tracking-[0.1em] uppercase transition-all duration-300 hover:scale-[1.02]"
      >
        {sent ? "Request Sent ✓" : "Request Reservation"}
      </button>
      <p className="text-center font-body text-xs text-platinum/30">
        We'll call to confirm your booking.
      </p>
    </form>
  );
}

export default function LocationFooter() {
  return (
    <section id="visit" className="relative py-24 md:py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="font-body text-xs tracking-[0.4em] uppercase text-amber/60 mb-4">Visit Us</p>
          <h2 className="font-heading font-light text-5xl md:text-7xl text-platinum tracking-[-0.02em]">
            Find your table in the dark
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Map */}
          <Reveal delay={0.1}>
            <DarkMap />
          </Reveal>

          {/* Booking + Info */}
          <Reveal delay={0.2}>
            <div className="glass rounded-xl p-8 md:p-10 h-full">
              <h3 className="font-heading text-3xl text-platinum mb-2">Reserve a Table</h3>
              <p className="font-body text-sm text-platinum/40 mb-8">
                Two fields. We'll handle the rest.
              </p>
              <BookingForm />

              <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber mt-0.5 shrink-0" />
                  <p className="font-body text-sm text-platinum/60 leading-relaxed">
                    P99M+W4V, Bagmati Corridor Rd, Gokarneshwor 44600
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-amber shrink-0" />
                  <a href="tel:+9779706222049" className="font-body text-sm text-platinum/60 hover:text-amber transition-colors">
                    +977 970-6222049
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-amber shrink-0" />
                  <p className="font-body text-sm text-platinum/60">
                    Daily · 11:00 AM — 11:00 PM
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-heading text-xl tracking-[0.15em] text-platinum/80">LUMINOUS</p>
        <p className="font-body text-xs text-platinum/30 tracking-wide">
          © 2026 Luminous Cafe & Restaurant · Gokarneshwor, Nepal
        </p>
      </div>
    </section>
  );
}