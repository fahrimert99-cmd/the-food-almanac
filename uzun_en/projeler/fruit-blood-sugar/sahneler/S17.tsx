// Sahne 17 — bir uyarı: çalışma yeni vakaları saydı, meyve sonrası şekeri ölçmedi.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSay = K(1, "counted"), tYok = K(2, "did not measure");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [100, 56, 1730])}>
        <Etiket t={t} bas={tYok} capa={[690, 440]} konum={[310, 430]} metin="NOT MEASURED" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "bowl of fruit")} capa={[1430, 520]} konum={[1610, 290]} metin="BOWL OF FRUIT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Keep")} bitis={tSay - 0.15} metin="KEEP IN MIND" x={960} y={180} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tSay} bitis={tYok - 0.15} vurgu="NEW CASES" not="of diabetes were counted" x={960} y={50} genislik={560} boyut={92} />
      <Baslik t={t} bas={K(2, "blood sugar")} metin="BLOOD SUGAR AFTER FRUIT?" x={960} y={170} boyut={76} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S17;
