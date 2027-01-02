// Sahne 36 — bira marinatı ve PAH: siyah bira –53%, alkolsüz pilsner –25%.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "Beer")} metin="BEER" capa={[390, 500]} konum={[780, 250]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "grilled pork")} metin="GRILLED PORK" capa={[850, 450]} konum={[1050, 320]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(1, "four hour")} metin="4-HOUR SOAK" x={1520} y={210} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "black beer")} metin={b.satirlar[0]} x={1520} y={340} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "53 percent")} vurgu={b.vurgu!} not={b.not} x={1520} y={430} genislik={440} boyut={130} />
      <Not t={t} bas={K(1, "eight PAHs")} metin="a group of eight PAHs" x={1520} y={650} hiza="orta" boyut={30} genislik={520} />
      <VurguRozet t={t} bas={K(2, "25 percent")} vurgu="–25%" not="nonalcoholic pilsner" x={1520} y={730} genislik={440} boyut={84} renk={RENK.lacivert} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S36;
