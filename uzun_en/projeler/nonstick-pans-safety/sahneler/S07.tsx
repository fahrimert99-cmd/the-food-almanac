// Sahne 7 — PFAS: "sonsuz kimyasallar".
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Ortu, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tAd = K(0, "PFAS");
  const cikis = c[1].bas - 0.25;
  const pPanel = eout(ilerle(t, tAd - 0.3, 0.6)) * sol(t, cikis);
  const pSon = eout(ilerle(t, cikis + 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [90, 60, 1740], [40, 30, 1840])}>
        <Etiket t={t} bas={K(0, "environment")} bitis={cikis} capa={[900, 620]} konum={[520, 560]} metin="THE ENVIRONMENT" renk={RENK.yesil} />
      </Kamera>
      <Panel a={pPanel} taraf="sag" genislik={860} />
      <Baslik t={t} bas={tAd} bitis={cikis} metin="PFAS" x={1520} y={200} boyut={150} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "forever")} bitis={cikis} vurgu="FOREVER" not="chemicals, a common nickname" x={1520} y={300} boyut={92} genislik={500} />
      <Liste t={t} x={1210} y={560} boyut={34} aralik={110} isaret="nokta" genislik={660}
        ogeler={[
          { bas: K(0, "break down"), metin: "MANY BREAK DOWN VERY SLOWLY", bitis: cikis },
          { bas: K(0, "build up"), metin: "SOME BUILD UP IN THE BODY", bitis: cikis, renk: RENK.mercan },
        ]} />
      <Ortu a={0.6 * pSon} />
      <div style={{ opacity: pSon }}>
        <Baslik t={t} bas={K(1, "name matters")} metin="THE NAME MATTERS," x={960} y={170} boyut={92} renk={RENK.lacivert} hiza="orta" />
        <Baslik t={t} bas={K(1, "details")} metin="THE DETAILS MATTER MORE" x={960} y={290} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      </div>
    </>
  );
};

export default S07;
