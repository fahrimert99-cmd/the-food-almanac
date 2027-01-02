// Sahne 51 — dördüncü fikir: evde ölçüm; adımlar söylendikçe listelenir.
import React from "react";
import { ANTON, Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1565;

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const [sc, al] = pop(t, K(0, "Four"), 0.4);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1850])}>
        <Etiket t={t} bas={K(1, "pressure")} capa={[400, 340]} konum={[330, 130]} metin="HOME MONITOR" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "readings")} capa={[860, 830]} konum={[1070, 925]} metin="YOUR READINGS" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: X - 48, top: 120, width: 96, height: 96, borderRadius: "50%", background: RENK.altin,
        color: "#fff", fontFamily: ANTON, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${sc})`, opacity: al }}>4</div>
      <Baslik t={t} bas={K(1, "Measure")} metin={b?.satirlar[0] ?? ""} x={X} y={300} boyut={116} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "home")} metin={b?.satirlar[1] ?? ""} x={X} y={425} boyut={116} renk={RENK.koyuYesil} hiza="orta" />
      <Liste t={t} x={1280} y={530} aralik={100} boyut={36} genislik={620} ogeler={[
        { bas: K(2, "Sit quietly"), metin: "Sit quietly first" },
        { bas: K(2, "validated"), metin: "Validated arm cuff" },
        { bas: K(2, "write"), metin: "Write readings down" },
        { bas: K(2, "share"), metin: "Share with your doctor" },
      ]} />
    </>
  );
};

export default S51;
