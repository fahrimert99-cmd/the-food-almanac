// Sahne 15 — 2019, tip 2 diyabetli 60 kişi: altı hafta sonunda daha düşük değerler.
import React from "react";
import { Etiket, Hap, IkonYol, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(0, "type 2 diabetes"), 0.5);
  const [s2, a2] = pop(t, K(0, "six weeks"), 0.5);
  const [s3, a3] = pop(t, K(0, "lower readings"), 0.55);
  const [s4, a4] = pop(t, K(0, "comparison group"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(0, "a little under")} capa={[480, 520]} konum={[235, 560]} metin="UNDER 1 CUP A DAY" renk={RENK.mercan} boyut={27} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "60 people")} vurgu="60" not="people in the trial" x={1040} y={70 + 40} genislik={340} />
      <div style={{ position: "absolute", left: 1260, top: 120, transform: `scale(${s1})`, transformOrigin: "0 50%", opacity: a1 }}>
        <Hap metin="TYPE 2 DIABETES" renk={RENK.lacivert} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1260, top: 195, transform: `scale(${s2})`, transformOrigin: "0 50%", opacity: a2 }}>
        <Hap metin="FOR 6 WEEKS" renk={RENK.altin} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 1290, top: 298, transform: `translate(-50%,0) scale(${s3})`, opacity: a3, whiteSpace: "nowrap",
        display: "flex", alignItems: "center", gap: 20, background: "#FCF8EC", border: `4px solid ${RENK.yesil}`, borderRadius: 26,
        padding: "8px 30px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <span style={{ display: "flex", transform: "rotate(90deg)" }}><IkonYol ad="ok" boyut={52} renk={RENK.yesil} kalinlik={8} /></span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.koyuYesil }}>LOWER READINGS</span>
        <span style={{ opacity: a4, transform: `scale(${s4})`, fontFamily: INTER, fontWeight: 600, fontSize: 26, color: RENK.lacivert }}>
          vs. comparison group</span>
      </div>
    </>
  );
};

export default S15;
