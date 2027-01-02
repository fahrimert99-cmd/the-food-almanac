// Sahne 48 — öğünlerde kullan: ekleme değil, yerine koyma.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = K(3, "same idea") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [55, 30, 1810])}>
        <Etiket t={t} bas={K(2, "oatmeal")} bitis={cik} capa={[720, 680]} konum={[250, 640]} metin="OATMEAL" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "yogurt")} bitis={cik} capa={[1150, 290]} konum={[1650, 250]} metin="PLAIN YOGURT" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "salad")} bitis={cik} capa={[1330, 660]} konum={[1710, 740]} metin="SALAD" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "meals")} satirlar={["USE IN", "MEALS"]} x={70} y={190} boyut={90} />
      <Liste t={t} x={60} y={820} aralik={70} boyut={32} isaret="carpi" genislik={420} ogeler={[
        { bas: K(2, "sugary granola"), metin: "Sugary granola", renk: RENK.mercan, bitis: cik },
        { bas: K(2, "croutons"), metin: "Croutons", renk: RENK.mercan, bitis: cik },
      ]} />
      {t >= K(3, "let almonds") - 0.1 && (
        <AdimAkisi t={t} x={960} y={90 + 20} boyut={36} numarali={false} adimlar={[
          { bas: K(3, "replace"), metin: "REPLACE SOMETHING", renk: RENK.yesil },
        ]} />
      )}
      {t >= K(3, "rather than") && (
        <AdimAkisi t={t} x={1620} y={900} boyut={30} numarali={false} adimlar={[
          { bas: K(3, "rather than"), metin: "DON'T JUST ADD", renk: RENK.mercan },
        ]} />
      )}
    </>
  );
};

export default S48;
