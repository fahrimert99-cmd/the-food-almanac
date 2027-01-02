// Sahne 22 — 2019 derlemesi: solda dergi yığını ve et, sağda adenom odds.
import React from "react";
import { BaslikBlok, Etiket, Kamera, kagit, kameraYolu, KaynakEtiketi, kelimeZamani, Not, RENK, SP, VurguRozet, Hap, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const b = m.baslik!;
  const [sc, al] = pop(t, K(0, "12 studies"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        {/* kapaktaki sahte karalamaları kâğıt rengiyle ört */}
        {[[100, 362, 100, 30], [222, 381, 80, 30]].map(([x, y, w, h], i) => (
          <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(236,212,164,1) 0%, rgba(236,212,164,0.96) 55%, rgba(236,212,164,0) 100%)" }} />
        ))}
        <Etiket t={t} bas={K(1, "several meat chemicals")} capa={[700, 760]} konum={[980, 900]} metin="MEAT CHEMICALS" renk={RENK.altin} boyut={28} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <div style={{ position: "absolute", left: 1570, top: 170, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="2019 REVIEW · 12 STUDIES" renk={RENK.lacivert} boyut={28} />
      </div>
      <BaslikBlok t={t} bas={K(0, "adenomas")} satirlar={b.satirlar} x={1570} y={340} boyut={100} hiza="orta" />
      <Not t={t} bas={K(0, "growths")} metin="growths in the colon" x={1570} y={420} hiza="orta" boyut={36} genislik={600} />
      <VurguRozet t={t} bas={K(1, "15")} vurgu={b.vurgu!} not={b.not} x={1570} y={530} genislik={520} boyut={140} />
    </>
  );
};

export default S22;
