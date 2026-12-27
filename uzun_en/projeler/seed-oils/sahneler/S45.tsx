// Sahne 45: salata sosu olarak sıvı yağ
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDress = K(0, "dress salads"), tYag = K(0, "olive or canola"), tSirke = K(0, "vinegar"), tLimon = K(0, "lemon");
  const tYerine = K(1, "in place of"), tSos = K(1, "creamy");
  const hap = (bas: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1450, top: y, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
        <Hap metin={metin} renk={renk} boyut={34} />
      </div>
    );
  };
  const cizgi = eout(ilerle(t, tSos + 0.5, 0.5));
  const [sc, al] = pop(t, tSos, 0.5);
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1900], [30, 10, 1810])}>
        <Etiket t={t} bas={tYag} capa={[555, 440]} konum={[870, 300]} metin="OIL" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tLimon} capa={[920, 860]} konum={[1180, 850]} metin="LEMON" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={tDress} satirlar={s.meta.baslik!.satirlar} x={1450} y={190} boyut={116} hiza="orta" />
      {hap(tYag, 420, "OLIVE OR CANOLA", RENK.altin)}
      {hap(tSirke, 500, "+ VINEGAR OR LEMON", RENK.yesil)}
      <Not t={t} bas={tYerine} metin="in place of" x={1450} y={625} hiza="orta" boyut={36} genislik={600} agirlik={800} />
      <div style={{ position: "absolute", left: 1450, top: 690, opacity: al, transform: `translateX(-50%) scale(${sc})`, whiteSpace: "nowrap" }}>
        <Hap metin="CREAMY, BUTTERY SAUCE" renk={RENK.mercan} boyut={34} />
        <div style={{ position: "absolute", left: 0, top: "50%", height: 6, width: `${cizgi * 100}%`, background: RENK.mercan }} />
      </div>
      <Ikon t={t} bas={tSos + 0.5} ad="carpi" x={1450} y={820} zemin={RENK.mercan} />
    </>
  );
};

export default S45;
