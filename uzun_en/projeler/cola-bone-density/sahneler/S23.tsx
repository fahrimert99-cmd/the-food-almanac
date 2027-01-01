// Sahne 23 — kalsiyum-fosfor dengesi ve kalça kırığı çalışmalarına geçiş.
import React from "react";
import { Etiket, Ikon, Kamera, BaslikBlok, Not, Hap, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tDenge = K(1, "balance"), tSonra = K(2, "Later");
  const [sc, al] = pop(t, K(2, "broken hips"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(0, "phosphorus")} capa={[1030, 450]} konum={[1140, 115]} metin="PHOSPHORUS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "calcium")} capa={[320, 620]} konum={[340, 800]} metin="CALCIUM" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "phosphorus") + 0.2} satirlar={b.satirlar} x={1590} y={190} boyut={92} hiza="orta" />
      <Not t={t} bas={K(0, "not significantly")} bitis={tSonra} metin="Total phosphorus: not significantly higher" x={1590} y={460} hiza="orta" genislik={560} boyut={38} />
      <Ikon t={t} bas={tDenge} bitis={tSonra} ad="uyari" x={1590} y={650} zemin={RENK.altin} />
      <Not t={t} bas={tDenge} bitis={tSonra} metin="Calcium-to-phosphorus balance: lower" x={1590} y={720} hiza="orta" genislik={560} boyut={38} agirlik={800} />
      <BaslikBlok t={t} bas={tSonra + 0.3} satirlar={["BROKEN HIPS"]} x={1590} y={560} boyut={100} hiza="orta" renkler={[RENK.mercan]} />
      <div style={{ position: "absolute", left: 1590, top: 680, transform: `translate(-50%, 0) scale(${sc})`, opacity: al * sol(t, 1e9) }}>
        <Hap metin="TWO MUCH LARGER STUDIES" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S23;
