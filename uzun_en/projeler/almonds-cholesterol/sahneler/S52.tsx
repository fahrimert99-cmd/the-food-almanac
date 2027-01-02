// Sahne 52 — çiğneme/yutma güçlüğü: önce diş hekimi ya da doktor; boğulma riski.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kisiler = [
    { bas: K(0, "dentist"), metin: "DENTIST", y: 470 },
    { bas: K(0, "doctor"), metin: "DOCTOR", y: 560 },
  ];
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [40, 30, 1840], [80, 60, 1750])}>
        <Etiket t={t} bas={K(0, "small hard")} metin="SMALL HARD PIECES" renk={RENK.mercan} capa={[1050, 730]} konum={[520, 850]} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "chewing")} satirlar={["CHEWING OR SWALLOWING", "DIFFICULT?"]} x={60} y={110} boyut={64} />
      <Not t={t} bas={K(0, "talk with")} metin="TALK FIRST WITH" x={150} y={420} hiza="orta" boyut={22} agirlik={800} genislik={240} />
      {kisiler.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        return (
          <div key={k.metin} style={{ position: "absolute", left: 150, top: k.y, opacity: al, transform: `translate(-50%, 0) scale(${sc})` }}>
            <Hap metin={k.metin} renk={RENK.yesil} boyut={32} />
          </div>
        );
      })}
      <Ikon t={t} bas={K(0, "choking")} ad="uyari" x={1740} y={620} boyut={120} zemin={RENK.mercan} />
      <Not t={t} bas={K(0, "choking")} metin="CHOKING RISK" x={1740} y={705} hiza="orta" boyut={36} agirlik={800} renk={RENK.mercan} genislik={300} />
    </>
  );
};

export default S52;
