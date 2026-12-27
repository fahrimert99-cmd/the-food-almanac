// Sahne 45 — kıyma mı mercimek mi: protein karşılaştırması.
import React from "react";
import { Baslik, BaslikBlok, CubukGrafik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const t23 = K(0, "23"), t18 = K(1, "18");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1830])}>
        <Etiket t={t} bas={K(0, "ground beef")} capa={[350, 620]} konum={[260, 900]} metin="3 OZ COOKED BEEF" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cup")} capa={[900, 380]} konum={[760, 200]} metin="1 CUP LENTILS" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1580} y={140} boyut={86} hiza="orta" />
      <Baslik t={t} bas={t23 - 0.2} metin="PROTEIN, ABOUT" x={1590} y={340} boyut={38} hiza="orta" renk={RENK.lacivert} />
      {t >= t23 - 0.4 && (
        <CubukGrafik t={t} bas={t23} x={1340} y={450} w={500} h={300} maks={25}
          cubuklar={[{ etiket: "BEEF", deger: 23, metin: "23 g", renk: RENK.altin, bas: t23 }, { etiket: "LENTILS", deger: 18, metin: "18 g", renk: RENK.yesil, bas: t18 }]} />
      )}
      {[{ bas: K(1, "fiber"), m: "+ FIBER", y: 830 }, { bas: K(1, "almost no"), m: "ALMOST NO SAT FAT", y: 900 }].map((o) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.m} style={{ position: "absolute", left: 1590, top: o.y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
            fontFamily: INTER, fontWeight: 800, fontSize: 28, color: "#fff", background: RENK.koyuYesil, borderRadius: 999, padding: "8px 26px" }}>{o.m}</div>
        );
      })}
    </>
  );
};

export default S45;
