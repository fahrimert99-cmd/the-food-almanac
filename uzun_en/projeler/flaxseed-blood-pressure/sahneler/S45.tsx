// Sahne 45 — çiğ ya da olgunlaşmamış tohum uyarısı; paketi kontrol et.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const [sc, al] = pop(t, K(0, "raw or unripe"), 0.5);
  const [sc2, al2] = pop(t, K(0, "harmful compounds"), 0.5);
  const a = sol(t, c[1].bas - 0.1);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1830])}>
        <Etiket t={t} bas={K(1, "Check the package")} capa={[1300, 640]} konum={[1650, 500]} metin="CHECK THE PACKAGE" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "cook or bake")} capa={[430, 580]} konum={[440, 900]} metin="COOK OR BAKE" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "National")} />}
      <BaslikBlok t={t} bas={K(0, "advises")} satirlar={s.meta.baslik!.satirlar} x={960} y={130} boyut={84} hiza="orta" />
      <div style={{ position: "absolute", left: 1650, top: 620, transform: `translate(-50%,0) scale(${sc})`, opacity: al * a }}>
        <Hap metin="NOT RAW OR UNRIPE" renk={RENK.mercan} boyut={26} />
      </div>
      <div style={{ position: "absolute", left: 1650, top: 710, transform: `translate(-50%,0) scale(${sc2})`, opacity: al2 * a }}>
        <Hap metin="HARMFUL COMPOUNDS" renk={RENK.mercan} boyut={24} />
      </div>
    </>
  );
};

export default S45;
