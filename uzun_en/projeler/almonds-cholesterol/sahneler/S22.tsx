// Sahne 22 — Toronto çalışması: üç atıştırmalık planı, her tabak adı söylenince etiketlenir.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYer = K(0, "Toronto"), tKisi = K(0, "27 adults"), tPlan = K(0, "three different"), tAy = K(0, "one month");
  const [sK, aK] = pop(t, tKisi, 0.5);
  const aAy = eout(ilerle(t, tAy, 0.5));
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "muffins")} metin="MUFFINS" capa={[375, 660]} konum={[390, 850]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "almonds,")} metin="ALMONDS" capa={[962, 685]} konum={[960, 850]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "half of each")} metin="HALF OF EACH" capa={[1530, 690]} konum={[1520, 850]} renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tYer} metin="A SECOND STUDY" x={960} y={150} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 960, top: 212, transform: `translate(-50%, 0) scale(${sK})`, opacity: aK,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert }}>
        27 ADULTS · HIGH CHOLESTEROL
      </div>
      {/* 3 plan, her biri bir ay */}
      {[375, 960, 1535].map((x, i) => {
        const [sc, al] = pop(t, tPlan + i * 0.18, 0.45);
        return (
          <div key={x} style={{ position: "absolute", left: x, top: 292, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: RENK.lacivert, color: "#fff", borderRadius: 12, padding: "6px 20px",
            fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3 }}>
            PLAN {i + 1}{aAy > 0 && <span style={{ opacity: aAy, color: "#F0D9A4" }}> · 1 MONTH</span>}
          </div>
        );
      })}
    </>
  );
};

export default S22;
