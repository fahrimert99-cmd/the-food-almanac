// Sahne 54 — suyu değil tanesini seç.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "whole berries")} capa={[1230, 520]} konum={[1610, 290]} metin="WHOLE BERRIES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "juice")} capa={[500, 640]} konum={[185, 420]} metin="JUICE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "favor")} satirlar={["WHOLE OVER JUICE"]} x={960} y={150} hiza="orta" boyut={96} renkler={[RENK.koyuYesil]} />
      <Ikon t={t} bas={K(0, "whole berries") + 0.2} ad="onay" x={1240} y={260} />
      <VurguRozet t={t} bas={K(1, "leaves")} vurgu="LESS FIBER" not="most is usually left behind" x={330} y={180}
        genislik={440} boyut={72} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "a lot of sugar") - 0.1} vurgu="SUGAR, FAST" not="easy to drink a lot" x={1610} y={780}
        genislik={440} boyut={72} renk={RENK.mercan} />
    </>
  );
};

export default S54;
