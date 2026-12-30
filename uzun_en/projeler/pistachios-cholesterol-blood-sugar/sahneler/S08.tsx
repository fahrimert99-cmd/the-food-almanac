// Sahne 8 — potasyum: fıstık tabağı ve böbrek gravürü.
import React from "react";
import { Baslik, Hap, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sh, ah] = pop(t, K(1, "helps"), 0.5);
  const [sk, ak] = pop(t, K(1, "kidneys"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        {/* sahte imzayı örten kâğıt yaması */}
        <div style={{ position: "absolute", left: 1662, top: 678, width: 62, height: 24, background: "#F3EDDC", filter: "blur(2px)" }} />
      </Kamera>
      <Baslik t={t} bas={K(0, "potassium")} metin={b.satirlar[0]} x={960} y={200} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "285")} vurgu={b.vurgu!} not={b.not} x={960} y={430} boyut={100} genislik={360} />
      <Ikon t={t} bas={K(1, "helps")} ad="onay" x={500} y={310} boyut={110} />
      <div style={{ position: "absolute", left: 500, top: 800, transform: `translate(-50%, 0) scale(${sh})`, opacity: ah }}>
        <Hap metin="HELPS MANY PEOPLE" renk={RENK.yesil} boyut={32} />
      </div>
      <Ikon t={t} bas={K(1, "matters")} ad="uyari" x={1460} y={285} boyut={110} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1460, top: 800, transform: `translate(-50%, 0) scale(${sk})`, opacity: ak }}>
        <Hap metin="WEAK KIDNEYS? CAUTION" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S08;
