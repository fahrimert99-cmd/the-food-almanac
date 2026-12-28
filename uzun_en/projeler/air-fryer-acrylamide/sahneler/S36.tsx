// Sahne 36 — önce suda beklet (FDA: 15–30 dk).
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const [sc, al] = pop(t, K(2, "reduce"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(1, "raw potato")} capa={[330, 420]} konum={[330, 170]} metin="RAW POTATO SLICES" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(1, "FDA")} />
      <BaslikBlok t={t} bas={K(0, "soak")} satirlar={m.baslik!.satirlar} x={1550} y={270} boyut={118} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={K(1, "15")} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1550} y={380} boyut={150} genislik={440} />
      <div style={{ position: "absolute", left: 1550, top: 740, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="↓ LESS ACRYLAMIDE" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S36;
