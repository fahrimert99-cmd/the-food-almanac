// Sahne 32 — Koreli araştırmacıların 13 çalışmalık havuzu: kahve içenlerde benzer risk.
import React from "react";
import { BaslikBlok, Baslik, Hap, KaynakEtiketi, Kamera, Not, RENK, ANTON, SP, VurguRozet, kameraYolu, kelimeZamani, pop,
  sol } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const sonuc = K(0, "coffee drinkers");
  const [s1, a1] = pop(t, sonuc, 0.5);
  const [s2, a2] = pop(t, K(0, "as everyone"), 0.5);
  const [s3, a3] = pop(t, K(0, "same risk"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 45, 1800])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "Korean")} metin="POOLED ANALYSIS" x={1500} y={170} boyut={40} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <BaslikBlok t={t} bas={K(0, "13")} satirlar={b.satirlar} x={1500} y={260} boyut={104} hiza="orta" />
      <Not t={t} bas={K(0, "300,000")} metin="more than 300,000 people" x={1500} y={330} hiza="orta" genislik={700} boyut={38} />
      <div style={{ position: "absolute", left: 1500, top: 430, width: 700, transform: "translateX(-50%)", display: "flex",
        flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{ opacity: a1, transform: `scale(${s1})` }}><Hap metin="COFFEE DRINKERS" renk={RENK.koyuYesil} boyut={32} /></div>
        <div style={{ opacity: a3, transform: `scale(${s3})`, fontFamily: ANTON, fontSize: 76, lineHeight: 1, color: RENK.altin }}>≈</div>
        <div style={{ opacity: a2, transform: `scale(${s2})` }}><Hap metin="EVERYONE ELSE" renk={RENK.gri} boyut={32} /></div>
      </div>
      <div style={{ opacity: sol(t, 1e9) }}>
        <VurguRozet t={t} bas={K(0, "risk")} vurgu={b.vurgu!} not={b.not} x={1500} y={700} genislik={560} boyut={92} />
      </div>
    </>
  );
};

export default S32;
