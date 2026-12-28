// Sahne 49 — kuru erik ve psyllium; FDA uyarısı
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIf = K(1, "If you use");
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "Prunes")} capa={[1250, 770]} konum={[1580, 600]} metin="PRUNES" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "psyllium")} capa={[1060, 830]} konum={[1640, 860]} metin="PSYLLIUM" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fair options")} bitis={tIf - 0.1} metin="FAIR OPTIONS" x={1140} y={280} boyut={104} renk={RENK.koyuYesil} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "FDA")} />
      <Baslik t={t} bas={K(1, "FDA")} metin="FDA WARNING" x={1120} y={180} boyut={104} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "at least 8 ounces")} vurgu="8 OZ+" not="of fluid, at least" x={1330} y={270}
        genislik={420} boyut={120} renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "cause choking")} ad="uyari" x={180} y={420} boyut={130} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "cause choking")} metin="CHOKING RISK" x={180} y={560} boyut={60} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(1, "cause choking") + 0.2} metin="without enough fluid" x={180} y={610} hiza="orta" boyut={28} />
    </>
  );
};

export default S49;
