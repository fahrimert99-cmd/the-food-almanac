// Sahne 46 — sıvı kısıtlaması, alerji ve PKU.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; y: number; ust: string; alt: string }> = ({ t, bas, y, ust, alt }) => {
  const a = eout(ilerle(t, bas, 0.5)) * sol(t, 1e9);
  return (
    <div style={{ position: "absolute", left: 1180, top: y, width: 620, opacity: a, transform: `translateX(${(1 - a) * 30}px)`,
      background: "#FCF8EC", borderLeft: `10px solid ${RENK.altin}`, borderRadius: 18, padding: "18px 30px",
      boxShadow: "0 10px 26px rgba(48,40,34,0.16)", fontFamily: "Inter", color: RENK.lacivert }}>
      <div style={{ fontWeight: 800, fontSize: 38 }}>{ust}</div>
      <div style={{ fontWeight: 500, fontSize: 30, marginTop: 4 }}>{alt}</div>
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [40, 20, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "fluids")} metin="FLUID LIMIT" capa={[420, 560]} konum={[720, 220]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "powder")} metin="POWDER" capa={[880, 730]} konum={[1300, 880]} renk={RENK.koyuYesil} bitis={K(2, "phenylalanine")} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "ask before")} satirlar={b.satirlar} x={1490} y={190} boyut={104} hiza="orta" />
      <Not t={t} bas={K(0, "heart")} metin="e.g. heart or kidney trouble" x={1490} y={380} hiza="orta" genislik={620} />
      <Kutu t={t} bas={K(1, "allergic")} y={480} ust="ALLERGY" alt="Try not to breathe in the powder" />
      <Kutu t={t} bas={K(2, "phenylalanine")} y={660} ust="PKU" alt="Some products contain phenylalanine" />
    </>
  );
};

export default S46;
