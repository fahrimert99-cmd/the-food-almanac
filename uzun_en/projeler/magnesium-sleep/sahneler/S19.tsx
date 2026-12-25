// Sahne 19 — her şey iyileşmedi + sınırlılıklar; sağdaki boş kâğıtta sırayla değişen listeler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tUyari = c[2].bas, tSon = c[3].bas;
  const [, al] = pop(t, K(3, "promising"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])}>
        <Etiket t={t} bas={K(1, "Waking")} capa={[855, 480]} konum={[930, 300]} renk={RENK.altin} metin="EARLY WAKING" bitis={tUyari} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Not")} satirlar={s.meta.baslik!.satirlar} x={1180} y={200} boyut={112} bitis={tUyari - 0.3} />
      <Liste t={t} x={1180} y={480} aralik={150} boyut={36} genislik={700} isaret="carpi" ogeler={[
        { bas: K(1, "did not"), metin: "EARLY WAKING: NO CLEAR CHANGE", renk: RENK.mercan, bitis: tUyari - 0.3 },
        { bas: K(1, "total sleep"), metin: "ONE TOTAL SLEEP MEASURE: NO SIGNIFICANT DIFFERENCE", renk: RENK.mercan, bitis: tUyari - 0.3 },
      ]} />
      <BaslikBlok t={t} bas={tUyari + 0.1} satirlar={["KEEP IN MIND"]} x={1180} y={220} boyut={100} bitis={tSon - 0.3} />
      <Liste t={t} x={1180} y={360} aralik={150} boyut={36} genislik={700} isaret="nokta" ogeler={[
        { bas: K(2, "43"), metin: "43 OF 46 FINISHED", renk: RENK.altin, bitis: tSon - 0.3 },
        { bas: K(2, "one city"), metin: "ALL FROM ONE CITY", renk: RENK.altin, bitis: tSon - 0.3 },
        { bas: K(2, "published paper"), metin: "PAPER HAS INTERNAL INCONSISTENCIES", renk: RENK.altin, bitis: tSon - 0.3 },
      ]} />
      <BaslikBlok t={t} bas={K(3, "promising")} satirlar={["A PROMISING", "LEAD"]} x={1180} y={360} boyut={120} />
      <Not t={t} bas={K(3, "not a settled")} metin="Not a settled answer" x={1182} y={620} boyut={48} renk={RENK.mercan} agirlik={800} />
      <div style={{ position: "absolute", left: 1180, top: 600, height: 6, width: 220 * al, background: RENK.altin }} />
    </>
  );
};

export default S19;
