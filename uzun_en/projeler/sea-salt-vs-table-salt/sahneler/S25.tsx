import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, kagit, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [40, 25, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "sea salt")} capa={[600, 560]} konum={[230, 800]} metin="SEA SALT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "ocean")} capa={[420, 340]} konum={[260, 130]} metin="FROM THE OCEAN" renk={RENK.lacivert} />
        {/* kâğıttaki silik sahte imza örtülür */}
        <div style={{ position: "absolute", left: 960, top: 735, width: 150, height: 90, background: `radial-gradient(closest-side, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "without added iodine")} satirlar={["SEA SALT", "NOT IODIZED"]} x={1500} y={230} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "essentially none")} vurgu="≈ 0" not="iodine without added iodine" x={1500} y={440} genislik={480} boyut={150} renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "does not make")} ad="carpi" x={1500} y={760} boyut={110} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "good iodine source")} metin="NOT A GOOD IODINE SOURCE" x={1500} y={845} hiza="orta" boyut={36} agirlik={800} genislik={720} />
    </>
  );
};

export default S25;
