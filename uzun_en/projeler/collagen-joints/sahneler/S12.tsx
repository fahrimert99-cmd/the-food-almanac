// Sahne 12 — kıkırdak hücreleri: sinyal fikri henüz sınanmadı; kanda görünmek onarım değil.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Ikon, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const P = ({ t, bas, bitis = 1e9, x, y, metin }: { t: number; bas: number; bitis?: number; x: number; y: number; metin: string }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  ) : null;
};

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSin = K(0, "signals"), tFikir = K(1, "an idea"), tKan = K(2, "Showing up"), tOnar = K(2, "repairing");
  const [s1, a1] = pop(t, tKan, 0.5);
  const [s2, a2] = pop(t, tOnar, 0.5);
  const kutu = (sc: number, al: number, top: number, renk: string, metin: string) => (
    <div style={{ position: "absolute", left: 1480, top, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 999, padding: "14px 36px", fontFamily: INTER, fontWeight: 800,
      fontSize: 36, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1830])}>
        <Parcaciklar t={t} bas={tSin - 0.4} kaynak={[1180, 180]} hedef={[690, 500]} adet={28} aralik={0.14} kavis={-90}
          renk={RENK.mercan} boyut={7} tohum="sinyal" hedefYayilma={300} />
        <Etiket t={t} bas={K(0, "cells that")} capa={[690, 510]} konum={[1350, 640]} bitis={tKan} metin="CARTILAGE CELLS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "fragments")} capa={[1030, 250]} konum={[1370, 180]} bitis={tKan} metin="FRAGMENTS" renk={RENK.koyuYesil} />
      </Kamera>
      <P t={t} bas={tSin} bitis={tFikir} x={1450} y={430} metin="SIGNALS?" />
      <P t={t} bas={tFikir} bitis={tKan} x={1450} y={430} metin="STILL TO BE TESTED" />
      <Ikon t={t} bas={tFikir + 0.2} bitis={tKan} ad="soru" x={1450} y={325} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={tKan} satirlar={s.meta.baslik!.satirlar} x={1480} y={250} boyut={96} hiza="orta" />
      {a1 > 0 && kutu(s1, a1, 520, RENK.koyuYesil, "IN THE BLOOD")}
      <Ikon t={t} bas={K(2, "not the same")} ad="carpi" x={1480} y={665} boyut={88} zemin={RENK.mercan} />
      {a2 > 0 && kutu(s2, a2, 730, RENK.mercan, "A REPAIRED KNEE")}
    </>
  );
};

export default S12;
