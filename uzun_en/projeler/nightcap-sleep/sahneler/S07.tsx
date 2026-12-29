// Sahne 7: alkolden sonra uyku: daha kısa, daha verimsiz, daha az REM, daha hafif.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSure = K(0, "less in total");
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1820])}>
        <Etiket t={t} bas={K(0, "alcohol")} capa={[1495, 515]} konum={[1700, 320]} metin="ALCOHOL" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, tSure - 0.5, 0.6))} taraf="sol" genislik={830} />
      <Baslik t={t} bas={tSure - 0.3} metin="AFTER ALCOHOL" x={70} y={220} boyut={82} renk={RENK.lacivert} />
      <Liste t={t} x={76} y={330} aralik={120} boyut={40} isaret="nokta" genislik={640} ogeler={[
        { bas: tSure, metin: "Less total sleep", renk: RENK.mercan },
        { bas: K(0, "less efficiently"), metin: "Less efficient sleep", renk: RENK.mercan },
        { bas: K(0, "less REM"), metin: "Less REM sleep", renk: RENK.mercan },
        { bas: K(1, "lighter"), metin: "Felt lighter", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(0, "vivid dreaming")} metin="REM: linked with vivid dreaming" x={76} y={820} boyut={32} renk={RENK.koyuYesil} agirlik={800} genislik={640} />
    </>
  );
};

export default S07;
