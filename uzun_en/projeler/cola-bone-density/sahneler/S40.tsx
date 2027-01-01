// Sahne 40 — gözlemsel çalışma: kimseye içecek atanmadı, araştırmacılar yalnızca izledi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1720])}>
        <Etiket t={t} bas={K(0, "drink cola")} capa={[690, 370]} konum={[950, 300]} metin="OWN CHOICE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "nobody")} satirlar={s.meta.baslik!.satirlar} x={1560} y={250} boyut={100} hiza="orta" />
      <Liste t={t} x={1240} y={500} aralik={130} boyut={36} genislik={640} isaret="onay" ogeler={[
        { bas: K(1, "people chose"), metin: "What people chose" },
        { bas: K(1, "happened"), metin: "What happened to bones" },
      ]} />
    </>
  );
};

export default S40;
