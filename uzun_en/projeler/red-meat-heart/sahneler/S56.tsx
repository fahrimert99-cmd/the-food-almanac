// Sahne 56 — özet 1: işlenmiş et (net bağ) ve taze kırmızı et (yok ya da küçük bağ).
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "less certain"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "Processed meat")} capa={[520, 500]} konum={[540, 230]} metin="PROCESSED MEAT" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "Fresh red meat")} capa={[1380, 480]} konum={[1380, 230]} metin="FRESH RED MEAT" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "clearest link")} vurgu="CLEAREST" not="link with heart disease" x={520} y={775}
        boyut={72} genislik={520} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "no link")} vurgu="NONE → SMALL" not="range of the link" x={1400} y={775}
        boyut={72} genislik={520} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 960, top: 100, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="FRESH: LESS CERTAIN EVIDENCE" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S56;
