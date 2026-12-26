import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

// Kupa + tansiyon aleti solda; sağdaki boş kâğıtta +8
const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        {/* görselin sert sağ kenarını yumuşat */}
        <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 195px)` }} />
        <Etiket t={t} bas={K(0, "high blood pressure")} capa={[920, 835]} konum={[1180, 720]} metin="BLOOD PRESSURE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "two or three cups")} capa={[640, 560]} konum={[950, 330]} metin="2–3 CUPS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "top number")} metin={b.satirlar[0]} x={1550} y={240} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "eight points")} vurgu={b.vurgu!} not={b.not} x={1550} y={340} boyut={200} genislik={500} renk={RENK.mercan} />
    </>
  );
};

export default S01;
