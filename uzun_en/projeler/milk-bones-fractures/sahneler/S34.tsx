// Sahne 34 — süt, yoğurt, peynir: bu bir süt ürünleri denemesi.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = K(1, "So");
  const [sc, al] = pop(t, K(0, "did not differ"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "yogurt")} capa={[1330, 440]} konum={[1700, 270]} metin="YOGURT" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "cheese")} capa={[1370, 800]} konum={[1710, 850]} metin="CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "milk intake")} capa={[450, 420]} konum={[180, 290]} metin="MILK" renk={RENK.lacivert} />
      </Kamera>
      {t < tSon + 0.3 && (
        <div style={{ position: "absolute", left: 960, top: 30, transform: `translate(-50%,0) scale(${sc})`, opacity: al * (t < tSon ? 1 : 1 - (t - tSon) / 0.3),
          background: RENK.kagitAcik, border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "6px 34px 10px", whiteSpace: "nowrap",
          fontFamily: ANTON, fontSize: 54, color: RENK.lacivert }}>MILK INTAKE: <span style={{ color: RENK.mercan }}>NO DIFFERENCE</span></div>
      )}
      <Baslik t={t} bas={K(1, "test of dairy")} metin="A TEST OF DAIRY FOODS" x={960} y={70} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1650, top: 150, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "not of milk"), 0.4)) }}>
        <Hap metin="NOT MILK ALONE" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S34;
