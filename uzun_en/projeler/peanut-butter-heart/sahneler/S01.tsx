// Sahne 1 — kızarmış ekmek: 200 binden fazla kişi, haftada 2+ fıstık, %13 daha az hastalık.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [80, 55, 1760], [140, 90, 1640])}>
        <Etiket t={t} bas={K(0, "peanut butter")} capa={[900, 440]} konum={[330, 560]} metin="PEANUT BUTTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "peanuts")} capa={[1250, 750]} konum={[1610, 800]} metin="PEANUTS" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "In over")} />}
      <VurguRozet t={t} bas={K(1, "200,000")} x={270} y={140} vurgu="200,000+" not="American health professionals" boyut={76} genislik={420} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "twice a week")} x={1650} y={130} vurgu="2+ A WEEK" not="eating peanuts" boyut={64} genislik={360} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "13 percent")} x={1650} y={350} vurgu="–13%" not="less heart and blood vessel disease" genislik={400} renk={RENK.yesil} />
    </>
  );
};

export default S01;
