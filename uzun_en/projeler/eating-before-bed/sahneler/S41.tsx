// Sahne 41 — ilacını tanı: insülin ve iki hap grubu
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(0, "too low"), tEcz = K(1, "your pharmacist");
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1820])}>
        <Etiket t={t} bas={K(0, "Insulin")} capa={[625, 245]} konum={[985, 140]} metin="INSULIN" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "diabetes pills")} capa={[620, 668]} konum={[900, 870]} metin="DIABETES PILLS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.15} satirlar={s.meta.baslik!.satirlar} x={1850} y={230} boyut={104} hiza="sag" />
      {[["sulfonylureas", "SULFONYLUREAS"], ["meglitinides", "MEGLITINIDES"]].map(([ifade, ad], i) => {
        const [sc, a] = pop(t, K(0, ifade), 0.5);
        return (
          <div key={ad} style={{ position: "absolute", right: 70, top: 465 + i * 96, opacity: a, transform: `scale(${sc})` }}>
            <Hap metin={ad} renk={RENK.altin} boyut={34} />
          </div>
        );
      })}
      <VurguRozet t={t} bas={tAz} bitis={tEcz - 0.4} vurgu="TOO LOW" not="blood sugar" x={1600} y={690} genislik={480} renk={RENK.mercan} />
      <VurguRozet t={t} bas={tEcz} vurgu="ASK" not="your pharmacist which kind you take" x={1600} y={690} genislik={520} renk={RENK.yesil} />
    </>
  );
};

export default S41;
