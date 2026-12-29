// Sahne 45 — kaplumbağa: acele yok; daha çok kilo kaybı, daha çok yağsız doku kaybı.
import React from "react";
import { AdimAkisi, Baslik, Hap, Kamera, RENK, SP, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sb, ab] = pop(t, K(0, "bigger"), 0.55);
  const [sn, an] = pop(t, K(1, "nine month"), 0.5);
  const tHedef = K(1, "so the largest");
  const [sh, ah] = pop(t, tHedef, 0.55);
  const kart = (sc: number, a: number): React.CSSProperties => ({ position: "absolute", left: 960, top: 112, opacity: a,
    transform: `translate(-50%, 0) scale(${sc})`, background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26,
    width: 1200, height: 130, boxShadow: "0 10px 26px rgba(48,40,34,0.2)" });
  return (
    <>
      {/* pencere alt kenarı y<=955: görselin altındaki sahte yazı dışarıda */}
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [200, 124, 1464], [250, 140, 1420])} />
      <div style={kart(sb, ab * sol(t, c[1].bas - 0.15))} />
      <Baslik t={t} bas={K(0, "bigger")} bitis={c[1].bas - 0.15} metin="BIGGER ISN'T ALWAYS BETTER" x={960} y={180} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 960, top: 70, transform: `translate(-50%, 0) scale(${sn})`, opacity: an * sol(t, tHedef - 0.2, 0.25), whiteSpace: "nowrap" }}>
        <Hap metin="NINE-MONTH TRIAL" renk={RENK.lacivert} />
      </div>
      <div style={{ opacity: 1 - ilerle(t, tHedef - 0.2, 0.3) }}>
        <AdimAkisi t={t} x={960} y={200} boyut={34} numarali={false} adimlar={[
          { bas: K(1, "lost more weight"), metin: "MORE WEIGHT LOST", renk: RENK.altin },
          { bas: K(1, "also lost"), metin: "MORE LEAN TISSUE LOST", renk: RENK.mercan },
        ]} />
      </div>
      <div style={kart(sh, ah)} />
      <Baslik t={t} bas={tHedef + 0.1} metin="BIGGEST DROP ISN'T THE GOAL" x={960} y={180} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S45;
