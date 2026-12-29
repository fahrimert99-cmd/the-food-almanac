// Sahne 14 — 51 sağlıklı yetişkin: üst sayı ~3 puan düştü, damar sertliği değişmedi.
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani,
  pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [s1, a1] = pop(t, K(0, "51"), 0.5);
  const [s2, a2] = pop(t, K(0, "aged"), 0.5);
  const [s3, a3] = pop(t, K(2, "artery stiffness"), 0.5);
  const [s4, a4] = pop(t, K(2, "didn't change"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])}>
        <Etiket t={t} bas={K(1, "cup and a third")} capa={[500, 320]} konum={[950, 250]} metin="ABOUT 1⅓ CUPS A DAY" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <div style={{ position: "absolute", left: 1270, top: 0, bottom: 0, width: 650,
        background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 10%)` }} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "healthy")} satirlar={b.satirlar} x={1600} y={180} boyut={90} hiza="orta" />
      <div style={{ position: "absolute", left: 1600, top: 290, transform: "translate(-50%,-50%)", display: "flex", gap: 16, whiteSpace: "nowrap" }}>
        <div style={{ transform: `scale(${s1})`, opacity: a1 }}><Hap metin="51 PEOPLE" renk={RENK.yesil} boyut={30} /></div>
        <div style={{ transform: `scale(${s2})`, opacity: a2 }}><Hap metin="AGED 30–50" renk={RENK.yesil} boyut={30} /></div>
      </div>
      <VurguRozet t={t} bas={K(1, "3 points")} vurgu={b.vurgu!} not={b.not} x={1600} y={370} genislik={460} boyut={190} />
      <div style={{ position: "absolute", left: 1600, top: 740, transform: `translate(-50%,-50%) scale(${s3})`, opacity: a3 }}>
        <Hap metin="ARTERY STIFFNESS" renk={RENK.lacivert} boyut={34} />
      </div>
      <div style={{ opacity: a4, transform: `scale(${s4})`, transformOrigin: "1600px 830px", position: "absolute", inset: 0 }}>
        <Not t={t} bas={0} metin="NO CHANGE" x={1600} y={790} hiza="orta" boyut={64} agirlik={800} genislik={600} />
      </div>
    </>
  );
};

export default S14;
