// Sahne 39 — dakikada bir çevirme: daha az HCA, E. coli merkez ısınınca ölür.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEc = K(1, "harmful") - 0.2;
  return (
    <>
      {/* pencere y>=190: kaşık saplarındaki sahte harfler kadraj dışında */}
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 190, 1560], [20, 200, 1480])}>
        <Etiket t={t} bas={K(0, "beef patties")} metin="BEEF PATTIES" capa={[480, 700]} konum={[230, 450]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "the pan")} metin="COOLER PAN" capa={[800, 640]} konum={[830, 370]} renk={RENK.koyuYesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} taraf="sag" genislik={700} />
      <BaslikBlok t={t} bas={K(0, "every minute")} satirlar={s.meta.baslik!.satirlar} x={1850} y={220} boyut={104} hiza="sag" />
      <Liste t={t} x={1300} y={460} aralik={110} boyut={36} isaret="onay" genislik={580} ogeler={[
        { bas: K(0, "far fewer"), metin: "FAR FEWER HCAs", bitis: tEc },
        { bas: K(0, "keeping"), metin: "COOLER PAN HELPED", bitis: tEc },
      ]} />
      <Liste t={t} x={1300} y={460} aralik={110} boyut={36} isaret="onay" genislik={580} ogeler={[
        { bas: K(1, "harmful"), metin: "E. COLI BACTERIA" },
        { bas: K(2, "fully killed"), metin: "FULLY KILLED" },
        { bas: K(2, "center got"), metin: "HOT CENTER" },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S39;
