// Sahne 28 — sonuç: sirke yardımcı olabilir ama şart değil.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYardim = K(0, "may help"), tYesil = K(0, "some greens"), tGuclu = K(0, "strong enough");
  const tSart = K(1, "not a proven must"), tDegil = K(1, "does not replace"), tDur = K(1, "rinse"), tOv = K(1, "rub");
  const [a, b] = s.meta.baslik?.satirlar ?? ["MAY HELP", "NOT A MUST"];
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [20, 14, 1860], [50, 40, 1770])}>
        <Etiket t={t} bas={tYesil} capa={[860, 560]} konum={[900, 190]} metin="SOME GREENS" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={tYardim} metin={a} x={1440} y={230} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={tGuclu} metin="if it is strong enough" x={1440} y={315} hiza="orta" genislik={640} boyut={38} />
      <Baslik t={t} bas={tSart} metin={b} x={1440} y={490} boyut={120} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={tDegil} metin="It does not replace:" x={1440} y={640} hiza="orta" genislik={640} boyut={36} agirlik={800} />
      <AdimAkisi t={t} x={1440} y={760} boyut={38} numarali={false}
        adimlar={[{ bas: tDur, metin: "RINSE", renk: RENK.yesil }, { bas: tOv, metin: "RUB", renk: RENK.yesil }]} />
    </>
  );
};

export default S28;
