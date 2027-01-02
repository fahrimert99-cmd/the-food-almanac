// Sahne 35 — dürüst pürüz: şekere bağlı bir bileşik arttı; tatlı sostan ve uzun pişirmeden kaçın.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Panel, RENK, SP, VurguRozet, Not, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSonuc = K(2, "So go easy");
  const pSol = eout(ilerle(t, K(1, "One compound") - 0.2, 0.6));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(1, "the sugar")} metin="SUGAR" capa={[1070, 610]} konum={[1500, 440]} renk={RENK.koyuYesil} />
      </Kamera>
      <Panel a={pSol} taraf="sol" genislik={700} />
      <BaslikBlok t={t} bas={K(0, "honest wrinkle")} bitis={K(1, "One compound") - 0.1} satirlar={["AN HONEST", "WRINKLE"]} x={70} y={330} boyut={96} />
      <VurguRozet t={t} bas={K(1, "tenfold")} bitis={tSonuc - 0.5} vurgu="10×+" not="one compound, longer times" x={280} y={230} renk={RENK.mercan} genislik={440} />
      <Not t={t} bas={K(1, "bacterial DNA")} bitis={tSonuc - 0.5} metin="Bacterial DNA mutation test at 40 minutes:" x={70} y={530} genislik={470} boyut={34} />
      <Not t={t} bas={K(1, "scored")} bitis={tSonuc - 0.5} metin="marinated chicken scored higher" x={70} y={640} genislik={470} boyut={40} agirlik={800} renk={RENK.mercan} />
      <BaslikBlok t={t} bas={tSonuc} satirlar={["GO EASY ON"]} x={70} y={330} boyut={86} />
      <Liste t={t} x={70} y={440} aralik={110} boyut={42} isaret="carpi" genislik={600} ogeler={[
        { bas: K(2, "sweet glazes"), metin: "SWEET GLAZES", renk: RENK.mercan },
        { bas: K(2, "long grilling"), metin: "LONG GRILLING", renk: RENK.mercan },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S35;
