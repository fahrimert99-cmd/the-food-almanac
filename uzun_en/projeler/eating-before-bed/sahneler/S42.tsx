// Sahne 42 — gece düşük şeker: eşik ve uykudaki belirtiler
import React from "react";
import { Baslik, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        {/* ölçüm cihazındaki sahte yazı */}
        <div style={{ position: "absolute", left: 817, top: 727, width: 44, height: 30, borderRadius: 10,
          background: "#3d4148", transform: "rotate(-27deg)" }} />
      </Kamera>
      <Baslik t={t} bas={0.2} metin={m.satirlar[0]} x={1450} y={170} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "below 70")} vurgu={m.vurgu!} not={m.not} x={1450} y={270} genislik={460} boyut={140} />
      <Not t={t} bas={K(1, "During sleep")} metin="DURING SLEEP" x={1200} y={575} boyut={30} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1200} y={640} aralik={92} boyut={40} isaret="nokta" genislik={680} ogeler={[
        { bas: K(1, "nightmares"), metin: "NIGHTMARES", renk: RENK.lacivert },
        { bas: K(1, "pajamas"), metin: "DAMP PAJAMAS", renk: RENK.lacivert },
        { bas: K(1, "sheets"), metin: "DAMP SHEETS", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S42;
