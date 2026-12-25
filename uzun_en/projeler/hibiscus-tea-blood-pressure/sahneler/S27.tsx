// Sahne 27 — 2022 Leeds derlemesi: plaseboya karşı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Çekmecedeki sahte yazıları ahşap renginde yamalar
const Yama: React.FC<{ x: number; y: number; w: number; h: number; aci: number }> = ({ x, y, w, h, aci }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${aci}deg)`,
    background: "repeating-linear-gradient(to bottom, rgba(40,28,14,0) 0px, rgba(40,28,14,0) 3px, rgba(40,28,14,0.45) 4px, rgba(40,28,14,0) 5px), #826c49",
    maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)",
    WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)" }} />
);

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1810])}>
        <Yama x={737} y={556} w={110} h={46} aci={-14} />
        <Yama x={868} y={522} w={100} h={44} aci={-14} />
        <Etiket t={t} bas={K(0, "looked")} capa={[745, 265]} konum={[1020, 140]} metin="HIBISCUS TEA" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Not t={t} bas={K(0, "University")} metin="UNIVERSITY OF LEEDS" x={1520} y={220} boyut={34} hiza="orta" agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "placebo")} satirlar={b.satirlar} x={1520} y={360} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "10")} vurgu={b.vurgu!} not={b.not} x={1520} y={470} genislik={440} boyut={150} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "on average")} metin="points, on average" x={1520} y={740} boyut={32} hiza="orta" />
    </>
  );
};

export default S27;
