import React, { useEffect, useState } from "react";
import { MapPin, CalendarDays, Clock3, Heart, Flower2, ExternalLink, Check } from "lucide-react";

const WEDDING_DATE = new Date("2027-11-17T08:00:00+07:00");
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Desa+Kapringan%2C+Kecamatan+Kerangkeng%2C+Kabupaten+Indramayu";

function countdown() {
  const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  return {
    hari: Math.floor(diff / 86400000),
    jam: Math.floor((diff / 3600000) % 24),
    menit: Math.floor((diff / 60000) % 60),
    detik: Math.floor((diff / 1000) % 60),
  };
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [time, setTime] = useState(countdown);
  const [attendance, setAttendance] = useState("");
  const [guest, setGuest] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(countdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  function submitWish(e) {
    e.preventDefault();
    if (!guest.trim() || !message.trim()) return;
    setSent(true);
  }

  return (
    <main>
      <div className="petal petal-one">✿</div><div className="petal petal-two">✿</div>
      {!opened && (
        <section className="cover">
          <div className="cover-art">
            <div className="sun"></div>
            <div className="mountain mountain-back"></div>
            <div className="mountain mountain-front"></div>
            <div className="branch">✿　✿<br/>　╲│╱<br/>　 │</div>
          </div>
          <p className="eyebrow">THE WEDDING CELEBRATION</p>
          <h1>Ahmad Muzaki <span>&</span><br/>Putri Tejawati Ellyzabeth</h1>
          <p className="cover-date">17 · 11 · 2027</p>
          <div className="invite-to">Kepada Yth.<br/><strong>Tamu Undangan</strong></div>
          <button className="primary-btn" onClick={() => setOpened(true)}>Buka Undangan <span>↗</span></button>
        </section>
      )}

      <header className="hero">
        <div className="hero-art">
          <div className="hero-sun"></div>
          <div className="torii"><i></i><b></b><em></em></div>
          <div className="hero-mountain"></div>
          <div className="hero-branch">✿　✿　✿</div>
        </div>
        <p className="eyebrow">WE ARE GETTING MARRIED</p>
        <h1>Ahmad Muzaki <span>&</span><br/>Putri Tejawati Ellyzabeth</h1>
        <p className="date-line">Rabu, 17 November 2027</p>
        <p className="intro">Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan menjadi bagian dari hari istimewa kami.</p>
        <a className="text-link" href="#acara">Lihat detail acara ↓</a>
      </header>

      <section className="quote section">
        <Flower2 size={25} strokeWidth={1.2}/>
        <p>“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup, agar kamu merasa tenteram dan saling mengasihi.”</p>
        <small>QS. Ar-Rum: 21</small>
      </section>

      <section className="couple section">
        <p className="eyebrow">THE BRIDE & THE GROOM</p>
        <h2>Dua hati, satu tujuan.</h2>
        <div className="names">
          <article><div className="initial">A</div><h3>Ahmad Muzaki</h3><p>Putra dari keluarga<br/>mempelai pria</p></article>
          <div className="ampersand">&</div>
          <article><div className="initial">P</div><h3>Putri Tejawati Ellyzabeth</h3><p>Putri dari keluarga<br/>mempelai wanita</p></article>
        </div>
      </section>

      <section className="event section" id="acara">
        <p className="eyebrow">SAVE THE DATE</p>
        <h2>Rangkaian Acara</h2>
        <div className="event-card">
          <span className="event-icon"><CalendarDays/></span>
          <h3>Akad Nikah</h3>
          <p><CalendarDays size={16}/> Rabu, 17 November 2027</p>
          <p><Clock3 size={16}/> Pukul 08.00 WIB – selesai</p>
          <p><MapPin size={16}/> Kediaman keluarga mempelai</p>
        </div>
        <div className="event-card">
          <span className="event-icon"><Heart/></span>
          <h3>Resepsi Pernikahan</h3>
          <p><CalendarDays size={16}/> Rabu, 17 November 2027</p>
          <p><Clock3 size={16}/> Pukul 10.00 WIB – selesai</p>
          <p><MapPin size={16}/> Desa Kapringan, Kecamatan Kerangkeng,<br/>Kabupaten Indramayu, Jawa Barat</p>
        </div>
        <a className="primary-btn map-btn" href={MAP_URL} target="_blank" rel="noreferrer">Lihat Lokasi <ExternalLink size={16}/></a>
      </section>

      <section className="countdown-section section">
        <p className="eyebrow">COUNTING THE DAYS</p>
        <h2>Menuju Hari Bahagia</h2>
        <div className="countdown">
          {Object.entries(time).map(([label, value]) => <div key={label}><strong>{String(value).padStart(2,"0")}</strong><small>{label}</small></div>)}
        </div>
      </section>

      <section className="rsvp section">
        <p className="eyebrow">WISHES & RSVP</p>
        <h2>Doa dan Kehadiran</h2>
        <p className="muted">Tuliskan doa dan konfirmasi kehadiran untuk kedua mempelai.</p>
        {sent ? <div className="success"><Check/> Terima kasih, {guest}! Pesanmu sudah tercatat di halaman ini.</div> : (
          <form onSubmit={submitWish}>
            <label>Nama<input value={guest} onChange={e=>setGuest(e.target.value)} placeholder="Nama kamu" required/></label>
            <label>Konfirmasi kehadiran<select value={attendance} onChange={e=>setAttendance(e.target.value)}><option value="">Pilih konfirmasi</option><option>Insyaallah hadir</option><option>Belum bisa hadir</option></select></label>
            <label>Ucapan & doa<textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tuliskan doa terbaik..." rows="4" required/></label>
            <button className="primary-btn" type="submit">Kirim Ucapan <span>♡</span></button>
          </form>
        )}
        <p className="note">Catatan: formulir ini masih demo dan belum mengirim data ke database atau WhatsApp.</p>
      </section>

      <footer>
        <div className="footer-flower">✿</div>
        <p>Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
        <h2>Muzaki <span>&</span> Putri</h2>
        <small>17 · 11 · 2027</small>
        <div className="footer-line"></div>
        <small>Terima kasih atas doa dan restunya.</small>
      </footer>
    </main>
  );
}