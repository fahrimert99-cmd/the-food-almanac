// Sahne 27 — bedel: tat ve doku (10 dk sonra ekşi ve hafif pörsümüş).
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTat = K(0, "taste"), tDoku = K(0, "texture");
  const tOn = K(1, "ten minutes"), tSirke = K(1, "vinegar mix"), tEksi = K(1, "noticeably sour"), tSolgun = K(1, "slightly wilted");
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [60, 30, 1800], [20, 10, 1880])}>
        <Etiket t={t} bas={tSirke} capa={[1130, 390]} konum={[1510, 250]} metin="VINEGAR MIX" renk={RENK.altin} />
        <Etiket t={t} bas={tEksi} capa={[690, 640]} konum={[300, 610]} metin="NOTICEABLY SOUR" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tSolgun} capa={[1240, 650]} konum={[1600, 820]} metin="SLIGHTLY WILTED" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tTat} satirlar={["TASTE"]} x={80} y={230} boyut={110} />
      <BaslikBlok t={t} bas={tDoku} satirlar={["& TEXTURE"]} x={80} y={355} boyut={110} renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={tOn} vurgu="10 MIN" not="in the vinegar mix" x={1610} y={430} genislik={380} boyut={92} />
    </>
  );
};

export default S27;
