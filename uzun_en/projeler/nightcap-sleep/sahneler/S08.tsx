// Sahne 8 — ikinci yarıda uyanık kalma süresi yaklaşık iki katı (küçük çalışma, yalnız erkekler).
import React from "react";
import { BaslikBlok, CubukGrafik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tKat = K(0, "twice"), tSu = K(0, "water night"), tKucuk = K(1, "very small"), tErkek = K(1, "men only"), tDik = K(1, "caution");
  const [sc, al] = pop(t, tErkek, 0.5);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [40, 24, 1860], [60, 40, 1780])}>
        <Etiket t={t} bas={K(0, "awake") - 0.1} capa={[655, 385]} konum={[900, 290]} metin="AWAKE" renk={RENK.altin} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "second half") - 0.1} satirlar={b.satirlar} x={1500} y={150} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={tKat - 0.1} vurgu={b.vurgu!} not={b.not} x={1500} y={232} genislik={500} boyut={96} />
      <CubukGrafik t={t} bas={tKat} x={1210} y={560} w={580} h={250} maks={2.1} cubuklar={[
        { etiket: "after alcohol", deger: 2, metin: "≈ 2×", renk: RENK.mercan, bas: tKat },
        { etiket: "water night", deger: 1, metin: "1×", renk: RENK.yesil, bas: tSu - 0.1 },
      ]} />
      <div style={{ position: "absolute", left: 430, top: 90, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, tKucuk - 0.1, 0.4)) }}>
        <Hap metin="VERY SMALL STUDY" renk={RENK.lacivert} boyut={28} />
      </div>
      <div style={{ position: "absolute", left: 790, top: 90, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="MEN ONLY" renk={RENK.mercan} boyut={28} />
      </div>
      <div style={{ position: "absolute", left: 560, top: 170, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, tDik - 0.1, 0.4)) }}>
        <Hap metin="TREAT WITH CAUTION" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S08;
