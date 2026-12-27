// Sahne 46: ekleme, yerine koy; kaşıkla ölç
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSwap = K(0, "swap"), tKal = K(1, "dense in calories"), tUst = K(1, "on top of"), tTere = K(1, "butter");
  const tOlc = K(2, "Measure"), tBel = K(2, "waistline");
  const satir = (bas: number, y: number, metin: string, renk: string, ikon: "onay" | "carpi") => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <>
        <Ikon t={t} bas={bas} ad={ikon} x={1180} y={y} boyut={78} zemin={renk} bitis={tOlc} />
        <div style={{ position: "absolute", left: 1245, top: y, opacity: al * sol(t, tOlc), transform: `translateY(-50%) scale(${sc})`, transformOrigin: "0 50%", whiteSpace: "nowrap" }}>
          <Hap metin={metin} renk={renk} boyut={32} />
        </div>
      </>
    );
  };
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 30, 1790])}>
        <Etiket t={t} bas={tKal} bitis={tOlc} capa={[830, 690]} konum={[1060, 860]} metin="DENSE IN CALORIES" renk={RENK.mercan} />
        <Etiket t={t} bas={tOlc} capa={[430, 480]} konum={[280, 240]} metin="MEASURE IT" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <BaslikBlok t={t} bas={tSwap} satirlar={s.meta.baslik!.satirlar} x={1450} y={200} boyut={116} hiza="orta" />
      {satir(tUst, 520, "OIL ON TOP OF BUTTER", RENK.mercan, "carpi")}
      {satir(tTere + 0.4, 660, "OIL INSTEAD OF BUTTER", RENK.yesil, "onay")}
      <BaslikBlok t={t} bas={tOlc + 0.45} satirlar={["USE A", "SPOON"]} x={1450} y={560} boyut={104} hiza="orta" />
      <Not t={t} bas={tBel} metin="if your waistline matters to you" x={1450} y={760} hiza="orta" boyut={36} genislik={700} />
    </>
  );
};

export default S46;
