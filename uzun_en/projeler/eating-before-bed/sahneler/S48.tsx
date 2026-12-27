// Sahne 48 — sonuç: 40 g plaseboya karşı, 20 g belirsiz, tek gece
import React from "react";
import { ANTON, BaslikBlok, INTER, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { bas: K(0, "faster overnight"), ust: "40 g", alt: "faster than placebo, overnight", ad: "onay" as const, renk: RENK.yesil },
    { bas: K(1, "Twenty grams"), ust: "20 g", alt: "no clear effect", ad: "soru" as const, renk: RENK.altin },
    { bas: K(2, "doesn't prove"), ust: "ONE NIGHT", alt: "stronger muscles not proven", ad: "uyari" as const, renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        {/* ağırlık plakasındaki sahte yazı */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx={251} cy={832} rx={33} ry={66} transform="rotate(-10 251 832)" fill="#77787a" stroke="#242424" strokeWidth={4} />
          <ellipse cx={243} cy={836} rx={17} ry={27} fill="#b9bab9" stroke="#242424" strokeWidth={4} />
        </svg>
      </Kamera>
      <BaslikBlok t={t} bas={0.15} satirlar={s.meta.baslik!.satirlar} x={1010} y={150} boyut={100} />
      <Not t={t} bas={0.7} metin={s.meta.baslik!.not!} x={1014} y={315} boyut={34} renk={RENK.gri} />
      {satirlar.map((r, i) => {
        const a = eout(ilerle(t, r.bas, 0.5));
        return (
          <React.Fragment key={r.ust}>
            <div style={{ position: "absolute", left: 1010, top: 405 + i * 170, width: 850, height: 140, boxSizing: "border-box",
              opacity: a, transform: `translateX(${(1 - a) * 40}px)`, background: "#FCF8EC", border: `4px solid ${r.renk}`,
              borderRadius: 26, paddingLeft: 140, display: "flex", flexDirection: "column", justifyContent: "center",
              boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
              <div style={{ fontFamily: ANTON, fontSize: 58, lineHeight: 1.1, color: r.renk }}>{r.ust}</div>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{r.alt}</div>
            </div>
            <Ikon t={t} bas={r.bas + 0.2} ad={r.ad} x={1084} y={475 + i * 170} zemin={r.renk} />
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S48;
