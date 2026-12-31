// Sahne 36 — Rudel 2011: üst şeritte sırayla çalışma düzeni, cam kapta etiket.
import React from "react";
import { AdimAkisi, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t1 = K(0, "with no") - 0.15, t2 = c[1].bas - 0.15;
  const serit = [
    { bas: 0, bitis: t1, adimlar: [
      { bas: K(0, "20 people"), metin: "20 PEOPLE", renk: RENK.lacivert },
      { bas: K(0, "five families"), metin: "5 FAMILIES", renk: RENK.lacivert },
      { bas: K(0, "fresh food"), metin: "FRESH FOOD", renk: RENK.yesil },
      { bas: K(0, "three days"), metin: "3 DAYS", renk: RENK.altin },
    ] },
    { bas: t1, bitis: t2, adimlar: [
      { bas: K(0, "no canned"), metin: "✕  CANNED FOOD", renk: RENK.mercan },
      { bas: K(0, "plastic packaging"), metin: "✕  PLASTIC PACKAGING", renk: RENK.mercan },
    ] },
    { bas: t2, bitis: 1e9, adimlar: [
      { bas: K(1, "caterer"), metin: "CATERED MEALS", renk: RENK.yesil },
      { bas: K(1, "plastic utensils"), metin: "✕  PLASTIC UTENSILS", renk: RENK.mercan },
      { bas: K(1, "nonstick"), metin: "✕  NONSTICK COOKWARE", renk: RENK.mercan },
    ] },
  ];
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "leftovers")} capa={[1500, 480]} konum={[1640, 230]} metin="LEFTOVERS IN GLASS" renk={RENK.yesil} />
      </Kamera>
      {serit.map((g, i) => (
        <div key={i} style={{ opacity: sol(t, g.bitis) }}>
          {t >= g.bas && <AdimAkisi t={t} x={860} y={84} boyut={28} numarali={false} adimlar={g.adimlar} />}
        </div>
      ))}
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} y={884} />}
    </>
  );
};

export default S36;
