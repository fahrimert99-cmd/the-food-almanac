// Sahne 50 — üçüncü fikir: haftada 75–150 dakika hareket.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const X = 1520;

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const [sc, al] = pop(t, K(0, "Three"), 0.4);
  const turler = [
    { m: "WALKING", bas: K(2, "walking"), w: 230 },
    { m: "STRENGTH", bas: K(2, "strength"), w: 250 },
    { m: "OR BOTH", bas: K(2, "or both"), w: 220 },
  ];
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(3, "walk")} capa={[390, 810]} konum={[250, 925]} metin="A WALK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "market")} capa={[900, 320]} konum={[1100, 180]} metin="TO THE MARKET" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "melon")} capa={[770, 650]} konum={[1180, 930]} metin="FOR A MELON" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: X - 48, top: 130, width: 96, height: 96, borderRadius: "50%", background: RENK.altin,
        color: "#fff", fontFamily: ANTON, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${sc})`, opacity: al }}>3</div>
      <Not t={t} bas={K(1, "Keep")} metin="keep moving" genislik={500} x={X} y={245} boyut={40} agirlik={800} hiza="orta" />
      <Baslik t={t} bas={K(2, "75")} metin={b?.satirlar[0] ?? ""} x={X} y={380} boyut={124} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "minutes")} metin={b?.satirlar[1] ?? ""} x={X} y={515} boyut={124} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(2, "a week")} metin="of exercise a week" genislik={500} x={X} y={600} boyut={36} hiza="orta" />
      <div style={{ position: "absolute", left: X - 390, width: 780, top: 690, display: "flex", justifyContent: "center", gap: 20 }}>
        {turler.map((o) => {
          const [k, a] = pop(t, o.bas, 0.4);
          return (
            <div key={o.m} style={{ width: o.w, textAlign: "center", padding: "14px 0", borderRadius: 999, background: RENK.kagitAcik,
              border: `3px solid ${RENK.yesil}`, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert,
              transform: `scale(${k})`, opacity: a }}>{o.m}</div>
          );
        })}
      </div>
      <Baslik t={t} bas={K(3, "start") - 0.35} metin="A START" x={X} y={840} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S50;
