import React from "react";
import { Baslik, Kamera, Not, RENK, SP, INTER, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Listedeki sekiz yağ, sonra "Hateful Eight"
const YAGLAR: [string, string][] = [
  ["CANOLA", "canola"], ["CORN", "corn"], ["COTTONSEED", "cottonseed"], ["GRAPESEED", "grapeseed"],
  ["RICE BRAN", "rice bran"], ["SAFFLOWER", "safflower"], ["SOYBEAN", "soybean"], ["SUNFLOWER", "sunflower"],
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  const tOn = K(1, "Online");
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [20, 60, 1780])} />
      <Not t={t} bas={K(0, "usual list")} bitis={tOn - 0.2} metin="THE USUAL LIST" x={1460} y={180} boyut={30} renk={RENK.altin} hiza="orta" agirlik={800} />
      <Baslik t={t} bas={K(0, "eight")} bitis={tOn - 0.2} metin="8 OILS" x={1460} y={280} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tOn} metin={m.satirlar[0]} x={1460} y={190} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "Hateful")} metin={m.satirlar[1]} x={1460} y={300} boyut={104} hiza="orta" renk={RENK.mercan} />
      {YAGLAR.map(([ad, ifade], i) => {
        const [sc, al] = pop(t, K(0, ifade), 0.45);
        return (
          <div key={ad} style={{ position: "absolute", left: 1110 + (i % 2) * 370, top: 420 + Math.floor(i / 2) * 108, width: 340,
            transform: `scale(${sc})`, opacity: al * sol(t, 1e9), textAlign: "center", background: RENK.kagitAcik,
            border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "18px 0", fontFamily: INTER, fontWeight: 800,
            fontSize: 34, letterSpacing: 1.5, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{ad}</div>
        );
      })}
    </>
  );
};

export default S05;
