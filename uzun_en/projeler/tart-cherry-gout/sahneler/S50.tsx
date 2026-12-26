// Sahne 50: kılavuzların önerdiği sınırlar; diyet kanıtı zayıf.
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 0, 1840])} />
      <VurguRozet t={t} bas={0} bitis={K(2, "Limit") - 0.2} vurgu="5" x={1180} y={130} genislik={130} boyut={90} renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(1, "Put your effort")} bitis={K(2, "Limit") - 0.2} satirlar={["FOLLOW THE", "GUIDELINES"]} x={1280} y={185} boyut={90} />
      <Liste t={t} x={1110} y={135} aralik={82} boyut={34} genislik={780} isaret="carpi" ogeler={[
        { bas: K(2, "alcohol"), metin: "Limit alcohol", renk: RENK.mercan },
        { bas: K(2, "high fructose"), metin: "Limit high fructose corn syrup", renk: RENK.mercan },
        { bas: K(2, "very high purine"), metin: "Limit very high purine foods", renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1110} y={381} boyut={34} isaret="onay" ogeler={[{ bas: K(2, "keep your checkups"), metin: "Keep your checkups" }]} />
      <KaynakEtiketi t={t} metin="American College of Rheumatology" bas={K(3, "American College")} y={24} />
      <VurguRozet t={t} bas={K(3, "evidence")} vurgu="WEAK" not="evidence for diet changes" x={230} y={140} genislik={350} boyut={90} renk={RENK.mercan} />
    </>
  );
};

export default S50;
