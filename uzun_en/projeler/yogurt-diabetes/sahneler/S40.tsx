// Sahne 40 — Yunan yoğurdunda daha az doğal şeker; protein tok tutar, kası destekler.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t5 = K(0, "5 and"), t13 = K(0, "13");
  const pk = eout(ilerle(t, K(0, "less natural sugar"), 0.6)) * sol(t, K(1, "muscle") - 0.4);
  const [sm, am] = pop(t, c[2].bas, 0.55);
  const satir = (bas: number, ad: string, deger: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, opacity: al,
        transform: `scale(${sc})`, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>
        <span>{ad}</span><span style={{ fontFamily: ANTON, fontSize: 68, color: renk, lineHeight: 1.1 }}>{deger}</span>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 34, 1800])}>
        {/* dambılın ucundaki sahte yazı: koyu yama */}
        <div style={{ position: "absolute", left: 1274, top: 878, width: 60, height: 68,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgb(92,91,86) 0%, rgb(92,91,86) 68%, rgba(92,91,86,0) 100%)" }} />
        <Etiket t={t} bas={K(1, "feel full")} bitis={c[2].bas - 0.1} capa={[520, 760]} konum={[250, 850]} metin="FEEL FULL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "muscle")} bitis={c[2].bas - 0.1} capa={[1530, 680]} konum={[1660, 420]} metin="SUPPORTS MUSCLE" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 1400, top: 130, width: 420, opacity: pk, background: "#FCF8EC",
        border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "14px 30px 16px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 3, color: RENK.altin }}>NATURAL SUGAR</div>
        {satir(t5, "Greek", "≈5.5 g", RENK.koyuYesil)}
        {satir(t13, "Regular", "≈13 g", RENK.mercan)}
      </div>
      <div style={{ position: "absolute", left: 1600, top: 150, transform: `translateX(-50%) scale(${sm})`, opacity: am, width: 480,
        background: RENK.lacivert, borderRadius: 26, padding: "16px 24px 22px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.15, color: "#fff" }}>CHECK YOUR CUP</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.altinAcik, opacity: eout(ilerle(t, K(2, "brands"), 0.4)) }}>brands differ</div>
      </div>
    </>
  );
};

export default S40;
