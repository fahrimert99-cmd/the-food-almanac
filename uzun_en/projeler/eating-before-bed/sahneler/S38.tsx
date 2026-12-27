// Sahne 38 — daha uzun uyku; günlük anketi neden-sonucu ve bardaktakini söyleyemez.
import React from "react";
import { AdimAkisi, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b1 = c[1].bas - 0.2, b2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "what was")} capa={[700, 520]} konum={[330, 560]} metin="WHAT'S IN IT?" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "30 minutes")} bitis={b1} vurgu="≈ +30 MIN" not="sleep on weekdays" x={1610} y={180}
        genislik={480} boyut={92} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "can't tell")} bitis={b2} ad="soru" x={1620} y={250} boyut={120} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "which came first")} bitis={b2} metin="Which came first?" x={1620} y={340} genislik={500} hiza="orta" boyut={44} agirlik={800} />
      <Not t={t} bas={c[2].bas} metin="PERHAPS..." x={960} y={30} hiza="orta" genislik={300} boyut={30} renk={RENK.altin} agirlik={800} />
      <AdimAkisi t={t} x={960} y={115} boyut={36} numarali={false} adimlar={[
        { bas: K(2, "couldn't sleep"), metin: "COULDN'T SLEEP", renk: RENK.mercan },
        { bas: K(2, "couldn't sleep") + 0.4, metin: "SO THEY SNACKED", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S38;
