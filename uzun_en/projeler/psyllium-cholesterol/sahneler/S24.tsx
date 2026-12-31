// Sahne 24 — safra asidi üretimi arttı; LDL'si %10'dan fazla düşenlerde.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Parcaciklar t={t} bas={K(0, "rose")} kaynak={[950, 370]} hedef={[1330, 700]} adet={36} yayilma={50} kavis={-80}
          hedefYayilma={70} boyut={7} tohum="s24" />
        <Etiket t={t} bas={K(0, "Bile acid")} capa={[1180, 540]} konum={[1520, 360]} metin="BILE ACIDS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "rose")} metin="PRODUCTION ROSE" x={960} y={130} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "more than")} vurgu=">10%" not="LDL fall in these men" x={780} y={700} genislik={420} boyut={100} />
      <Not t={t} bas={K(0, "fits")} metin="Fits the bile idea" x={780} y={892} genislik={460} hiza="orta" boyut={36} agirlik={800} />
    </>
  );
};

export default S24;
