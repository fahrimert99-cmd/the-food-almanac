// Sahne 3 — videonun vaadi: neye bakılacak + öğle değişimleri (60 sonrası).
import React from "react";
import { Baslik, Ikon, Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "what to check"), 0.5);
  const [s2, a2] = pop(t, K(0, "lunch swaps"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [20, 10, 1880])} />
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={90} y={130} boyut={72} renk={RENK.lacivert} />
      <Ikon t={t} bas={K(0, "what to check")} ad="onay" x={600} y={130} boyut={76} />
      <div style={{ position: "absolute", left: 660, top: 130, transform: `translate(0, -50%) scale(${s1})`, transformOrigin: "0 50%", opacity: a1 }}>
        <Hap metin="WHAT TO CHECK" renk={RENK.yesil} boyut={34} />
      </div>
      <Ikon t={t} bas={K(0, "lunch swaps")} ad="ok" x={1130} y={130} boyut={76} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 1190, top: 130, transform: `translate(0, -50%) scale(${s2})`, transformOrigin: "0 50%", opacity: a2 }}>
        <Hap metin="LUNCH SWAPS" renk={RENK.altin} boyut={34} />
      </div>
      <VurguRozet t={t} bas={K(0, "after 60")} vurgu="60+" not="matter most" x={1710} y={220} genislik={270} boyut={92} />
    </>
  );
};

export default S03;
