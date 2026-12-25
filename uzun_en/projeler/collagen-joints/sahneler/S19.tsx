// Sahne 19 — 25 çalışma: daha az ağrı, işlev de iyileşti.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const agri = K(0, "less pain");
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "collagen")} capa={[290, 590]} konum={[230, 400]} metin="COLLAGEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "moving around")} capa={[600, 660]} konum={[900, 790]} metin="MOVING AROUND" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "25")} bitis={agri - 0.2} vurgu="25 TRIALS" not="2,856 people" x={1440} y={360} genislik={620} boyut={130} />
      <BaslikBlok t={t} bas={agri} satirlar={[s.meta.baslik!.satirlar[0]]} x={1440} y={330} boyut={150} hiza="orta" />
      <Not t={t} bas={K(0, "comparison")} metin="vs. comparison groups" x={1440} y={430} hiza="orta" genislik={700} boyut={38} />
      <BaslikBlok t={t} bas={K(1, "Everyday function")} satirlar={[s.meta.baslik!.satirlar[1]]} x={1480} y={630} boyut={104} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Ikon t={t} bas={K(1, "improved")} ad="onay" x={1440} y={790} boyut={120} />
    </>
  );
};

export default S19;
