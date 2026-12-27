// Sahne 55 — haplara dikkat.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "capsule")} capa={[560, 500]} konum={[220, 430]} metin="CAPSULE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "cup of fruit")} capa={[1140, 560]} konum={[1620, 420]} metin="A CUP OF FRUIT" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "careful")} satirlar={["CAREFUL WITH PILLS"]} x={1860} y={185} hiza="sag" boyut={92} />
      <VurguRozet t={t} bas={K(1, "far less")} bitis={K(1, "small-dose") - 0.1} vurgu="FAR LESS" not="a capsule may hold" x={260} y={580}
        genislik={380} boyut={80} />
      <VurguRozet t={t} bas={K(1, "no clear")} vurgu="NO CLEAR BENEFIT" not="small-dose powder capsules · 6-month trial" x={1500} y={800}
        genislik={700} boyut={72} renk={RENK.mercan} />
    </>
  );
};

export default S55;
