import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Marka, ardından "içtikten sonraki ilk saatler" akışı (solda boş kâğıt)
const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGec = s.cumleler[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])}>
        <Etiket t={t} bas={K(1, "your coffee")} capa={[1080, 820]} konum={[1500, 790]} metin="YOUR COFFEE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={tGec} metin={MARKA.ad.toUpperCase()} x={90} y={340} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "first few hours") - 0.1} metin="THE FIRST" x={90} y={230} boyut={104} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "few hours")} metin="FEW HOURS" x={90} y={360} boyut={104} renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={420} y={520} boyut={36} numarali={false} adimlar={[
        { bas: K(1, "after you drink"), metin: "YOU DRINK", renk: RENK.altin },
        { bas: K(1, "your coffee"), metin: "THEN?", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S04;
