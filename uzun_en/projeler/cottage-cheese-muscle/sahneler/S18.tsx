// Sahne 18 — 2018 denemesinin düzeni: 41 erkek, 12 hafta, iki grup.
import React from "react";
import { Baslik, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, Img, staticFile } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gruplar = [
    { bas: K(1, "Half"), ad: "HALF", metin: "21 g PROTEIN DRINK", alt: "after workouts", alt2: "and before bed", renk: RENK.yesil, y: 540 },
    { bas: K(2, "The others"), ad: "THE OTHERS", metin: "PLACEBO", renk: "#77746E", y: 750 },
  ];
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* plakalardaki sahte yazılar: görselin bulanık kopyasıyla silinir */}
        {[[197, 452, 36, 30], [203, 522, 28, 28]].map(([x, y, rx, ry], i) => (
          <Img key={i} src={staticFile("img/tam/18.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080,
            filter: "blur(9px)", clipPath: `ellipse(${rx}px ${ry}px at ${x}px ${y}px)` }} />
        ))}
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "41 men")} vurgu="41" not="MEN" x={1240} y={130} genislik={300} />
      <VurguRozet t={t} bas={K(0, "average age")} vurgu="70" not="AVERAGE AGE" x={1600} y={130} genislik={300} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "12 weeks")} metin={s.meta.baslik!.satirlar[0]} x={1420} y={405} boyut={112} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "strength training") } metin="STRENGTH TRAINING" renk={RENK.lacivert} x={520} y={220} boyut={64} hiza="orta" />
      {gruplar.map((g) => {
        const [sc, al] = pop(t, g.bas, 0.55);
        return (
          <div key={g.ad} style={{ position: "absolute", left: 1090, top: g.y, width: 660, opacity: al, transform: `scale(${sc})`,
            background: "#FCF8EC", border: `4px solid ${g.renk}`, borderRadius: 24, padding: "16px 30px", fontFamily: INTER,
            boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: 4, color: g.renk }}>{g.ad}</div>
            <div style={{ fontWeight: 800, fontSize: 46, color: RENK.lacivert }}>{g.metin}</div>
            {g.alt && <div style={{ fontWeight: 600, fontSize: 28, color: RENK.lacivert }}>
              <span style={{ opacity: pop(t, K(1, "after workouts"), 0.4)[1] }}>{g.alt} </span>
              <span style={{ opacity: pop(t, K(1, "before bed"), 0.4)[1] }}>{g.alt2}</span>
            </div>}
          </div>
        );
      })}
    </>
  );
};

export default S18;
