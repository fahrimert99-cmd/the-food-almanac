// Sahne 48 — kesilmiş kavun: dışarıda en çok 2 saat, buzdolabında en çok 7 gün.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        {/* görseldeki kâğıt tonu dikişi (x≈1150) yumuşak geçişle örtülür */}
        <div style={{ position: "absolute", left: 990, top: 0, width: 230, height: 1080,
          background: "linear-gradient(to right, rgba(244,243,234,0) 0%, rgba(244,243,234,1) 65%, rgba(244,243,234,1) 80%, rgba(244,243,234,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "melon")} capa={[840, 690]} konum={[1160, 860]} metin="CUT MELON" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "care")} satirlar={b.satirlar} x={1480} y={220} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "2 hours")} vurgu={b.vurgu!} not={b.not} x={1480} y={340} boyut={140} genislik={520} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "7 days")} vurgu="7 DAYS" not="longest in the refrigerator" x={1480} y={630} boyut={120} genislik={520}
        renk={RENK.koyuYesil} />
    </>
  );
};

export default S48;
