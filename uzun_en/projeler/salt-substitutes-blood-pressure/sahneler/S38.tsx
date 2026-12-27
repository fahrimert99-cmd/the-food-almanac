// Sahne 38: potasyum tutan idrar söktürücüler.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ilaclar = ["spironolactone", "amiloride", "triamterene"];
  const [sc, al] = pop(t, K(1, "hold on"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [30, 24, 1840], [0, 0, 1920])} />
      <Baslik t={t} bas={K(0, "medicines")} metin="NEXT: MEDICINES" x={1530} y={160} boyut={46} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={K(1, "Water pills")} metin={s.meta.baslik!.satirlar[0]} x={1530} y={290} boyut={120} renk={RENK.lacivert} hiza="orta" />
      {ilaclar.map((ad, i) => {
        const [is, ia] = pop(t, K(1, ad), 0.5);
        return (
          <div key={ad} style={{ position: "absolute", left: 1530, top: 400 + i * 100, transform: `translate(-50%,0) scale(${is})`, opacity: ia,
            width: 440, textAlign: "center", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "14px 0",
            fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.lacivert }}>{ad}</div>
        );
      })}
      <div style={{ position: "absolute", left: 1530, top: 730, transform: `translate(-50%,0) scale(${sc})`, opacity: al, textAlign: "center",
        fontFamily: ANTON, fontSize: 58, lineHeight: 1.25, color: RENK.mercan, whiteSpace: "nowrap" }}>THEY HOLD ON<br />TO POTASSIUM</div>
    </>
  );
};

export default S;
