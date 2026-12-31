// Sahne 48 — ilaca devam, evde ölç, belirtide doktoru ara (liste açık defterin sayfalarında).
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [80, 70, 1760])}>
        {/* düğmedeki küçük sahte harfler örtülür */}
        <div style={{ position: "absolute", left: 602, top: 648, width: 44, height: 40, borderRadius: "50%",
          background: `radial-gradient(circle, #CFCBC2 60%, rgba(207,203,194,0) 100%)` }} />
        <Etiket t={t} bas={K(1, "Check your pressure")} capa={[520, 450]} konum={[330, 220]} metin="CHECK AT HOME" renk={RENK.yesil} />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "Keep taking")} metin="KEEP TAKING" x={975} y={400} boyut={66} hiza="orta" />
      <Not t={t} bas={K(0, "as prescribed")} metin="your medicine, as prescribed" x={975} y={460} boyut={28} hiza="orta" genislik={360} />
      <Baslik t={t} bas={K(1, "call your doctor")} metin="CALL YOUR DOCTOR" x={1490} y={340} boyut={50} renk={RENK.mercan} hiza="orta" />
      <Liste t={t} x={1300} y={420} boyut={34} aralik={96} isaret="nokta" genislik={360} ogeler={[
        { bas: K(1, "dizzy"), metin: "Dizzy", renk: RENK.mercan },
        { bas: K(1, "faint"), metin: "Faint", renk: RENK.mercan },
        { bas: K(1, "readings"), metin: "Readings unusually low", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S48;
