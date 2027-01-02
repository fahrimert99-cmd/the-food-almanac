// Sahne 15 — haftada ikiden fazla porsiyon: %57 daha düşük olasılık.
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [s1, a1] = pop(t, K(0, "less than once"), 0.5);
  const [s2, a2] = pop(t, K(0, "more than two"), 0.5);
  const satir: React.CSSProperties = { position: "absolute", left: 1080, width: 720, display: "flex", justifyContent: "center" };
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 35, 1820])} />
      <div style={{ ...satir, top: 150, opacity: a1, transform: `scale(${s1})` }}>
        <Hap metin="UNDER ONCE A WEEK" renk={RENK.mercan} boyut={34} />
      </div>
      <div style={{ ...satir, top: 250, opacity: a2, transform: `scale(${s2})` }}>
        <Hap metin="OVER 2 PORTIONS A WEEK" renk={RENK.yesil} boyut={34} />
      </div>
      <VurguRozet t={t} bas={K(0, "57")} vurgu={b.vurgu!} not={b.not} x={1440} y={420} genislik={600} boyut={200} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "lower odds")} metin={b.satirlar[0]} x={1440} y={790} boyut={100} hiza="orta" renk={RENK.lacivert} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S15;
