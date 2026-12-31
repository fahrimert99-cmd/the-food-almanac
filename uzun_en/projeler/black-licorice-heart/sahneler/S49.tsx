// Sahne 49: DGL (glisirizini büyük oranda alınmış meyan kökü)
import React from "react";
import { Baslik, Etiket, Ikon, INTER, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDeg = K(0, "deglycyrrhizinated"), tDgl = K(0, "D G L"), tM = K(1, "most of"), tT = K(1, "tell your doctor");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1840])}>
        <Etiket t={t} bas={K(0, "licorice")} capa={[700, 760]} konum={[860, 560]} metin="LICORICE ROOT" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={tDeg} metin="deglycyrrhizinated licorice" x={1440} y={140} hiza="orta" boyut={46} agirlik={800} genislik={800} />
      <Baslik t={t} bas={tDgl} metin="DGL" x={1440} y={340} boyut={230} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={tM} vurgu="MOST" not="glycyrrhizin removed" x={1440} y={500} genislik={480} renk={RENK.yesil} />
      <Ikon t={t} bas={tT} ad="onay" x={1190} y={800} boyut={90} />
      <Not t={t} bas={tT} metin="STILL TELL YOUR DOCTOR" x={1260} y={778} boyut={36} agirlik={800} renk={RENK.lacivert} />
    </>
  );
};

export default S49;
