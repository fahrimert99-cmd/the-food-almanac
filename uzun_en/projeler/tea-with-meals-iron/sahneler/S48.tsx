// Sahne 48 — derleme modeli: yardımcılar yeterliyse çok çay bile dengelenebilir; kaygı risk altındakiler için.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tModel = K(1, "Its model"), tRisk = K(2, "The concern");
  const [sc, al] = pop(t, K(1, "could offset"), 0.55);
  const aM = eout(ilerle(t, tModel, 0.5)) * (1 - eout(ilerle(t, tRisk - 0.3, 0.3)));
  const aR = eout(ilerle(t, tRisk, 0.5));
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "tea")} capa={[960, 330]} konum={[960, 110]} metin="TEA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "vitamin C")} bitis={tRisk - 0.2} capa={[380, 440]} konum={[190, 250]} metin="VITAMIN C" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "fish")} bitis={tRisk - 0.2} capa={[480, 850]} konum={[170, 620]} metin="FISH" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {aM > 0 && (
        <div style={{ position: "absolute", left: 960, top: 730, transform: "translateX(-50%)", width: 1180, opacity: aM, textAlign: "center",
          background: "#FCF8EC", border: `4px solid ${RENK.koyuYesil}`, borderRadius: 26, padding: "14px 20px 20px",
          boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>MODEL: ENOUGH VITAMIN C, MEAT, FISH OR POULTRY</div>
          <div style={{ fontFamily: ANTON, fontSize: 68, lineHeight: 1.2, color: RENK.koyuYesil, opacity: al, transform: `scale(${sc})` }}>COULD OFFSET EVEN A LOT OF TEA</div>
        </div>
      )}
      {aR > 0 && (
        <div style={{ position: "absolute", left: 960, top: 690, transform: `translate(-50%, ${(1 - aR) * 14}px)`, width: 1100, opacity: aR,
          textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "14px 20px 20px",
          boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: RENK.mercan }}>THE CONCERN</div>
          <div style={{ fontFamily: ANTON, fontSize: 70, lineHeight: 1.2, color: RENK.lacivert, opacity: eout(ilerle(t, K(2, "at risk") - 0.3, 0.4)) }}>PEOPLE ALREADY AT RISK</div>
          <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 34, color: RENK.lacivert, opacity: eout(ilerle(t, K(2, "who get little"), 0.4)) }}>who get little of those helpers</div>
        </div>
      )}
    </>
  );
};

export default S48;
