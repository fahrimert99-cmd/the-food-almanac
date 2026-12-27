// Sahne 60 — yatmadan yaklaşık üç saat önce: görselin boş sağ yarısında hedef.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const hap = (bas: number, metin: string, renk: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1450, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={32} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/60" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 28, 1820])}>
        {/* görselin sert sağ kenarını yumuşat */}
        <div style={{ position: "absolute", left: 870, top: 0, width: 1050, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 105px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(0, "gap")} capa={[470, 690]} konum={[250, 500]} metin="DINNER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "bed")} capa={[760, 470]} konum={[780, 230]} metin="BED" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "gap")} satirlar={s.meta.baslik!.satirlar} x={1450} y={200} boyut={128} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "three hours")} vurgu="≈ 3 HOURS" not="BEFORE BED · A SENSIBLE GOAL" x={1450} y={430} genislik={580} boyut={112} />
      {hap(K(0, "reflux"), "ESPECIALLY WITH REFLUX", RENK.mercan, 730)}
      {hap(K(1, "evidence"), "SLEEP EVIDENCE: WEAKER", RENK.lacivert, 840)}
    </>
  );
};

export default S60;
