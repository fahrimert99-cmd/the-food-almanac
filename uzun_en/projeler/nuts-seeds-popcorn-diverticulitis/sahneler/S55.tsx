// Sahne 55 — alevlenme farklı: berrak sıvı, tıbbi bakım, uyarı işaretleri.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, ANTON } from "../kutuphane";

const UYARI = [
  { ifade: "fever", metin: "FEVER" },
  { ifade: "bleeding", metin: "BLEEDING" },
  { ifade: "worsening pain", metin: "WORSENING PAIN" },
];

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const uyari = K(1, "warning signs");
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [64, 30, 1800])}>
        <Etiket t={t} bas={K(0, "short-term")} capa={[520, 560]} konum={[320, 370]} metin="SHORT-TERM LIQUIDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "medical care")} bitis={K(1, "call") - 0.3} capa={[1400, 700]} konum={[1670, 790]} metin="MEDICAL CARE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "call")} capa={[1400, 700]} konum={[1650, 790]} metin="CALL PROMPTLY" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "flare")} bitis={uyari - 0.35} metin="A FLARE IS DIFFERENT" renk={RENK.lacivert} x={960} y={125} boyut={88}
        hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center", gap: 28 }}>
        {UYARI.map((u) => {
          const [sc, al] = pop(t, K(1, u.ifade), 0.5);
          return (
            <div key={u.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik,
              border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "8px 34px",
              color: RENK.mercan, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
              <span style={{ fontFamily: ANTON, fontSize: 46, letterSpacing: 2 }}>{u.metin}</span>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S55;
