// Sahne 39 — BMC Nephrology 2025: kreatinin hafif/geçici yükseldi, süzme hızı anlamlı değişmedi.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKre = K(1, "creatinine"), tGec = K(1, "temporary"), tFil = K(1, "kidney filtration"), tSig = K(1, "not change");
  const kart = eout(ilerle(t, tKre - 0.6, 0.5));
  const p1 = einout(ilerle(t, K(1, "rose"), 2.2)), p2 = einout(ilerle(t, tFil, 1.4));
  const etiket = (y: number, metin: string, renk: string, o: number) => (
    <text x={1120} y={y} opacity={o} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, fill: renk }}>{metin}</text>
  );
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 50, 1800])}>
        <Etiket t={t} bas={K(0, "analysis")} metin="CREATINE" capa={[570, 820]} konum={[900, 915]} renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "found")} satirlar={s.meta.baslik!.satirlar} x={1460} y={180} boyut={104} hiza="orta" />
      <div style={{ position: "absolute", left: 1085, top: 370, width: 760, height: 520, borderRadius: 28, opacity: kart,
        background: "#FCF8EC", border: `3px solid ${RENK.lacivert}`, boxShadow: "0 14px 34px rgba(48,40,34,0.18)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {etiket(430, "CREATININE", RENK.altin, eout(ilerle(t, tKre, 0.4)))}
        <line x1={1120} x2={1800} y1={580} y2={580} stroke={RENK.gri} strokeWidth={3} strokeDasharray="8 10" opacity={kart} />
        <path d="M1120 580 C1230 580 1270 490 1390 490 C1540 490 1600 565 1800 570" fill="none" stroke={RENK.altin} strokeWidth={11}
          strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p1} opacity={p1 > 0 ? 1 : 0} />
        {etiket(690, "FILTRATION RATE", RENK.koyuYesil, eout(ilerle(t, tFil, 0.4)))}
        <path d="M1120 760 C1300 755 1500 766 1800 760" fill="none" stroke={RENK.koyuYesil} strokeWidth={11}
          strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p2} opacity={p2 > 0 ? 1 : 0} />
      </svg>
      <Not t={t} bas={tGec} metin="slight, mostly temporary" x={1800} y={405} hiza="sag" boyut={28} agirlik={800} />
      <Not t={t} bas={tSig} metin="no significant change" x={1800} y={790} hiza="sag" boyut={30} agirlik={800} renk={RENK.koyuYesil} />
      <Not t={t} bas={tKre} metin="ILLUSTRATIVE" x={1465} y={845} hiza="orta" boyut={20} renk={RENK.gri} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S39;
