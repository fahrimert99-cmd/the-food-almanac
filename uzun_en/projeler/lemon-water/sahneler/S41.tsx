// Sahne 41 — taş çalışmasında yanma: %21'e karşı yaklaşık %1.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(2, "morning slice")} capa={[640, 290]} konum={[1010, 180]} metin="A MORNING SLICE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "kidney stone")} />
      <Baslik t={t} bas={K(0, "kidney stone")} bitis={c[1].bas - 0.2} metin="THE STONE TRIAL" x={1610} y={220} boyut={60} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={c[1].bas} metin="HEARTBURN" x={1610} y={220} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "21")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1610} y={300}
        genislik={460} boyut={150} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "1 percent")} vurgu="≈ 1%" not="without the lemon juice" x={1610} y={580} genislik={460}
        boyut={96} renk={RENK.yesil} />
      <Baslik t={t} bas={K(2, "much bigger dose")} metin="A MUCH BIGGER DOSE" x={1610} y={865} boyut={48} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S41;
