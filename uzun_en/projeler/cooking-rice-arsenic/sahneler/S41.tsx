// Sahne 41 — bebekler ve gebelik: FDA sınırı, tahıl çeşitliliği, demirle zenginleştirilmiş seçenekler.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kartlar = [
    { bas: K(0, "developing bodies"), ust: "DEVELOPING BODIES", alt: "More sensitive", renk: RENK.altin },
    { bas: K(1, "set a limit"), ust: "FDA", alt: "Limit for infant rice cereal", renk: RENK.mercan },
    { bas: K(2, "During pregnancy"), ust: "PREGNANCY", alt: "A variety of foods and grains", renk: RENK.lacivert },
    { bas: K(3, "iron-fortified"), ust: "FOR BABIES, IRON-FORTIFIED", alt: "Oat · barley · multigrain", renk: RENK.yesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 25, 1840])}>
        <Etiket t={t} bas={K(1, "rice cereal")} capa={[860, 420]} konum={[860, 80]} metin="RICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "oat")} capa={[450, 610]} konum={[260, 400]} metin="OAT CEREAL" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik?.satirlar ?? []} x={1840} y={180} boyut={96} hiza="sag" />
      {kartlar.map((k, i) => {
        const p = eout(ilerle(t, k.bas, 0.5));
        return (
          <div key={i} style={{ position: "absolute", left: 1220, top: 385 + i * 136, width: 620, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
            background: "#FCF8EC", borderLeft: `12px solid ${k.renk}`, borderRadius: 18, padding: "16px 26px", boxSizing: "border-box",
            boxShadow: "0 10px 26px rgba(48,40,34,0.16)", fontFamily: INTER }}>
            <div style={{ fontWeight: 800, fontSize: 24, letterSpacing: 2, color: k.renk }}>{k.ust}</div>
            <div style={{ fontWeight: 800, fontSize: 34, color: RENK.lacivert, marginTop: 4 }}>{k.alt}</div>
          </div>
        );
      })}
    </>
  );
};

export default S41;
