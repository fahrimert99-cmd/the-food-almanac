// Sahne 1 — açılış: badem kasesi solda, sağda başlık, katılımcı sayısı ve ortalama LDL düşüşü.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 28, 1820])}>
        {/* çizimin sağ kenarını kâğıda yumuşat */}
        <div style={{ position: "absolute", left: 840, top: 0, width: 150, height: 1080,
          background: "linear-gradient(to right, rgba(247,244,235,0), rgb(247,244,235) 96%)" }} />
        <Etiket t={t} bas={K(1, "almonds")} capa={[480, 530]} konum={[560, 350]} metin="ALMONDS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cholesterol")} satirlar={b.satirlar} x={1440} y={230} boyut={124} hiza="orta" />
      <Not t={t} bas={K(1, "2,485")} metin="Pooled trials · 2,485 adults" x={1440} y={440} hiza="orta" genislik={760} boyut={40} />
      <Not t={t} bas={K(1, "LDL")} metin="LDL, the “bad” kind" x={1440} y={505} hiza="orta" genislik={760} boyut={40} renk={RENK.mercan} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "5 points") - 0.05} vurgu={b.vurgu!} not={b.not} x={1440} y={610} genislik={560} boyut={150} />
      <KaynakEtiketi t={t} metin={m.etiket!} bas={K(1, "Pooled")} />
    </>
  );
};

export default S01;
