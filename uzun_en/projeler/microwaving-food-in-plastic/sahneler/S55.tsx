// Sahne 55 — kanıt henüz belirsiz.
import React from "react";
import { AdimAkisi, Baslik, Hap, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (kütüphanedeki Hap statiktir)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, bitis = 1e9, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCalisma = K(1, "One study");
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [20, 12, 1880])} />
      <Baslik t={t} bas={K(0, "evidence")} bitis={tCalisma - 0.2} metin="STILL UNCERTAIN" x={960} y={98} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <KaynakEtiketi t={t} bas={tCalisma} metin="Marfella et al. · NEJM 2024" y={40} />
      <AdimAkisi t={t} x={960} y={122} boyut={32} numarali={false} adimlar={[
        { bas: K(1, "plastic in artery"), metin: "PLASTIC IN ARTERY BUILDUP", renk: RENK.altin },
        { bas: K(1, "more heart"), metin: "MORE HEART TROUBLE", renk: RENK.mercan },
      ]} />
      <ZHap t={t} bas={K(1, "linked")} x={1560} y={230} metin="A LINK, ONE STUDY" renk={RENK.lacivert} />
      <ZHap t={t} bas={K(1, "did not show")} x={1300} y={470} metin="CAUSE NOT SHOWN" renk={RENK.mercan} />
      <ZHap t={t} bas={K(1, "where the plastic")} x={1300} y={575} metin="PLASTIC SOURCE UNKNOWN" renk={RENK.mercan} />
    </>
  );
};

export default S55;
