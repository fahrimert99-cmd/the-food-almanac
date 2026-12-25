// Sahne 18 — plaseboya göre üç iyileşme: solda görsel kartı, sağda sırayla maddeler.
import React from "react";
import { AbsoluteFill, BaslikBlok, GorselKart, Liste, Not, RENK, SP, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 50%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <GorselKart t={t} bas={0} gorsel="tam/18" x={560} y={505} w={960} h={752} aci={-1} kirp={[345, 48, 1583, 1022]} />
      <BaslikBlok t={t} bas={K(0, "Compared")} satirlar={["VS PLACEBO"]} x={1140} y={230} boyut={104} />
      <Not t={t} bas={K(0, "magnesium group")} metin="The magnesium group reported:" x={1142} y={320} boyut={34} />
      <Liste t={t} x={1140} y={420} aralik={140} boyut={38} genislik={740} isaret="onay" ogeler={[
        { bas: K(0, "milder"), metin: "MILDER INSOMNIA" },
        { bas: K(0, "fell asleep"), metin: "FELL ASLEEP FASTER" },
        { bas: K(0, "spent more"), metin: "MORE OF BEDTIME SPENT ASLEEP" },
      ]} />
    </AbsoluteFill>
  );
};

export default S18;
