// Sahne 53: kalori ve "ekleme, değiştir"
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Swap") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1790])}>
        <Etiket t={t} bas={0.3} bitis={gec} capa={[430, 480]} konum={[300, 220]} metin="PISTACHIOS" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "2 ounces")} bitis={gec} vurgu="2 OZ" not="used in some trials" x={1420} y={220} genislik={460} boyut={130} />
      <VurguRozet t={t} bas={K(0, "300")} bitis={gec} vurgu="300+" not="calories" x={1420} y={530} genislik={460} boyut={130} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "Swap")} satirlar={["SWAP,"]} x={1180} y={210} boyut={130} />
      <Liste t={t} x={1190} y={345} aralik={100} boyut={46} isaret="carpi" genislik={600} ogeler={[
        { bas: K(1, "chips"), metin: "CHIPS", renk: RENK.mercan },
        { bas: K(1, "cookies"), metin: "COOKIES", renk: RENK.mercan },
        { bas: K(1, "crackers"), metin: "CRACKERS", renk: RENK.mercan },
      ]} />
      <BaslikBlok t={t} bas={K(1, "rather than")} satirlar={["DON'T ADD"]} x={1180} y={740} boyut={130} renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S53;
