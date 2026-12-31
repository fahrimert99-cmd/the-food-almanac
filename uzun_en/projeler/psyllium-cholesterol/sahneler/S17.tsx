// Sahne 17 — doz: küçük ve dolu kaşık + sağda üç miktar.
import React from "react";
import { BaslikBlok, Etiket, INTER, ANTON, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBuyuk = K(1, "largest amount");
  const dozlar = [
    { bas: K(0, "3 and"), metin: "≈ 3 g", h: 80 },
    { bas: K(0, "7 grams"), metin: "≈ 7 g", h: 170 },
    { bas: tBuyuk, metin: "≈ 10 g", h: 250 },
  ];
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(1, "largest amount")} capa={[880, 330]} konum={[880, 170]} metin="LARGEST AMOUNT" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.3} satirlar={s.meta.baslik!.satirlar} x={1590} y={220} boyut={92} hiza="orta" />
      <Not t={t} bas={K(0, "a day")} metin="grams a day" x={1590} y={804} hiza="orta" boyut={30} />
      {dozlar.map((d, i) => {
        const [sc, al] = pop(t, d.bas, 0.5);
        const son = i === 2;
        return (
          <div key={d.metin} style={{ position: "absolute", left: 1370 + i * 155, top: 440, width: 130, height: 340,
            display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", opacity: al }}>
            <div style={{ fontFamily: ANTON, fontSize: 46, color: son ? RENK.koyuYesil : RENK.lacivert, whiteSpace: "nowrap",
              transform: `scale(${sc})` }}>{d.metin}</div>
            <div style={{ width: 90, height: d.h * sc, borderRadius: 10, background: son ? RENK.yesil : RENK.altin, fontFamily: INTER }} />
          </div>
        );
      })}
      <Not t={t} bas={K(1, "how much")} metin="How much you take seems to matter" x={1590} y={860} hiza="orta" boyut={32} agirlik={800}
        genislik={560} />
    </>
  );
};

export default S17;
