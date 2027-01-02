// Sahne 35 — badem ilacın yerine geçmez; yemek bir ortaktır.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "keep taking"), 0.5);
  const pNot = eout(ilerle(t, K(1, "keep taking") - 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* ilaç kutusundaki sahte yazıyı kapak rengiyle örten yama */}
        <div style={{ position: "absolute", left: 304, top: 362, width: 150, height: 48, transform: "rotate(-17deg)", borderRadius: 20,
          background: "radial-gradient(ellipse closest-side, rgb(228,211,191) 0%, rgb(228,211,191) 82%, rgba(228,211,191,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "almonds")} capa={[885, 370]} konum={[1160, 640]} metin="ALMONDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "statin")} capa={[330, 560]} konum={[250, 190]} metin="YOUR PRESCRIPTION" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "don't replace")} satirlar={b.satirlar} x={1860} y={190} boyut={110} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 420, transform: `scale(${sc})`, transformOrigin: "100% 50%", opacity: al * pNot,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 22, padding: "18px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 34, color: RENK.lacivert, textAlign: "right" }}>Keep taking it.<br />
        <span style={{ fontWeight: 600, fontSize: 28 }}>{b.not}</span></div>
      <AdimAkisi t={t} x={1470} y={830} boyut={32} numarali={false} adimlar={[
        { bas: K(1, "think of food"), metin: "FOOD", renk: RENK.yesil },
        { bas: K(1, "partner"), metin: "A PARTNER", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S35;
