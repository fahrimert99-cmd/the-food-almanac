// Sahne 17 — ibaresiz kap tehlikeli demek değil; bazı plastikler eriyebilir.
import React from "react";
import { Baslik, Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tErime = K(2, "melt");
  const tSon = c[3].bas;
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 45, 1780])}>
        <Parcaciklar t={t} bas={tErime} kaynak={[1310, 660]} hedef={[1330, 430]} adet={20} aralik={0.12} yayilma={300}
          hedefYayilma={220} kavis={-20} renk={RENK.mercan} tohum="s17" />
        <Etiket t={t} bas={K(0, "without the words")} bitis={c[2].bas - 0.3} capa={[520, 620]} konum={[200, 330]} metin="NO LABEL" renk={RENK.lacivert} />
        <Etiket t={t} bas={tErime} bitis={tSon - 0.2} capa={[1500, 720]} konum={[1610, 400]} metin="CAN MELT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "not automatically")} bitis={c[1].bas - 0.2} metin="NOT AUTOMATICALLY DANGEROUS" x={960} y={140} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "not have been")} bitis={c[2].bas - 0.2} metin="MAYBE NOT ASSESSED" x={960} y={140} boyut={78} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "some plastics")} bitis={tSon - 0.2} metin="SOME PLASTICS CAN MELT" x={960} y={140} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tSon} metin="COMING UP" x={960} y={84} boyut={28} hiza="orta" renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(3, "which common")} metin="WHICH TUBS NOT TO HEAT" x={960} y={160} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S17;
