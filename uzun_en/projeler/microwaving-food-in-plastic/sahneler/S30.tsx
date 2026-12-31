// Sahne 30 — sınırlar: başka farklar, laboratuvar bulaşması, plastiğin kaynağı bilinmiyor.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFark = K(0, "differed"), tBul = K(1, "contamination"), tIz = K(1, "never traced"), tNer = K(1, "came from");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1830])}>
        <Etiket t={t} bas={tBul} capa={[480, 420]} konum={[780, 170]} metin="IN THE LAB?" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.3, 0.6))} genislik={860} opak={0.85} />
      <BaslikBlok t={t} bas={tIz - 0.1} satirlar={s.meta.baslik!.satirlar} x={1520} y={190} boyut={120} hiza="orta" />
      <Liste t={t} x={1240} y={500} aralik={110} boyut={36} genislik={640} isaret="nokta" ogeler={[
        { bas: tFark, metin: "OTHER DIFFERENCES", renk: RENK.altin },
        { bas: tBul, metin: "LAB CONTAMINATION", renk: RENK.altin },
        { bas: tNer, metin: "PLASTIC NOT TRACED", renk: RENK.mercan },
      ]} />
      <Ikon t={t} bas={tNer + 0.3} ad="soru" x={1520} y={870} zemin={RENK.mercan} />
    </>
  );
};

export default S30;
