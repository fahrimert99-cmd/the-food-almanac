// Sahne 15 — kişiden kişiye fark.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// sandalyelerin üstünde soru işaretleri: kişiden kişiye değişim (şematik, veri yok)
const SANDALYE: [number, number, string][] = [
  [165, 270, RENK.yesil], [370, 205, RENK.altin], [795, 215, RENK.mercan], [1140, 215, RENK.lacivert],
  [1590, 190, RENK.altin], [1730, 270, RENK.yesil],
];

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tVar = K(1, "varies"), tRisk = K(1, "may affect"), tCalis = K(1, "still being studied");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        {/* sol alttaki imza kalıntısı */}
        <div style={{ position: "absolute", left: 20, top: 1030, width: 180, height: 60,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "these chemicals")} bitis={tRisk} capa={[960, 390]} konum={[960, 640]} metin="THESE CHEMICALS" renk={RENK.altin} />
        {SANDALYE.map(([x, y, r], i) => (
          <Ikon key={i} t={t} bas={tVar + i * 0.15} ad="soru" x={x} y={y} boyut={62} zemin={r} />
        ))}
      </Kamera>
      <div style={{ opacity: sol(t, c[1].bas - 0.1) }}>
        <Baslik renk={RENK.lacivert} t={t} bas={K(0, "people")} metin="PEOPLE DIFFER" x={960} y={110} boyut={96} hiza="orta" />
      </div>
      <Baslik renk={RENK.lacivert} t={t} bas={K(1, "break")} metin="BREAKDOWN VARIES" x={960} y={80} boyut={80} hiza="orta" />
      <Not t={t} bas={tVar} metin="from person to person" x={960} y={136} boyut={32} hiza="orta" genislik={600} />
      <AdimAkisi t={t} x={960} y={890} boyut={32} numarali={false} adimlar={[
        { bas: tRisk, metin: "MAY AFFECT RISK", renk: RENK.mercan },
        { bas: tCalis, metin: "STILL BEING STUDIED", renk: RENK.lacivert },
      ]} />
    </>
  );
};
export default S15;
