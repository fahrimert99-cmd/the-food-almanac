// Sahne 7 — yağın türü: çoğu tekli doymamış, az kısmı doymuş (temsili şerit).
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDoy = K(1, "saturated");
  const p0 = eout(ilerle(t, K(1, "Only a small part") - 0.1, 0.9));
  const aD = eout(ilerle(t, tDoy, 0.5));
  const [sc, al] = pop(t, K(1, "push"), 0.55);
  const cikis = s.cumleler[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "that fat")} capa={[1190, 545]} konum={[1600, 430]} metin="ALMONDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "olive oil")} capa={[760, 560]} konum={[340, 440]} metin="OLIVE OIL" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "monounsaturated")} bitis={cikis} metin="MOSTLY MONOUNSATURATED" x={960} y={115} boyut={82}
        renk={RENK.koyuYesil} hiza="orta" />
      {p0 > 0 && (
        <>
          <div style={{ position: "absolute", left: 260, top: 66, width: 1180 * p0, height: 54, borderRadius: 14, overflow: "hidden",
            display: "flex", background: "#D9D3C4" }}>
            <div style={{ width: 760, flex: "none", background: RENK.yesil, color: "#fff", fontFamily: INTER, fontWeight: 800,
              fontSize: 27, letterSpacing: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>MONOUNSATURATED</div>
            <div style={{ width: 150, flex: "none", background: RENK.mercan, opacity: aD }} />
          </div>
          <div style={{ position: "absolute", left: 1095, top: 126, transform: "translateX(-50%)", opacity: aD, fontFamily: ANTON,
            fontSize: 42, color: RENK.mercan, whiteSpace: "nowrap" }}>SATURATED: SMALL PART</div>
          <div style={{ position: "absolute", left: 260, top: 28, opacity: p0, fontFamily: INTER, fontWeight: 800, fontSize: 22,
            letterSpacing: 2, color: RENK.altin }}>FAT IN ALMONDS · ILLUSTRATIVE</div>
        </>
      )}
      <div style={{ position: "absolute", left: 1670, top: 150, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 24, padding: "6px 30px 12px", textAlign: "center",
        whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, color: RENK.lacivert, paddingTop: 6 }}>saturated fat tends to</div>
        <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.2, color: RENK.mercan }}>PUSH LDL ↑</div>
      </div>
    </>
  );
};

export default S07;
