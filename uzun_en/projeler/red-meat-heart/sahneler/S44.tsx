// Sahne 44 — herkesin ihtiyacı aynı değil: daha çok / daha az / doktora sor.
import React from "react";
import { Baslik, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const kutular = [
    { bas: K(0, "exercise"), ok: "↑", baslik: "MAY NEED MORE", alt: "exercise or long-term illness", renk: RENK.yesil, y: 420 },
    { bas: K(1, "severe kidney"), ok: "↓", baslik: "MAY NEED LESS", alt: "severe kidney disease, no dialysis", renk: RENK.mercan, y: 590 },
  ];
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [10, 20, 1830])}>
        <Etiket t={t} bas={K(2, "doctor")} capa={[690, 440]} konum={[560, 150]} metin="ASK YOUR DOCTOR" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "kidney")} satirlar={b.satirlar} x={1500} y={170} boyut={104} hiza="orta" />
      <Baslik t={t} bas={0.2} bitis={K(1, "kidney") - 0.15} metin="PROTEIN NEEDS VARY" x={1500} y={230} boyut={70} hiza="orta" renk={RENK.lacivert} />
      {kutular.map((k) => {
        const p = eout(ilerle(t, k.bas, 0.5));
        return p > 0 && (
          <div key={k.ok} style={{ position: "absolute", left: 1190, top: k.y, width: 620, opacity: p, transform: `translateX(${(1 - p) * 30}px)`,
            display: "flex", alignItems: "center", gap: 24, background: "#FCF8EC", border: `4px solid ${k.renk}`, borderRadius: 24, padding: "18px 24px", boxSizing: "border-box" }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 70, color: k.renk }}>{k.ok}</div>
            <div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 38, color: k.renk }}>{k.baslik}</div>
              <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 26, color: RENK.lacivert }}>{k.alt}</div>
            </div>
          </div>
        );
      })}
      <Baslik t={t} bas={K(2, "your own number")} metin="YOUR OWN NUMBER" x={1500} y={830} boyut={58} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S44;
