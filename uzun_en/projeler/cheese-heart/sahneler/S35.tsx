// Sahne 35 — bütün süt yağı incelendi, yalnız peynir değil; peyniri yerine geleceği şeyle kıyasla.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(2, "Compare") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(2, "cheese")} capa={[240, 540]} konum={[330, 160]} metin="CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "instead")} capa={[820, 460]} konum={[900, 180]} metin="OR SOMETHING ELSE" renk={RENK.yesil} />
      </Kamera>
      <AdimAkisi t={t} x={1460} y={360} boyut={34} numarali={false}
        adimlar={[{ bas: K(0, "all dairy fat"), metin: "ALL DAIRY FAT", renk: RENK.altin }]} />
      <Not t={t} bas={K(0, "not cheese")} bitis={gec} metin="not cheese alone" x={1460} y={420} hiza="orta" genislik={600} boyut={44} />
      <Not t={t} bas={K(1, "consistent")} bitis={gec} metin="Still, the message is consistent." x={1460} y={560} hiza="orta" genislik={700} boyut={36} agirlik={800} renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(2, "what would be")} satirlar={["INSTEAD OF", "WHAT?"]} x={1460} y={560} boyut={130} hiza="orta" />
      <Ikon t={t} bas={K(2, "your plate")} ad="soru" x={1460} y={850} boyut={120} zemin={RENK.altin} />
    </>
  );
};

export default S35;
