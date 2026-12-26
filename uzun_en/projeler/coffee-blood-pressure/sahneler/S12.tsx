// Sahne 12 — Hollanda meta-analizi: 16 çalışma, ~1.000 yetişkin; kahve ve kafein ayrı.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// ortalanmış, yaylanarak gelen hap (x,y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number; renk?: string }> = ({
  t, bas, bitis = 1e9, metin, x, y, renk = RENK.altin,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "They looked") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        <Etiket t={t} bas={K(1, "trials of coffee")} metin="COFFEE TRIALS" capa={[470, 660]} konum={[230, 330]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "trials of caffeine")} metin="CAFFEINE TRIALS" capa={[1210, 560]} konum={[980, 300]} renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "16")} vurgu="16" not="randomized trials" x={420} y={150} genislik={360} bitis={t2} />
      <H t={t} bas={K(0, "week or more")} bitis={t2} metin="A WEEK OR MORE" x={960} y={120} />
      <VurguRozet t={t} bas={K(0, "about one thousand")} vurgu="≈ 1,000" not="adults" x={1710} y={150} genislik={330} bitis={t2} />
      <H t={t} bas={K(1, "separately")} metin="LOOKED AT SEPARATELY" x={960} y={120} />
    </>
  );
};

export default S12;
