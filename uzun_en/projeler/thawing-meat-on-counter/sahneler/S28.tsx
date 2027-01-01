// Sahne 28 — sayı yalnızca test edilen ciddi enfeksiyonlar; çiğ ette dikkat.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, kagit, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "Still") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1800])}>
        {/* sabundaki bozuk işaretler ve filigranın arkasındaki musluk örtülür */}
        <div style={{ position: "absolute", left: 1785, top: 556, width: 70, height: 64, borderRadius: "50%",
          background: "radial-gradient(ellipse, #FBF1D6 60%, rgba(251,241,214,0) 100%)" }} />
        <div style={{ position: "absolute", left: 1500, top: -60, width: 520, height: 210,
          background: `radial-gradient(ellipse, ${kagit(1)} 50%, ${kagit(0)} 72%)` }} />
        <Etiket t={t} bas={K(1, "raw meat")} metin="RAW MEAT" capa={[640, 620]} konum={[250, 900]} renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Liste t={t} x={70} y={90} aralik={110} boyut={42} genislik={900} isaret="onay" ogeler={[
        { bas: K(0, "serious enough"), metin: "Serious enough to be tested", renk: RENK.yesil, bitis: gec },
      ]} />
      <Liste t={t} x={70} y={200} boyut={42} genislik={900} isaret="carpi" ogeler={[
        { bas: K(0, "doesn't mean"), metin: "Not half of all upset stomachs", renk: RENK.mercan, bitis: gec },
      ]} />
      <BaslikBlok t={t} bas={K(1, "careful")} satirlar={["BE CAREFUL WITH", "RAW MEAT"]} x={80} y={150} boyut={92} />
    </>
  );
};

export default S28;
