// Sahne 49: güvenlik notu (ilaçların yerine geçmez)
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNot = K(0, "safety"), tYerine = K(1, "not a replacement"), tIlac = K(1, "cholesterol");
  const tAl = K(2, "Keep taking"), tSor = K(2, "ask your doctor"), tDurum = K(2, "especially");
  return (
    <>
      <Kamera gorsel={s.meta.gorsel!} pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1840])}>
        <Etiket t={t} bas={tAl} capa={[815, 350]} konum={[780, 170]} metin="PRESCRIBED" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={tNot} ad="uyari" x={1460} y={150} boyut={110} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={tNot} satirlar={s.meta.baslik!.satirlar} x={1460} y={290} boyut={110} hiza="orta" />
      <BaslikBlok t={t} bas={tYerine} bitis={tAl - 0.4} satirlar={["NOT A REPLACEMENT", "FOR MEDICINE"]} x={1460} y={600} boyut={76} hiza="orta" renkler={[RENK.mercan, RENK.mercan]} />
      <Not t={t} bas={tIlac} bitis={tAl - 0.4} metin="cholesterol or blood pressure" x={1460} y={750} hiza="orta" boyut={38} genislik={720} />
      <Liste t={t} x={1100} y={540} aralik={112} boyut={34} isaret="onay" genislik={780} ogeler={[
        { bas: tAl, metin: "Keep taking prescriptions" },
        { bas: tSor, metin: "Ask a doctor or dietitian first" },
        { bas: tDurum, metin: "Especially with other conditions", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S49;
