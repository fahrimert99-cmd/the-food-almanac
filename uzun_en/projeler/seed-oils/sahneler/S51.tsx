// Sahne 51 — ana sorunun cevabı: soru + cevap, sonra iltihap göstergeleri kartı.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tNo = K(1, "says no"), tSat = K(1, "replace saturated fat");
  const gec = c[2].bas - 0.25;
  const [sN, aN] = pop(t, tNo, 0.55);
  const [sS, aS] = pop(t, tSat, 0.55);
  const tKart = K(2, "more linoleic acid") - 0.2, tYok = K(2, "did not raise"), tIpucu = K(2, "apart from a weak hint");
  const pK = eout(ilerle(t, tKart, 0.5));
  const [sY, aY] = pop(t, tYok, 0.55);
  const aI = eout(ilerle(t, tIpucu, 0.5));
  const cevap = sol(t, gec);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [90, 70, 1740])}>
        <Etiket t={t} bas={K(2, "controlled trials")} metin="CONTROLLED TRIALS" capa={[1150, 850]} konum={[1420, 985 - 70]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(2, "linoleic acid")} metin="LINOLEIC ACID" capa={[540, 600]} konum={[250, 420]} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "seed oils")} bitis={gec} satirlar={["BAD FOR", "YOUR HEART?"]} x={1840} y={160} boyut={100} hiza="sag" />
      {/* 2. cümle: cevap */}
      {cevap > 0 && (
        <div style={{ position: "absolute", left: 1840, top: 340, transform: "translateX(-100%)", opacity: cevap,
          display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 16, whiteSpace: "nowrap" }}>
          <div style={{ opacity: aN, transform: `scale(${sN})`, transformOrigin: "100% 50%", background: RENK.yesil, color: "#fff",
            borderRadius: 18, padding: "6px 32px", fontFamily: ANTON, fontSize: 70 }}>MOSTLY NO</div>
          <div style={{ opacity: aS, transform: `scale(${sS})`, transformOrigin: "100% 50%", background: RENK.kagitAcik,
            border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800,
            fontSize: 28, color: RENK.lacivert }}>WHEN IT REPLACES SATURATED FAT</div>
        </div>
      )}
      {/* 3. cümle: iltihap göstergeleri */}
      {pK > 0 && (
        <div style={{ position: "absolute", left: 1090, top: 130, width: 750, opacity: pK, transform: `translateY(${(1 - pK) * 16}px)`,
          background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 24, padding: "22px 32px 26px",
          boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>INFLAMMATION MARKERS</div>
          <div style={{ opacity: aY, transform: `scale(${sY})`, transformOrigin: "0% 50%", fontFamily: ANTON, fontSize: 70,
            color: RENK.koyuYesil, lineHeight: 1.3, whiteSpace: "nowrap" }}>NO USUAL RISE</div>
          <div style={{ opacity: aI, borderTop: `2px dashed ${RENK.altin}`, paddingTop: 14, fontFamily: INTER, fontWeight: 600,
            fontSize: 30, color: RENK.lacivert }}>Weak hint only at very large increases</div>
        </div>
      )}
      <Ikon t={t} bas={tYok + 0.15} ad="onay" x={1840} y={135} boyut={84} />
    </>
  );
};

export default S51;
