// Sahne 47 — demir normalse çayın tadını çıkar; değişiklik olursa doktora sor.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tEnjoy = K(1, "Enjoy"), tCheck = K(2, "You can");
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1820])}>
        <Etiket t={t} bas={K(0, "your cup")} capa={[250, 370]} konum={[640, 170]} metin="YOUR CUP" renk={RENK.altin} />
        {/* görselin sağ kenarındaki keskin sınır kâğıda yumuşatılır */}
        <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 115px, ${kagit(1)} 100%)` }} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "iron is normal") - 0.1} satirlar={b.satirlar} x={1500} y={230} boyut={118} hiza="orta" />
      <Liste t={t} x={1230} y={340} boyut={38} isaret="onay" genislik={660} ogeler={[
        { bas: K(0, "normal"), metin: "Iron is normal" },
        { bas: K(0, "varied"), metin: "Meals are varied" },
      ]} />
      <Not t={t} bas={K(0, "little reason")} bitis={tEnjoy - 0.15} metin={b.not!} x={1500} y={560} boyut={46} agirlik={800}
        renk={RENK.koyuYesil} hiza="orta" genislik={700} />
      <BaslikBlok t={t} bas={tEnjoy} satirlar={["ENJOY IT"]} x={1500} y={600} boyut={130} hiza="orta" renkler={[RENK.altin]} />
      <Ikon t={t} bas={tCheck} ad="soru" x={1270} y={820} zemin={RENK.lacivert} />
      <Not t={t} bas={K(2, "check your iron")} metin="Check your iron with your doctor" x={1345} y={768} boyut={36} agirlik={800} genislik={500} />
      <Not t={t} bas={K(2, "if something")} metin="if something changes" x={1345} y={872} boyut={32} genislik={500} />
    </>
  );
};

export default S47;
