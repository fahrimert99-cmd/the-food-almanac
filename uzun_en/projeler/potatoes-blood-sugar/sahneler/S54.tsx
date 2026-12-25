// Sahne 54 — özet: kızartma bağlantılı, fırın/haşlama/püre için net bağlantı yok; neden kanıtı değil.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 20, 1820])}>
        <Etiket t={t} bas={K(0, "French fries")} capa={[1330, 270]} konum={[1710, 430]} metin="FRENCH FRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "Baked")} capa={[850, 690]} konum={[350, 690]} metin="BAKED · BOILED · MASHED" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "linked")} bitis={gec} metin="LINKED WITH MORE" x={60} y={220} boyut={82} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "type 2")} bitis={gec} metin="TYPE 2 DIABETES" x={60} y={325} boyut={82} renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "no clear link")} metin="NO CLEAR LINK" x={60} y={235} boyut={104} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "newest study")} metin="in the newest study" x={64} y={310} boyut={36} />
      <Baslik t={t} bas={K(1, "cannot prove")} metin="NOT PROOF OF CAUSE" x={60} y={430} boyut={58} renk={RENK.altin} />
    </>
  );
};

export default S54;
