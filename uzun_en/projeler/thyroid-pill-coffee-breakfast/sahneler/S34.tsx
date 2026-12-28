// Sahne 34 — antasit ve sukralfat: şişeler etiketlenir, sonra doktora söyle listesi.
import React from "react";
import { Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1820])}>
        {/* defter kapağındaki sahte yazıyı deri rengi yama ile ört */}
        <div style={{ position: "absolute", left: 930, top: 500, width: 220, height: 120, transform: "rotate(18deg)",
          background: "radial-gradient(ellipse closest-side, #7c3f27 0%, rgba(124,63,39,0.97) 62%, rgba(124,63,39,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "antacids")} capa={[1112, 270]} konum={[850, 160]} metin="ANTACIDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "sucralfate")} capa={[1330, 280]} konum={[1620, 200]} metin="SUCRALFATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "monitoring")} capa={[660, 610]} konum={[330, 860]} metin="MONITORING" renk={RENK.yesil} />
      </Kamera>
      <Liste t={t} x={70} y={130} aralik={96} boyut={40} isaret="onay" genislik={720} ogeler={[
        { bas: K(2, "Don't stop"), metin: "Don't stop it on your own", renk: RENK.mercan },
        { bas: K(3, "Tell your doctor"), metin: "Tell your doctor" },
        { bas: K(3, "levels can"), metin: "Get levels checked" },
      ]} />
    </>
  );
};

export default S34;
