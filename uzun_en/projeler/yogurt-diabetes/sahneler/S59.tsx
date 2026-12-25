// Sahne 59 — yürüyüş, beslenme, doktor kontrolü; yoğurt küçük bir parça.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYuru = K(0, "walking"), tYe = K(0, "eating well"), tDr = K(0, "seeing your doctor"), tSeker = K(0, "blood sugar checks");
  const son = K(1, "A cup") - 0.2;
  const tYogurt = K(1, "yogurt"), tKucuk = K(1, "small, pleasant part");
  const [sc1, a1] = pop(t, tDr, 0.5);
  const [sc2, a2] = pop(t, tKucuk, 0.55);
  const kart: React.CSSProperties = {
    position: "absolute", left: 960, top: 52, width: 760, marginLeft: -380, textAlign: "center", background: "#FCF8EC",
    borderRadius: 26, padding: "14px 10px 18px", boxShadow: "0 10px 26px rgba(48,40,34,0.22)",
  };
  const ust: React.CSSProperties = { fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert };
  const ana: React.CSSProperties = { fontFamily: ANTON, fontSize: 66, lineHeight: 1.2, color: RENK.koyuYesil, whiteSpace: "nowrap" };
  return (
    <>
      {/* pencere çizim çerçevesinin içinde kalır */}
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [125, 102, 1590], [190, 124, 1500])}>
        <Etiket t={t} bas={tYuru} bitis={son} capa={[1400, 830]} konum={[1500, 560]} metin="KEEP WALKING" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tYe} bitis={son} capa={[830, 540]} konum={[560, 750]} metin="EAT WELL" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tYogurt} capa={[780, 600]} konum={[620, 800]} metin="YOGURT" renk={RENK.altin} boyut={32} />
      </Kamera>
      {t >= tDr && (
        <div style={{ ...kart, opacity: a1 * sol(t, son), transform: `scale(${sc1})`, border: `4px solid ${RENK.lacivert}` }}>
          <div style={ana}>SEE YOUR DOCTOR</div>
          {t >= tSeker && <div style={ust}>FOR BLOOD SUGAR CHECKS</div>}
        </div>
      )}
      {t >= tKucuk && (
        <div style={{ ...kart, opacity: a2, transform: `scale(${sc2})`, border: `4px solid ${RENK.altin}` }}>
          <div style={ust}>A CUP OF YOGURT</div>
          <div style={ana}>A SMALL, PLEASANT PART</div>
        </div>
      )}
    </>
  );
};

export default S59;
