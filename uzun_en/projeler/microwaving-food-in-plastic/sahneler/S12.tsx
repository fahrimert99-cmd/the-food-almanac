import React from "react";
import { Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Test tezgâhı; sol üstte üç adımlık onay listesi
const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "containers")} capa={[560, 700]} konum={[250, 560]} metin="CONTAINERS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "tested")} capa={[1170, 730]} konum={[1640, 450]} metin="LAB TESTS" renk={RENK.koyuYesil} />
      </Kamera>
      <Liste t={t} x={70} y={160} aralik={90} boyut={38} isaret="onay" genislik={820} ogeler={[
        { bas: K(0, "approved for microwave"), metin: "APPROVED FOR MICROWAVE" },
        { bas: K(0, "methods set"), metin: "METHODS SET BY THE FDA" },
        { bas: K(0, "reviews the results"), metin: "FDA REVIEWS RESULTS" },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S12;
