// Sahne 54 — özet: LDL yaklaşık –13 mg/dL.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler, m = s.meta;
  const [sc, al] = pop(t, K(0, "28 trials"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 30, 1920], [0, 50, 1820])}>
        <Etiket t={t} bas={K(0, "psyllium")} capa={[370, 720]} konum={[220, 340]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      <Not t={t} bas={K(0, "10 grams")} metin="About 10 grams a day" x={1490} y={130} hiza="orta" genislik={700} boyut={42} agirlik={800} />
      <Baslik t={t} bas={K(0, "lowered LDL")} metin={m.baslik!.satirlar[0]} x={1490} y={260} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "13") - 0.05} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1490} y={340} genislik={460} boyut={130} />
      <div style={{ position: "absolute", left: 1490, top: 638, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "10px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>28 TRIALS</div>
      <Not t={t} bas={K(1, "much smaller")} metin="Much smaller than what a statin typically does" x={1490} y={710} hiza="orta" genislik={640} boyut={34} />
      <Not t={t} bas={c[2].bas} metin="Your result may differ" x={1490} y={840} hiza="orta" genislik={640} boyut={38} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S54;
