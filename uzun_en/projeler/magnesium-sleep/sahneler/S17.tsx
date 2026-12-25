// Sahne 17 — İran denemesi: bozuk yazılı takvim örtülür, yerine 8 haftalık sade çizim gelir.
import React from "react";
import { ANTON, AbsoluteFill, BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t8 = K(1, "eight weeks");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        {/* sahte harfli takvimi kâğıt tonunda, kenarı yumuşak yamayla ört (şişe mantarı açıkta kalır) */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="s17k" gradientUnits="userSpaceOnUse" x1={150} y1={0} x2={860} y2={0}>
              <stop offset="0" stopColor="rgb(247,245,232)" /><stop offset="0.6" stopColor="rgb(247,246,233)" /><stop offset="1" stopColor="rgb(249,248,239)" />
            </linearGradient>
            <filter id="s17b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
          </defs>
          <rect x={158} y={46} width={680} height={378} fill="url(#s17k)" filter="url(#s17b)" />
          <path d="M 170 58 H 830 V 462 H 510 V 446 H 394 V 462 H 170 Z" fill="url(#s17k)" />
        </svg>
        <Etiket t={t} bas={K(1, "magnesium")} capa={[470, 640]} konum={[200, 500]} renk={RENK.altin} metin="MAGNESIUM" />
        <Etiket t={t} bas={K(1, "placebo")} capa={[590, 860]} konum={[880, 930]} renk={RENK.altin} metin="OR PLACEBO" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "Iran")} satirlar={["IRAN"]} x={1840} y={190} boyut={120} hiza="sag" />
      <Not t={t} bas={K(1, "46 people")} metin="46 adults aged 60 to 75" x={1840} y={278} boyut={40} hiza="sag" />
      <Not t={t} bas={K(1, "insomnia")} metin="with insomnia" x={1840} y={334} boyut={36} renk={RENK.koyuYesil} hiza="sag" agirlik={800} />
      {/* 8 haftalık sayaç */}
      <AbsoluteFill>
        {Array.from({ length: 8 }, (_, i) => {
          const [sc, al] = pop(t, t8 + i * 0.09 - 0.05, 0.4);
          return (
            <div key={i} style={{ position: "absolute", left: 1330 + (i % 4) * 132, top: 500 + Math.floor(i / 4) * 132, width: 112, height: 112,
              borderRadius: 18, background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, opacity: al, transform: `scale(${sc})`,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: RENK.lacivert }}>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 18, letterSpacing: 2, color: RENK.gri }}>WEEK</div>
              <div style={{ fontFamily: ANTON, fontSize: 54, lineHeight: 1.1 }}>{i + 1}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <BaslikBlok t={t} bas={t8} satirlar={s.meta.baslik!.satirlar} x={1584} y={830} boyut={96} hiza="orta" renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S17;
