
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

const translations = {
  EN: {
    subtitle: "Authentic Turkish Cuisine",
    welcome: "Welcome to Palace Istanbul Kebab",
    description: "Discover the taste of Istanbul in Pattaya.",
    menu: "Our Menu",
    loading: "Menu connection will be activated soon.",
    location: "Pattaya, Thailand",
    order: "Order Online"
  },
  TH: {
    subtitle: "อาหารตุรกีต้นตำรับ",
    welcome: "ยินดีต้อนรับสู่ Palace Istanbul Kebab",
    description: "สัมผัสรสชาติอิสตันบูลใจกลางพัทยา",
    menu: "เมนูอาหาร",
    loading: "กำลังเตรียมเชื่อมต่อเมนูอาหาร",
    location: "พัทยา ประเทศไทย",
    order: "สั่งอาหารออนไลน์"
  },
  TR: {
    subtitle: "Geleneksel Türk Mutfağı",
    welcome: "Palace Istanbul Kebab'a Hoş Geldiniz",
    description: "Pattaya'da İstanbul lezzetini keşfedin.",
    menu: "Menümüz",
    loading: "Menü bağlantısı yakında etkinleştirilecek.",
    location: "Pattaya, Tayland",
    order: "Online Sipariş"
  }
};

function App() {
  const [lang, setLang] = useState("EN");
  const t = translations[lang];

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#171717",
      color: "#fff",
      fontFamily: "Arial, sans-serif",
      textAlign: "center"
    },
    header: {
      padding: "22px 12px",
      borderBottom: "1px solid #444",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "12px"
    },
    brand: {
      color: "#d7ad65",
      fontSize: "20px",
      fontWeight: "bold"
    },
    button: {
      background: "#d7ad65",
      color: "#171717",
      border: "none",
      borderRadius: "6px",
      padding: "10px 16px",
      margin: "4px",
      cursor: "pointer",
      fontWeight: "bold"
    },
    hero: {
      padding: "90px 20px",
      background: "linear-gradient(135deg,#292019,#171717)"
    },
    title: {
      color: "#e0b66d",
      fontSize: "clamp(30px,6vw,52px)",
      margin: "15px 0"
    },
    section: {
      padding: "55px 20px"
    },
    panel: {
      maxWidth: "600px",
      margin: "25px auto",
      padding: "30px",
      border: "1px solid #765b37",
      borderRadius: "12px"
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          PALACE ISTANBUL KEBAB
        </div>
        <div>
          {["EN", "TH", "TR"].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                ...styles.button,
                background: lang === l ? "#d7ad65" : "#444",
                color: "#fff"
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </header>

      <main>
        <section style={styles.hero}>
          <div style={{ fontSize: "42px" }}>🍽️</div>
          <p style={{ color: "#d7ad65" }}>
            {t.subtitle}
          </p>
          <h1 style={styles.title}>
            {t.welcome}
          </h1>
          <p style={{ fontSize: "18px", color: "#ddd" }}>
            {t.description}
          </p>
          <button
            style={styles.button}
            onClick={() =>
              document.getElementById("menu").scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            {t.order}
          </button>
        </section>

        <section id="menu" style={styles.section}>
          <h2 style={styles.title}>{t.menu}</h2>
          <div style={styles.panel}>
            <div style={{ fontSize: "32px" }}>🥙</div>
            <p>{t.loading}</p>
            <p style={{ color: "#aaa", fontSize: "13px" }}>
              {t.location}
            </p>
          </div>
        </section>
      </main>

      <footer style={{
        padding: "25px",
        borderTop: "1px solid #444",
        color: "#aaa"
      }}>
        © 2026 Palace Istanbul Kebab
        <br />
        Pattaya, Thailand
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
