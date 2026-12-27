// Sahne 42 — Amerikan Kalp Derneği önerisi: görsel sağda, listeler solda.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, einout, ilerle, kagit,
  kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = einout(ilerle(t, 0, s.sure + 0.7));
  const gec = K(2, "under 6") - 0.5;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={[-800 + 30 * p, 10 * p, 1920 - 30 * p]} sinirla={false}>
        <div style={{ position: "absolute", left: -2, top: 0, width: 140, height: 1080,
          background: `linear-gradient(to right, ${kagit(1)}, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(1, "liquid oils")} capa={[725, 620]} konum={[260, 170]} metin="LIQUID OILS" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "American Heart")} />
      <BaslikBlok t={t} bas={K(0, "American Heart")} satirlar={s.meta.baslik!.satirlar} x={90} y={210} boyut={100} />
      <Liste t={t} x={100} y={400} aralik={86} boyut={36} isaret="carpi" genislik={400} ogeler={[
        { bas: K(1, "butter"), metin: "Limit butter", renk: RENK.mercan, bitis: gec },
        { bas: K(1, "lard"), metin: "Limit lard", renk: RENK.mercan, bitis: gec },
        { bas: K(1, "tallow"), metin: "Limit tallow", renk: RENK.mercan, bitis: gec },
      ]} />
      <Liste t={t} x={520} y={400} aralik={86} boyut={36} isaret="onay" genislik={380} ogeler={[
        { bas: K(1, "canola"), metin: "Canola", bitis: gec },
        { bas: K(1, "soybean"), metin: "Soybean", bitis: gec },
        { bas: K(1, "olive oil"), metin: "Olive oil", bitis: gec },
      ]} />
      <VurguRozet t={t} bas={K(2, "under 6")} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={450} y={440}
        genislik={680} boyut={170} />
    </>
  );
};

export default S42;
