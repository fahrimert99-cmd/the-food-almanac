// Sahne 53 — kanıt özeti: Çin denemesi, bakım evi ve derleme.
import React from "react";
import { Hap, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = s.cumleler[1].bas - 0.1;
  const hap = (bas: number, metin: string, renk: string, y: number) => {
    const a = eout(ilerle(t, bas, 0.5));
    return a > 0 && (
      <div style={{ position: "absolute", left: 930, top: y, transform: `translate(-50%, ${(1 - a) * 14}px)`, opacity: a }}>
        <Hap metin={metin} renk={renk} boyut={28} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])} />
      <KaynakEtiketi t={t} bas={K(0, "high risk")} bitis={gec} metin="Neal et al. · NEJM · 2021" />
      <KaynakEtiketi t={t} bas={gec + 0.1} metin="Nature Medicine 2023 · Cochrane 2022" />
      <div style={{ opacity: sol(t, gec) }}>
        <VurguRozet t={t} bas={K(0, "14 percent")} vurgu="14%" not="fewer strokes" x={930} y={140} genislik={340} renk={RENK.koyuYesil} />
        <VurguRozet t={t} bas={K(0, "about 3")} vurgu="≈ 3" not="points lower, top number" x={930} y={335} genislik={340} />
      </div>
      {hap(K(1, "care home"), "CARE HOME TRIAL", RENK.altin, 180)}
      {hap(K(1, "review of 26"), "REVIEW OF 26 TRIALS", RENK.lacivert, 270)}
      {hap(K(1, "pressure fall"), "PRESSURE FELL ↓", RENK.yesil, 360)}
    </>
  );
};

export default S53;
