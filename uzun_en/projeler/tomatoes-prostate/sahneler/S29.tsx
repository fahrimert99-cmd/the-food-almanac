// Sahne 29 — yağ eklenince domatesteki en yaygın likopen biçimi kanda %82 arttı.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const CX = 1490;

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sw, aw] = pop(t, K(1, "Without"), 0.5);
  const [sm, am] = pop(t, K(2, "25 milliliters"), 0.5);
  const [sk, ak] = pop(t, K(2, "two tablespoons"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1830])}>
        <Etiket t={t} bas={K(0, "oil")} capa={[620, 520]} konum={[900, 250]} metin="ADDED OIL" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={0.35} satirlar={b.satirlar} x={CX} y={180} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "82 percent")} vurgu={b.vurgu!} not={b.not} x={CX} y={360} genislik={520} boyut={130} />
      <div style={{ position: "absolute", left: CX, top: 640, transform: `translateX(-50%) scale(${sw})`, opacity: aw }}>
        <Hap metin="WITHOUT OIL: BARELY CHANGED" renk={RENK.gri} boyut={28} />
      </div>
      <div style={{ position: "absolute", left: CX, top: 760, transform: `translateX(-50%) scale(${sm})`, opacity: am, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 56, color: RENK.koyuYesil }}>25 ML OF OIL</div>
      <div style={{ position: "absolute", left: CX, top: 840, transform: `translateX(-50%) scale(${sk})`, opacity: ak, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 600, fontSize: 34, color: RENK.lacivert }}>a bit under 2 tablespoons</div>
    </>
  );
};

export default S29;
