// Sahne 39 — terazi: kivi ile psyllium arasında küçük fark.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b2 = K(2, "share");
  const hap = (bas: number, metin: string, x: number, top: number, renk: string, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top, opacity: al * sol(t, bitis), transform: `translate(-50%,0) scale(${sc})` }}>
        <Hap metin={metin} renk={renk} boyut={28} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "kiwi")} capa={[500, 640]} konum={[170, 600]} metin="KIWI" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "psyllium")} capa={[1400, 660]} konum={[1745, 600]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      {hap(K(0, "three trials"), "3 TRIALS POOLED", 330, 36, RENK.altin)}
      <VurguRozet t={t} bas={K(0, "one third")} vurgu="≈ ⅓" not="extra bowel movement a week" x={270} y={95} genislik={430} boyut={76} />
      <VurguRozet t={t} bas={K(1, "one extra")} vurgu="≈ 1" not="extra every 3 weeks" x={1645} y={95} genislik={430} boyut={76} renk={RENK.koyuYesil} bitis={b2 - 0.2} />
      <BaslikBlok t={t} bas={K(1, "small edge")} satirlar={["A SMALL EDGE"]} x={310} y={870} hiza="orta" boyut={72} bitis={b2 - 0.2} />
      {hap(b2, "SHARE WHO FELT REAL BENEFIT", 1580, 130, RENK.mercan)}
      <BaslikBlok t={t} bas={K(2, "not clearly")} satirlar={["NOT CLEARLY", "DIFFERENT"]} x={1725} y={300} hiza="orta" boyut={58} renkler={[RENK.mercan, RENK.mercan]} />
    </>
  );
};

export default S39;
