// Sahne 28 — iki grup ve ana soru: kalça boynunda kemik yoğunluğu.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, ANTON, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[1].bas - 0.2;
  const tBoyun = K(1, "neck of the hip");
  const pHalka = eout(ilerle(t, tBoyun, 0.7));
  const gruplar = [
    { bas: K(0, "Half took creatine"), ad: "CREATINE", renk: RENK.altin, x: 1190 },
    { bas: K(0, "half took placebo"), ad: "PLACEBO", renk: RENK.gri, x: 1610 },
  ];
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={690} cy={432} rx={150} ry={62} transform="rotate(14 690 432)" fill="none" stroke={RENK.mercan}
            strokeWidth={8} strokeDasharray="18 12" opacity={pHalka} />
        </svg>
        <Etiket t={t} bas={tBoyun} capa={[835, 455]} konum={[1150, 440]} metin="NECK OF THE HIP" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "creatine")} bitis={cik} capa={[1300, 800]} konum={[1020, 640]} metin="CREATINE" renk={RENK.altin} />
      </Kamera>
      {gruplar.map((g) => {
        const [sc, al] = pop(t, g.bas, 0.6);
        const a = al * sol(t, cik);
        return (
          <div key={g.ad} style={{ position: "absolute", left: g.x - 185, top: 200, width: 370, opacity: a, transform: `scale(${sc})`,
            background: "#FCF8EC", border: `4px solid ${g.renk}`, borderRadius: 26, padding: "16px 0 22px", textAlign: "center",
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 104, lineHeight: 1.1, color: g.renk }}>HALF</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: RENK.lacivert }}>{g.ad}</div>
          </div>
        );
      })}
      <Not t={t} bas={K(0, "fairly high dose")} bitis={cik} metin="Creatine at a fairly high dose" x={1400} y={470} hiza="orta" genislik={700} />
      <Baslik t={t} bas={K(1, "main question")} metin="THE MAIN QUESTION" x={1430} y={170} boyut={32} hiza="orta" renk={RENK.altin} font="inter" aralik={5} />
      <Baslik t={t} bas={K(1, "bone density")} metin="BONE DENSITY" x={1430} y={280} boyut={118} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "common site")} metin="A common site of serious fractures" x={1430} y={590} hiza="orta" genislik={720} />
    </>
  );
};

export default S28;
