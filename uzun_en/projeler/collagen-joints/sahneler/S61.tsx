// Sahne 61 — egzersiz ve kilo yönetimi önde, kolajen isteğe bağlı ek.
import React from "react";
import { Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "guideline"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/61" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Exercise")} capa={[900, 790]} konum={[340, 800]} metin="EXERCISE" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "weight")} capa={[780, 500]} konum={[350, 560]} metin="WEIGHT MANAGEMENT" renk={RENK.yesil} boyut={30} />
        <Etiket t={t} bas={K(1, "Collagen")} capa={[1210, 440]} konum={[1610, 260]} metin="COLLAGEN: ADD-ON" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={K(1, "test")} capa={[1260, 540]} konum={[1610, 560]} metin="TEST A FEW MONTHS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "judge")} capa={[1100, 560]} konum={[1610, 760]} metin="JUDGE FOR YOURSELF" renk={RENK.lacivert} />
      </Kamera>
      <Ikon t={t} bas={K(0, "guideline")} ad="onay" x={104} y={180} />
      <div style={{ position: "absolute", left: 164, top: 150, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="GUIDELINE SUPPORT" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S61;
