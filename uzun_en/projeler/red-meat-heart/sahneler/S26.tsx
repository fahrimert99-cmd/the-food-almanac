// Sahne 26 — APPROACH denemesi: üç protein tabağı
import React from "react";
import { Baslik, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAd = K(1, "approach");
  const [sc, al] = pop(t, K(2, "four"), 0.5);
  const tabak: [string, number, number, string][] = [
    ["LEAN RED MEAT", 365, K(2, "lean red"), RENK.mercan],
    ["LEAN POULTRY", 960, K(2, "lean poultry"), RENK.altin],
    ["PLANT PROTEIN", 1555, K(2, "plant"), RENK.yesil],
  ];
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [25, 14, 1870])} />
      <Baslik t={t} bas={K(0, "california")} bitis={tAd - 0.2} metin="A CALIFORNIA TRIAL" x={960} y={220} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tAd} metin="APPROACH" x={720} y={225} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "113")} vurgu="113" not="healthy adults completed it" x={1310} y={120} genislik={420} />
      {tabak.map(([m, x, bas, r]) => {
        const [c, o] = pop(t, bas, 0.5);
        return (
          <div key={m} style={{ position: "absolute", left: x, top: 790, transform: `translate(-50%,0) scale(${c})`, opacity: o }}>
            <Hap metin={m} renk={r} boyut={34} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 960, top: 865, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "8px 34px", fontFamily: "Anton", fontSize: 44, letterSpacing: 2, whiteSpace: "nowrap" }}>
        4 WEEKS EACH
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};
export default S26;
