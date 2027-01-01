// Sahne 41
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [0, 35, 1800])}>
        <Etiket t={t} bas={K(1, "store packaging")} capa={[925, 870]} konum={[1330, 870]} metin="STORE PACKAGING" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "safe dish")} capa={[690, 640]} konum={[1150, 740]} metin="SAFE DISH" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Method")} satirlar={b.satirlar} x={1180} y={200} boyut={110} />
      <Liste t={t} x={1150} y={420} aralik={100} boyut={36} genislik={720} ogeler={[
        { bas: K(1, "Take off"), metin: "Remove store wrap" },
        { bas: K(1, "set the meat"), metin: "Microwave-safe dish" },
        { bas: K(1, "defrost setting"), metin: "Defrost or low power" },
      ]} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S41;
