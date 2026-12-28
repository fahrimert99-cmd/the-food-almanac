// Sahne 33 — sigara: akrilamidin büyük kaynağı.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "Tobacco smoke")} capa={[900, 560]} konum={[400, 420]} metin="TOBACCO SMOKE" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "major source")} capa={[1070, 385]} konum={[960, 180]} metin="MAJOR ACRYLAMIDE SOURCE" renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin="National Cancer Institute" bas={K(1, "National Cancer Institute")} />
      <VurguRozet t={t} bas={K(1, "three")} vurgu="3–5×" not="more acrylamide markers in smokers" x={1620} y={360} genislik={420} boyut={130} />
      <Not t={t} bas={K(1, "than nonsmokers")} metin="than nonsmokers" x={1620} y={650} hiza="orta" genislik={420} boyut={34} />
      <BaslikBlok t={t} bas={K(0, "Smoking")} satirlar={["SMOKING"]} x={70} y={210} boyut={100} />
    </>
  );
};

export default S33;
