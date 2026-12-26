// Sahne 46 — FDA: günde 400 mg'a kadar, kişisel hedef değil
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [s1, a1] = pop(t, K(1, "not a personal target"), 0.5);
  const [s2, a2] = pop(t, K(1, "especially"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 60, 1760])}>
        <Etiket t={t} bas={K(0, "caffeine")} capa={[745, 640]} konum={[790, 300]} metin="CAFFEINE" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={880} />
      {/* kaynak: bölüm rozeti kaybolduktan sonra */}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={3.5} />}
      <BaslikBlok t={t} bas={K(0, "up to")} satirlar={b.satirlar} x={1500} y={260} boyut={150} hiza="orta" />
      <Not t={t} bas={K(0, "a day")} metin={b.not!} x={1500} y={540} hiza="orta" genislik={700} boyut={36} />
      <div style={{ position: "absolute", left: 1500, top: 700, transform: `translate(-50%, -50%) scale(${s1})`, opacity: a1 }}>
        <Hap metin="NOT A PERSONAL TARGET" renk={RENK.mercan} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1500, top: 800, transform: `translate(-50%, -50%) scale(${s2})`, opacity: a2 }}>
        <Hap metin="ESPECIALLY WITH HIGH BP" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S46;
