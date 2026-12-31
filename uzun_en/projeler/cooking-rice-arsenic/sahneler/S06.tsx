// Sahne 6 — mikroskop solda; sağda inorganik arsenik ve ajans sınıflaması.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sa, aa] = pop(t, K(1, "World Health"), 0.6);
  const [sv, av] = pop(t, K(1, "a cause"), 0.6);
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 45, 1830], [30, 70, 1750])} />
      <Not t={t} bas={K(0, "worries")} metin="THE FORM THAT WORRIES SCIENTISTS" x={1390} y={140} hiza="orta" boyut={32}
        renk={RENK.altin} agirlik={800} genislik={800} />
      <BaslikBlok t={t} bas={K(0, "inorganic")} satirlar={s.meta.baslik!.satirlar} x={1390} y={275} boyut={130} hiza="orta" />
      <div style={{ position: "absolute", left: 1390, top: 540, width: 760, transform: `translate(-50%, 0) scale(${sa})`, opacity: aa,
        background: RENK.lacivert, borderRadius: 26, padding: "22px 30px", textAlign: "center", fontFamily: INTER, fontWeight: 800,
        fontSize: 34, lineHeight: 1.3, color: "#fff" }}>World Health Organization<br />cancer research agency</div>
      <div style={{ position: "absolute", left: 1390, top: 720, width: 760, transform: `translate(-50%, 0) scale(${sv})`, opacity: av,
        background: "#FCF8EC", border: `5px solid ${RENK.mercan}`, borderRadius: 26, padding: "18px 30px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.lacivert }}>CLASSED AS</div>
        <div style={{ fontFamily: ANTON, fontSize: 56, color: RENK.mercan, lineHeight: 1.2 }}>A CAUSE OF CANCER IN PEOPLE</div>
      </div>
    </>
  );
};

export default S06;
