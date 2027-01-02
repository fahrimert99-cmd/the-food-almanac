// Sahne 58 — seçim ve dikkat listesi: badem kavanozu ve ilaç kutusu.
import React from "react";
import { Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [20, 20, 1880], [80, 55, 1770])}>
        {/* ilaç kutusundaki bozuk yazılar kutu rengiyle kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g fill="#F4EDDD">
            <polygon points="1155,627 1222,639 1219,662 1151,649" />
            <polygon points="1251,646 1321,659 1318,682 1247,668" />
            <polygon points="1341,661 1413,675 1409,699 1336,684" />
            <polygon points="1434,677 1518,694 1513,720 1430,702" />
          </g>
          <polygon points="1151,800 1260,822 1412,853 1410,878 1280,856 1150,826" fill="#EBCFAA" />
        </svg>
        <Etiket t={t} bas={K(0, "plain")} capa={[690, 600]} konum={[300, 420]} metin="PLAIN, UNSALTED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "keep taking")} capa={[1480, 590]} konum={[1570, 450]} metin="KEEP TAKING MEDICINE" renk={RENK.altin} />
      </Kamera>
      <Liste t={t} x={1180} y={130} aralik={92} boyut={38} genislik={640} isaret="nokta" ogeler={[
        { bas: K(0, "teeth"), metin: "MIND YOUR TEETH", renk: RENK.altin },
        { bas: K(0, "allergies"), metin: "ALLERGIES", renk: RENK.mercan },
        { bas: K(0, "kidneys"), metin: "KIDNEYS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S58;
