// Sahne 34 — dengeli değerlendirme: sağdaki boş kâğıtta iki "kanıt yok" kartı.
import React from "react";
import { BaslikBlok, Baslik, Kamera, ANTON, INTER, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kartlar = [
    { bas: K(1, "no proof"), alt: K(1, "one reheated meal"), metin: "that one reheated meal harms you", renk: RENK.yesil },
    { bas: K(2, "no proof"), alt: K(2, "lifetime"), metin: "that a lifetime of exposure is harmless", renk: RENK.altin },
  ];
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])} />
      {/* görselin sağ kenarındaki sert çizgi yumuşatılır */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 1080, right: 0,
        background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 24%, ${kagit(1)} 100%)` }} />
      <Baslik t={t} bas={K(0, "fair reading")} metin="OUR FAIR READING" x={1570} y={150} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <BaslikBlok t={t} bas={K(0, "fair reading") + 0.2} satirlar={s.meta.baslik?.satirlar ?? []} x={1570} y={240} boyut={94} hiza="orta" />
      {kartlar.map((k, i) => {
        const a = eout(ilerle(t, k.bas, 0.5));
        const b = eout(ilerle(t, k.alt, 0.5));
        return (
          <div key={i} style={{ position: "absolute", left: 1280, width: 580, top: 460 + i * 235, opacity: a,
            transform: `translateY(${(1 - a) * 18}px)`, background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 26,
            padding: "14px 24px 20px", boxSizing: "border-box", textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 58, color: k.renk }}>NO PROOF</div>
            <div style={{ opacity: b, fontFamily: INTER, fontWeight: 800, fontSize: 30, lineHeight: 1.25, color: RENK.lacivert }}>{k.metin}</div>
          </div>
        );
      })}
    </>
  );
};

export default S34;
