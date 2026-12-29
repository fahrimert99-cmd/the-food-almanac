// Sahne 10 — sakinleştirici etki: gevşeme ve daha çabuk uykuya dalma.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHizli = K(2, "shortened");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "sedating") - 0.1} capa={[1222, 505]} konum={[1100, 100]} metin="SEDATING" renk={RENK.altin} boyut={28} />
      </Kamera>
      <Liste t={t} x={60} y={330} aralik={96} boyut={34} isaret="nokta" genislik={340} ogeler={[
        { bas: K(1, "relaxed") - 0.1, metin: "Relaxed" },
        { bas: K(1, "heavy") - 0.1, metin: "Heavy" },
        { bas: K(1, "drowsy") - 0.1, metin: "Drowsy" },
      ]} />
      <BaslikBlok t={t} bas={tHizli - 0.1} satirlar={["FASTER TO", "FALL ASLEEP"]} x={1860} y={740} boyut={72} hiza="sag" />
      <div style={{ position: "absolute", left: 1680, top: 650, transform: "translate(-50%, -50%)",
        opacity: eout(ilerle(t, K(2, "healthy adults") - 0.1, 0.4)) }}>
        <Hap metin="HEALTHY ADULTS" renk={RENK.lacivert} boyut={24} />
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(2, "review") - 0.1} />
    </>
  );
};

export default S10;
