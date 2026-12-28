// Sahne 40 — ham patatesi buzdolabına koyma, kilerde sakla.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKiler = K(2, "cool");
  const gecis = tKiler - 0.25;
  const tBuz = K(0, "refrigerator");
  const aBuz = eout(ilerle(t, K(0, "out"), 0.5)) * sol(t, gecis);
  const [sc, al] = pop(t, K(1, "more"), 0.5);
  const [sk, ak] = pop(t, K(2, "dark"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "raw potatoes")} capa={[560, 340]} konum={[650, 195]} metin="RAW POTATOES" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="U.S. Food and Drug Administration" bas={K(1, "FDA")} />
      {/* buzdolabı çizimi */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={aBuz}>
        <g stroke={RENK.lacivert} strokeWidth={8} fill="#FCF8EC" strokeLinecap="round">
          <rect x={1400} y={170} width={230} height={380} rx={26} />
          <line x1={1400} y1={300} x2={1630} y2={300} />
          <line x1={1440} y1={218} x2={1440} y2={260} />
          <line x1={1440} y1={340} x2={1440} y2={420} />
        </g>
      </svg>
      <Ikon t={t} bas={tBuz} bitis={gecis} ad="carpi" x={1625} y={520} boyut={130} zemin={RENK.mercan} />
      <Not t={t} bas={tBuz} bitis={gecis} metin="NOT IN THE FRIDGE" x={1515} y={620} genislik={600} hiza="orta" boyut={44} agirlik={800} />
      <div style={{ position: "absolute", left: 1515, top: 730, transform: `translateX(-50%) scale(${sc})`, opacity: al * sol(t, gecis) }}>
        <Hap metin="CAN MEAN MORE ACRYLAMIDE" renk={RENK.mercan} boyut={30} />
      </div>
      <BaslikBlok t={t} bas={tKiler} satirlar={s.meta.baslik!.satirlar} x={1490} y={380} boyut={130} hiza="orta" />
      <div style={{ position: "absolute", left: 1490, top: 640, transform: `translateX(-50%) scale(${sk})`, opacity: ak }}>
        <Hap metin="COOL AND DARK" renk={RENK.yesil} boyut={36} />
      </div>
    </>
  );
};

export default S40;
