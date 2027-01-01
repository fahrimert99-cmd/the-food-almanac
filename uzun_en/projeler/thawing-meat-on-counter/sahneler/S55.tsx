import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        {/* mikrodalga panelindeki anlamsız yazıları kapatan yamalar */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <rect x={1614} y={477} width={38} height={18} rx={4} fill="#B2B1AC" />
          <rect x={1596} y={557} width={74} height={36} rx={6} fill="#B2B1AC" />
        </svg>
        <Etiket t={t} bas={K(0, "refrigerator")} capa={[420, 690]} konum={[420, 800]} metin="REFRIGERATOR" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "cold water")} capa={[960, 640]} konum={[1000, 380]} metin="COLD WATER · SEALED BAG" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "microwave")} capa={[1420, 450]} konum={[1560, 290]} metin="MICROWAVE" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "plan a day")} bitis={K(1, "Use cold") - 0.1} satirlar={["PLAN A DAY", "AHEAD"]}
        x={1100} y={130} boyut={96} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "cook right")} satirlar={["COOK RIGHT AWAY"]} x={1140} y={165} boyut={96} hiza="orta"
        renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S55;
