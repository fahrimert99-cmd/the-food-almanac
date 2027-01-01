// Sahne 12 — akan suyun altında ovalamak.
import React from "react";
import { Baslik, Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSu = K(0, "plain running water"), tOv = K(0, "rub it gently");
  const tGev = K(1, "helps loosen");
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 30, 1780])}>
        {/* görseldeki dikey ton kenarı yumuşatılır */}
        <div style={{ position: "absolute", left: 1112, top: 0, width: 300, height: 1080,
          background: "linear-gradient(to right, rgba(239,239,229,1), rgba(239,239,229,0))" }} />
        <Etiket t={t} bas={tSu} metin="PLAIN RUNNING WATER" capa={[700, 270]} konum={[1250, 220]} renk={RENK.lacivert} />
        <Etiket t={t} bas={tOv} metin="RUB GENTLY" capa={[800, 750]} konum={[1300, 820]} renk={RENK.yesil} />
        <Etiket t={t} bas={tGev} metin="LOOSENS WHAT CLINGS" capa={[820, 520]} konum={[1300, 390]} renk={RENK.altin} />
        <Parcaciklar t={t} bas={tGev} kaynak={[680, 560]} hedef={[900, 1040]} kavis={-40} adet={26} yayilma={240} renk={RENK.altin} tohum="s12" />
      </Kamera>
      <Baslik t={t} bas={K(0, "running water") + 0.1} metin="RUN" x={1500} y={550} boyut={130} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tOv} metin="AND RUB" x={1500} y={690} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S12;
