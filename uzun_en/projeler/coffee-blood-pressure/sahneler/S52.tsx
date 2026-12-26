// Sahne 52 — özet: kısa süreli yükseliş ve haftalar içindeki küçük etki (fincan + saat).
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Over weeks") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "two or three cups")} bitis={gec} capa={[450, 700]} konum={[330, 905]}
          metin="2–3 CUPS OF COFFEE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "at least")} bitis={gec} capa={[1275, 440]} konum={[1640, 300]}
          metin="3+ HOURS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "hypertension")} bitis={gec} satirlar={["WITH", "HYPERTENSION"]} x={60} y={190} boyut={70} />
      <VurguRozet t={t} bas={K(0, "raised pressure")} bitis={gec} vurgu="↑" not="PRESSURE RAISED" x={1700} y={520}
        genislik={300} boyut={100} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "Over weeks")} satirlar={["OVER", "WEEKS"]} x={1860} y={220} boyut={96} hiza="sag" />
      <VurguRozet t={t} bas={K(1, "much smaller") - 0.05} vurgu="SMALLER" not="AVERAGE EFFECT · MIXED ADULTS"
        x={1710} y={480} genislik={340} boyut={80} renk={RENK.yesil} />
    </>
  );
};

export default S52;
