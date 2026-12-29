// Sahne 38 — ön yüz ifadeleri: her kutunun üstünde tanım kartı.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; deger: number; x: number; y: number; ad: string; sayi: string; alt: string; renk: string }> = ({
  t, bas, deger, x, y, ad, sayi, alt, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.55);
  const [sc2, al2] = pop(t, deger, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 420, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 12px 18px", textAlign: "center",
      boxShadow: "0 12px 28px rgba(48,40,34,0.22)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>{ad}</div>
      <div style={{ transform: `scale(${sc2})`, opacity: al2 }}>
        <div style={{ fontFamily: ANTON, fontSize: 84, lineHeight: 1.15, color: renk }}>{sayi}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 25, lineHeight: 1.3, color: RENK.lacivert }}>{alt}</div>
      </div>
    </div>
  );
};

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Kart t={t} bas={K(1, "Reduced sodium")} deger={K(1, "a quarter less")} x={555} y={440} ad="REDUCED SODIUM" sayi="¼ LESS"
          alt="at least, vs. the regular version" renk={RENK.altin} />
        <Kart t={t} bas={K(2, "Low sodium")} deger={K(2, "140")} x={1048} y={600} ad="LOW SODIUM" sayi="≤140 mg"
          alt="per serving" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "words on the front")} metin="THE WORDS ON THE FRONT" x={960} y={80} boyut={72} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S38;
