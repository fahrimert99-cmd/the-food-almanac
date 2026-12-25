// Sahne 35 — sade ve aromalı ayrı ayrı: ikisinde de kesin bağ yok.
import React from "react";
import { Baslik, Etiket, Hap, IkonYol, INTER, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string; ikon: "soru" | "ok"; asagi?: boolean }> =
  ({ t, bas, x, y, metin, renk, ikon, asagi }) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 12, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999,
        padding: "8px 24px 8px 14px", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep,
        boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
        <span style={{ display: "flex", transform: asagi ? "rotate(90deg)" : undefined }}><IkonYol ad={ikon} boyut={34} renk={renk} /></span>
        {metin}
      </div>
    );
  };

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tNo = c[1].bas, tFirm = K(2, "firm link"), tChance = K(3, "chance");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(2, "plain")} capa={[420, 430]} konum={[420, 250]} metin="PLAIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "flavored")} capa={[1480, 420]} konum={[1500, 250]} metin="FLAVORED" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Chen et al. · BMC Medicine · 2014" />
      <Baslik t={t} bas={K(0, "plain yogurt winning")} bitis={tNo - 0.15} metin="DID PLAIN WIN?" x={960} y={170} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tNo} bitis={tFirm - 0.15} metin="NOT CLEARLY" x={960} y={170} boyut={88} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={tFirm} metin="NO FIRM LINK" x={960} y={170} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Cip t={t} bas={K(3, "lower risk")} x={470} y={858} metin="LEANED LOWER" renk={RENK.yesil} ikon="ok" asagi />
      <Cip t={t} bas={K(3, "lower risk") + 0.15} x={1450} y={858} metin="LEANED LOWER" renk={RENK.yesil} ikon="ok" asagi />
      <Cip t={t} bas={tChance} x={960} y={858} metin="COULD BE CHANCE" renk={RENK.altin} ikon="soru" />
    </>
  );
};

export default S35;
