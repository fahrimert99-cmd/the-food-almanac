// Sahne 24 — 2019 çapraz denemesi: karpuz haftaları ve kurabiye haftaları yan yana.
import React from "react";
import { ANTON, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = s.meta.baslik?.satirlar ?? [];
  const p = eout(ilerle(t, K(0, "trial"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1860])}>
        <Cip t={t} bas={K(0, "two cups")} x={512} y={855} metin="2 CUPS A DAY · 4 WEEKS" renk={RENK.mercan} />
        <Cip t={t} bas={K(0, "low-fat cookies")} x={1428} y={855} metin="LOW-FAT COOKIES · 4 WEEKS" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 960, top: 52, transform: `translate(-50%, ${(1 - p) * -16}px)`, opacity: p,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 28, padding: "4px 44px 8px", whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 92, color: RENK.lacivert, boxShadow: "0 12px 28px rgba(48,40,34,0.22)" }}>
        {satirlar[0]} <span style={{ color: RENK.koyuYesil }}>{satirlar[1]}</span>
      </div>
      <Cip t={t} bas={K(0, "same funder")} x={560} y={250} metin="SAME FUNDER" renk={RENK.altin} />
      <Cip t={t} bas={K(0, "33")} x={900} y={250} metin="33 ADULTS" renk={RENK.lacivert} />
      <Cip t={t} bas={K(0, "overweight")} x={1330} y={250} metin="OVERWEIGHT OR OBESITY" renk={RENK.lacivert} />
    </>
  );
};

export default S24;
