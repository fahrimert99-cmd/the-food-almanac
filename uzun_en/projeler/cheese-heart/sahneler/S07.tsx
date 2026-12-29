// Sahne 7: bir ons cheddar ve doymuş yağ miktarı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1780])}>
        {/* mermerin bittiği dikey dikişi yumuşat */}
        <div style={{ position: "absolute", left: 990, top: 0, width: 930, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 82px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "small piece")} capa={[440, 400]} konum={[300, 220]} metin="SMALL PIECE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(1, "It has")} />
      <BaslikBlok t={t} bas={K(0, "one ounce")} satirlar={m.baslik!.satirlar} x={1480} y={270} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "five and a half")} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1480} y={560} genislik={500} boyut={140} />
    </>
  );
};

export default S07;
