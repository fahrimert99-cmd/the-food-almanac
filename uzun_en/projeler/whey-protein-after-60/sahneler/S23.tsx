import React from "react";
import { BaslikBlok, GorselKart, Liste, Not, RENK, SP, kelimeZamani } from "../kutuphane";

// tam/23 kullanılamaz (organ benzeri yapboz, sahte yazı): sahne kâğıt zemine çizildi
const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <div style={{ position: "absolute", inset: 0,
      background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Not t={t} bas={K(0, "caution")} metin="ONE CAUTION" x={140} y={140} boyut={54} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={140} y={280} aralik={130} boyut={42} isaret="nokta" genislik={940} ogeler={[
        { bas: K(1, "difference"), metin: "GAP NOT STATISTICALLY FIRM", renk: RENK.mercan },
        { bas: K(1, "trials"), metin: "TRIALS VARIED ENORMOUSLY", renk: RENK.mercan },
        { bas: K(1, "evidence"), metin: "MUCH EVIDENCE: LOW QUALITY", renk: RENK.mercan },
      ]} />
      {/* kovadaki bozuk yazı kırpımın dışında */}
      <GorselKart t={t} bas={K(0, "caution")} gorsel="tam/22" kirp={[130, 160, 1130, 615]} x={1450} y={430} w={700} h={320} aci={3} etiket="THE TWO GROUPS" />
      <BaslikBlok t={t} bas={K(2, "promising")} satirlar={s.meta.baslik!.satirlar} x={140} y={730} boyut={104} />
    </div>
  );
};
export default S23;
