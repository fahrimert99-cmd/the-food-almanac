// Sahne 8 — kaynağı ne olursa olsun nitrit aynı bileşik.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAyni = K(1, "same compound"), tOde = K(2, "pay extra"), tCikis = tOde - 0.3;
  const kaynak = [
    { ad: "CELERY", x: 1250, bas: K(1, "celery"), renk: RENK.yesil },
    { ad: "FACTORY", x: 1680, bas: K(1, "factory"), renk: RENK.altin },
  ];
  const [sn, an] = pop(t, K(0, "nitrite"), 0.5);
  const a2 = sol(t, tCikis);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 50, 1780])}>
        <Etiket t={t} bas={K(2, "uncured meat")} capa={[430, 430]} konum={[350, 240]} metin="UNCURED" renk={RENK.mercan} boyut={32} />
      </Kamera>
      {/* iki kaynak -> tek molekül */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a2 }}>
        {kaynak.map((k) => {
          const p = eout(ilerle(t, k.bas + 0.15, 0.6));
          return p > 0 ? <line key={k.ad} x1={k.x} y1={540} x2={k.x + (1465 - k.x) * p} y2={540 + 170 * p}
            stroke={RENK.murekkep} strokeWidth={4} strokeDasharray="12 9" /> : null;
        })}
      </svg>
      {kaynak.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        return (
          <div key={k.ad} style={{ position: "absolute", left: k.x, top: 510, opacity: al * a2, transform: `translate(-50%, -50%) scale(${sc})` }}>
            <Hap metin={k.ad} renk={k.renk} boyut={34} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1465, top: 750, width: 320, padding: "22px 0", textAlign: "center", opacity: an * a2,
        transform: `translate(-50%, -50%) scale(${sn})`, background: RENK.lacivert, borderRadius: 999, color: "#fff",
        fontFamily: ANTON, fontSize: 68, letterSpacing: 3 }}>NITRITE</div>
      <BaslikBlok t={t} bas={tAyni} satirlar={s.meta.baslik!.satirlar} x={1465} y={220} boyut={110} hiza="orta" />
      <div style={{ position: "absolute", left: 1465, top: 570, transform: `translate(-50%, 0) scale(${pop(t, tOde, 0.5)[0]})`,
        opacity: pop(t, tOde, 0.5)[1], background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 24, padding: "20px 44px",
        fontFamily: ANTON, fontSize: 70, color: RENK.altin, whiteSpace: "nowrap" }}>PAYING EXTRA?</div>
      <Not t={t} bas={K(2, "may not get")} metin="You may not get what you expect." x={1465} y={750} boyut={36} hiza="orta" genislik={700} agirlik={800} />
    </>
  );
};

export default S08;
