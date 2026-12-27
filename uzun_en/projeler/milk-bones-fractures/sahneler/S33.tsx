// Sahne 33 — çalışmanın sınırları: solda masa (süt, defter), sağda iki not.
import React from "react";
import { BaslikBlok, INTER, Ikon, KaynakEtiketi, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; ust: string; metin: string; renk: string; ek?: string; ekBas?: number }> = ({
  t, bas, y, ust, metin, renk, ek, ekBas = 0,
}) => {
  const p = eout(ilerle(t, bas, 0.5));
  const [sc, al] = pop(t, ekBas, 0.5);
  return (
    <div style={{ position: "absolute", left: 1000, top: y, width: 820, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
      background: RENK.kagitAcik, borderLeft: `14px solid ${renk}`, borderRadius: 20, padding: "22px 34px 24px",
      boxShadow: "0 12px 30px rgba(48,40,34,0.16)", fontFamily: INTER }}>
      <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: 4, color: renk }}>{ust}</div>
      <div style={{ fontWeight: 800, fontSize: 42, lineHeight: 1.25, color: RENK.lacivert, marginTop: 6 }}>{metin}</div>
      {ek && (
        <div style={{ opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%", marginTop: 14, display: "inline-block",
          background: RENK.yesil, color: "#fff", borderRadius: 999, padding: "8px 22px", fontWeight: 800, fontSize: 28 }}>{ek}</div>
      )}
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])} />
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={1100} opak={0.9} />
      <BaslikBlok t={t} bas={0.25} satirlar={s.meta.baslik?.satirlar ?? []} x={1000} y={200} boyut={100} />
      <Kart t={t} bas={K(0, "analysis")} y={430} ust="HIP FRACTURE RESULT" metin="Not planned as a main test" renk={RENK.altin} />
      <Kart t={t} bas={K(1, "funding")} y={620} ust="FUNDING" metin="Included dairy industry groups" renk={RENK.mercan}
        ek="Authors: funders had no role" ekBas={K(1, "funders had no role")} />
      <Ikon t={t} bas={K(0, "not planned")} ad="uyari" x={1810} y={440} boyut={80} zemin={RENK.altin} />
      <KaynakEtiketi t={t} metin="Iuliano et al. · BMJ · 2021" bas={K(0, "result")} />
    </>
  );
};

export default S33;
