// Sahne 33 — kahverengi pirinçten vazgeçmek gerekmez: bol su + dönüşümlü tahıl.
import React from "react";
import { Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Brown rice")} metin="BROWN RICE" renk={RENK.altin} capa={[520, 400]} konum={[230, 190]} />
        <Etiket t={t} bas={K(0, "fiber")} bitis={K(1, "You") + 0.2} metin="FIBER + MINERALS" renk={RENK.yesil} capa={[850, 420]} konum={[1190, 190]} />
        <Etiket t={t} bas={K(2, "other grains")} metin="OTHER GRAINS" renk={RENK.koyuYesil} capa={[1500, 640]} konum={[1640, 900]} />
      </Kamera>
      <Liste t={t} x={1190} y={130} boyut={36} aralik={96} isaret="onay" genislik={690}
        ogeler={[
          { bas: K(1, "give it up"), metin: "No need to give it up" },
          { bas: K(2, "plenty of water"), metin: "Cook in plenty of water" },
          { bas: K(2, "rotate"), metin: "Rotate with other grains" },
        ]} />
    </>
  );
};

export default S33;
