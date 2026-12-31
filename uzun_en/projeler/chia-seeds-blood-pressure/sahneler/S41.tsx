// Sahne 41 — ıslatma tarifi.
import React from "react";
import { Baslik, Hap, Kamera, Liste, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])} />
      <div style={{ position: "absolute", left: 930, top: 110, opacity: eout(ilerle(t, K(0, "Second"), 0.4)) }}>
        <Hap metin="STEP 2" renk={RENK.altin} />
      </div>
      <Baslik t={t} bas={K(0, "soak")} metin={b.satirlar[0]} x={926} y={255} boyut={140} renk={RENK.koyuYesil} />
      <Liste t={t} x={930} y={360} aralik={92} boyut={38} isaret="sayi" genislik={900} ogeler={[
        { bas: K(1, "quarter cup"), metin: "¼ cup chia" },
        { bas: K(1, "one cup"), metin: "1 cup milk or soy drink" },
        { bas: K(1, "stir again"), metin: "Wait, then stir again" },
      ]} />
      <VurguRozet t={t} bas={K(1, "fifteen minutes")} vurgu={b.vurgu!} not="wait at least" x={1150} y={655} genislik={420} boyut={96} />
      <div style={{ position: "absolute", left: 1420, top: 730, opacity: eout(ilerle(t, K(2, "two servings"), 0.5)) }}>
        <Hap metin="≈ 2 SERVINGS" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S41;
