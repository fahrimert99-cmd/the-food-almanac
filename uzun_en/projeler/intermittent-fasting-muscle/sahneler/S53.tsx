// Sahne 53 — yemekle alınan ilaçlar: eczacına sor, kendi kendine doz atlama.
import React from "react";
import { Etiket, Kamera, Liste, Panel, Baslik, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [180, 60, 1820], [200, 90, 1700])}>
        <Etiket t={t} renk={RENK.lacivert} bas={K(0, "medicines")} metin="MEDICINES" capa={[1150, 650]} konum={[1530, 800]} bitis={c[1].bas} />
        <Etiket t={t} renk={RENK.lacivert} bas={K(0, "food")} metin="WITH FOOD" capa={[740, 610]} konum={[480, 300]} />
      </Kamera>
      <Panel a={eout(ilerle(t, c[1].bas - 0.2, 0.5))} genislik={720} />
      <Baslik t={t} bas={K(1, "Ask")} metin="ASK YOUR PHARMACIST" x={1530} y={300} boyut={60} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1260} y={420} aralik={110} boyut={34} isaret="onay" genislik={600} ogeler={[
        { bas: K(1, "fit around meals"), metin: "How they fit meals" },
      ]} />
      <Liste t={t} x={1260} y={530} aralik={110} boyut={34} isaret="carpi" genislik={600} ogeler={[
        { bas: K(1, "change"), metin: "Don't change a dose", renk: RENK.mercan },
        { bas: K(1, "skip"), metin: "Don't skip a dose", renk: RENK.mercan },
      ]} />
      <Baslik t={t} bas={K(1, "on your own")} metin="ON YOUR OWN" x={1530} y={800} boyut={54} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S53;
