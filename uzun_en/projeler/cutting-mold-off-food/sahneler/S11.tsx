// Sahne 11 — tek lokma kesin zarar değil; ama her küf lekesi de masum sayılmaz.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, random } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tLeke = K(1, "moldy spot");
  const pL = eout(ilerle(t, tLeke - 0.1, 0.7));
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [90, 50, 1760], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "nibble")} bitis={c[1].bas - 0.1} capa={[1000, 660]} konum={[1590, 520]} metin="ONE NIBBLE" renk={RENK.altin} />
        {/* temsili küf lekesi: "moldy spot" denince ekmekte belirir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={pL * 0.92}>
            {Array.from({ length: 26 }, (_, i) => {
              const a = random(`k${i}a`) * 6.28, r = Math.sqrt(random(`k${i}r`)) * 46 * pL;
              return <circle key={i} cx={1110 + Math.cos(a) * r * 1.4} cy={630 + Math.sin(a) * r * 0.75} r={9 + 11 * random(`k${i}b`)}
                fill={i % 3 ? "#7F9470" : "#9AA59A"} opacity={0.85} />;
            })}
          </g>
        </svg>
        <Etiket t={t} bas={tLeke + 0.15} capa={[1140, 620]} konum={[1600, 520]} metin="MOLDY SPOT" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "doesn't mean")} bitis={c[1].bas - 0.1} satirlar={["ONE NIBBLE", "ISN'T A VERDICT"]} x={80} y={140} boyut={82} />
      <BaslikBlok t={t} bas={K(1, "don't treat")} satirlar={["NOT EVERY SPOT", "IS HARMLESS"]} x={80} y={140} boyut={82} />
      <Not t={t} bas={K(1, "food safety experts")} metin="Food safety experts' view" x={84} y={286} boyut={28} />
    </>
  );
};

export default S11;
