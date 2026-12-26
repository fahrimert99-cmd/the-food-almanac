// Sahne 47 — reflü uyarısı: solda görsel, sağda başlık + yapılacaklar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(1, "Tomatoes")} capa={[840, 740]} konum={[900, 560]} metin="TOMATOES" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "few people")} metin="A few people should be careful" x={1220} y={170} boyut={34} renk={RENK.gri} />
      <BaslikBlok t={t} bas={K(1, "Tomatoes")} satirlar={s.meta.baslik?.satirlar ?? []} x={1214} y={300} boyut={112} renkler={[RENK.mercan]} />
      <Not t={t} bas={K(1, "heartburn")} metin="Tomatoes commonly trigger heartburn" x={1220} y={390} boyut={34} genislik={660} />
      <Liste t={t} x={1220} y={540} aralik={112} boyut={36} genislik={660} isaret="onay" ogeler={[
        { bas: K(2, "go by"), metin: "Go by how you feel" },
        { bas: K(2, "ask your doctor"), metin: "Ask your doctor" },
        { bas: K(2, "which foods"), metin: "Which foods to limit" },
      ]} />
    </>
  );
};

export default S47;
