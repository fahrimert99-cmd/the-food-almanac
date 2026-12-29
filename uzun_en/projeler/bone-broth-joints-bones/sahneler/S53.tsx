// Sahne 53 — özet 2: takviyelerde umut ve sınırlar; et suyu için deneme bulunamadı.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Collagen supplements")} capa={[430, 640]} konum={[240, 920]} metin="SUPPLEMENTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "broth")} capa={[1550, 620]} konum={[1640, 920]} metin="BROTH" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "some promise")} metin="SOME PROMISE" x={90} y={190} boyut={88} renk={RENK.koyuYesil} />
      {[{ m: "JOINTS", b: K(0, "joints"), x: 90 }, { m: "BONE DENSITY", b: K(0, "bone density"), x: 290 }].map((o) => {
        const [sc, al] = pop(t, o.b, 0.5);
        return (
          <div key={o.m} style={{ position: "absolute", left: o.x, top: 260, opacity: al, transform: `scale(${sc})` }}>
            <Hap metin={o.m} renk={RENK.yesil} boyut={30} />
          </div>
        );
      })}
      <Baslik t={t} bas={K(0, "real limits")} metin="REAL LIMITS" x={90} y={400} boyut={72} renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "no trial")} metin="NO TRIAL FOUND" x={1850} y={230} boyut={80} hiza="sag" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "broth")} metin="showing broth does the same" x={1850} y={292} hiza="sag" />
    </>
  );
};

export default S53;
