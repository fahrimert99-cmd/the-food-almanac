// Sahne 1 — iki kivi, haftada +1.7
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, SP, VurguRozet, RENK, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const tKivi = K(0, "two green kiwis");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        {/* sol üstteki sahte yazılı kavanoz örtülür */}
        <div style={{ position: "absolute", left: -110, top: -100, width: 520, height: 470,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(0.93)} 58%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={tKivi} capa={[640, 700]} konum={[260, 930]} metin="GREEN KIWI" renk={RENK.yesil} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "in a trial")} />}
      <Not t={t} bas={K(0, "mornings")} bitis={tKivi - 0.15} metin="Slow mornings?" x={1520} y={420} boyut={60} hiza="orta" genislik={640} agirlik={800} />
      <Not t={t} bas={K(0, "constipated adults")} metin="CONSTIPATED ADULTS" x={1520} y={188} boyut={30} hiza="orta" genislik={640} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={tKivi} satirlar={b.satirlar} x={1520} y={320} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "one and a half")} vurgu={b.vurgu!} not={b.not} x={1520} y={580} genislik={520} boyut={150} />
    </>
  );
};

export default S01;
