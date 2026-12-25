// Sahne 24 — akşam yemeği sonrası benzer yükseliş, gece patatesten sonra daha düşük; sektör fonu notu.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.2, b2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(1, "potato meals")} metin="POTATO" capa={[520, 780]} konum={[830, 690]} renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "After dinner")} satirlar={["AFTER", "DINNER"]} x={1140} y={240} boyut={110} bitis={b1} />
      <Not t={t} bas={K(0, "rose about")} metin="Blood sugar rose about the same with either one" x={1140} y={500} genislik={640} boyut={46} agirlik={800} bitis={b1} />
      <BaslikBlok t={t} bas={K(1, "Overnight")} satirlar={["OVERNIGHT"]} x={1140} y={260} boyut={130} bitis={b2} />
      <Not t={t} bas={K(1, "ran lower")} metin="Lower after the potato dinners" x={1140} y={400} genislik={640} boyut={46} agirlik={800} bitis={b2} />
      <AdimAkisi t={t} x={1400} y={610} boyut={30} numarali={false} adimlar={[
        { bas: c[2].bas, metin: "POTATO INDUSTRY", renk: RENK.altin },
        { bas: K(2, "pay for"), metin: "THIS STUDY", renk: RENK.koyuYesil },
      ]} />
      <Ikon t={t} bas={c[2].bas} ad="uyari" zemin={RENK.altin} x={1400} y={260} boyut={130} />
      <BaslikBlok t={t} bas={K(2, "industry funding")} satirlar={["INDUSTRY", "FUNDING"]} x={1400} y={410} boyut={84} hiza="orta" />
      <Not t={t} bas={K(2, "helped")} metin="helped pay for this study" x={1400} y={700} hiza="orta" genislik={700} boyut={36} />
    </>
  );
};

export default S24;
