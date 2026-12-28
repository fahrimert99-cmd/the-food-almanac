// Sahne 34 — keten yağı: omega-3 ve küçük bir çalışma.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const dusuk = K(1, "lower pressure");
  const a = eout(ilerle(t, dusuk, 0.5));
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(1, "omega")} capa={[960, 620]} konum={[1520, 700]} metin="OMEGA-3 FAT" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "oil")} metin="THE OIL?" x={400} y={220} boyut={128} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "59")} vurgu="59 MEN" not="middle aged · high blood fats" x={400} y={380} genislik={500} />
      <div style={{ position: "absolute", left: 400, top: 670, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "small trial"), 0.4)) }}>
        <div style={{ position: "relative" }}><Hap metin="ONE SMALL TRIAL" renk={RENK.altin} /></div>
      </div>
      {/* ok aşağı bakar: basınç düşüşü */}
      <div style={{ position: "absolute", left: 90, top: 788, width: 84, height: 84, transform: "rotate(90deg)" }}>
        <Ikon t={t} bas={dusuk} ad="ok" x={42} y={42} boyut={84} />
      </div>
      <div style={{ position: "absolute", left: 200, top: 798, opacity: a, fontFamily: ANTON, fontSize: 50, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>
        LOWER PRESSURE
      </div>
    </>
  );
};

export default S34;
