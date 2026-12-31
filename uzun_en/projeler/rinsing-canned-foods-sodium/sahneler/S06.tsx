// Sahne 6 — kavanoz: sodyum hem sıvıda hem fasulyede.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), sat = s.meta.baslik!.satirlar;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1850])}>
        <Etiket t={t} bas={K(0, "salted liquid")} capa={[320, 420]} konum={[215, 250]} metin="SALTED LIQUID" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "stays")} capa={[680, 430]} konum={[960, 500]} metin="SOME STAYS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "soaks")} capa={[540, 640]} konum={[960, 700]} metin="SOME SOAKS IN" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(1, "soaks")} kaynak={[380, 420]} hedef={[520, 720]} adet={18} yayilma={220} kavis={-40}
          renk="#FFF6D8" boyut={7} tohum="s6" />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "that liquid")} satirlar={[sat[0]]} x={1340} y={200} boyut={104} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "food itself")} satirlar={[sat[1]]} x={1340} y={320} boyut={104} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={K(2, "only")} vurgu="ONLY PART" x={1500} y={560} genislik={500} boyut={96} renk={RENK.mercan} />
      <Not t={t} bas={K(2, "part of the job")} metin="of the job can water do" x={1500} y={722} boyut={38} hiza="orta" genislik={520} />
    </>
  );
};

export default S06;
