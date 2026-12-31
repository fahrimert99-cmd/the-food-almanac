// Sahne 36 — yüzde 1'in çok altında; her gün yiyen ortalamanın üstünde.
import React from "react";
import { Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "average")} metin="AN AVERAGE" renk={RENK.altin} capa={[640, 520]} konum={[420, 330]} />
        <Etiket t={t} bas={K(1, "every day")} metin="RICE EVERY DAY" renk={RENK.mercan} capa={[1340, 560]} konum={[1640, 560]} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "far less")} vurgu="<1%" not="of those cancers in the country" x={1640} y={150} genislik={430}
        boyut={130} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(1, "more than")} vurgu="MORE" not="than the average" x={1640} y={680} genislik={360} boyut={90} renk={RENK.mercan} />
    </>
  );
};

export default S36;
