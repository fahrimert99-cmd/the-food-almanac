// Sahne 58: uyarılar — alerji ve böbrek hastalığında potasyum
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(2, "ask your doctor")} capa={[730, 510]} konum={[620, 860]} metin="ASK YOUR DOCTOR" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <Ikon t={t} bas={K(0, "cautions")} ad="uyari" x={1390} y={220} boyut={116} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "cautions")} metin="CHECK FIRST" x={1390} y={350} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Liste t={t} x={1100} y={470} aralik={108} boyut={38} isaret="nokta" genislik={620} ogeler={[
        { bas: K(1, "tree nut"), metin: "TREE NUT", renk: RENK.mercan },
        { bas: K(1, "major allergen"), metin: "MAJOR ALLERGEN", renk: RENK.mercan },
        { bas: K(2, "kidney"), metin: "KIDNEY DISEASE?", renk: RENK.altin },
        { bas: K(2, "potassium"), metin: "ASK ABOUT POTASSIUM", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S58;
