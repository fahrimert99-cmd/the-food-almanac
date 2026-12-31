// Sahne 22 — bazı BPA'sız ürünler de; ancak hücre testi, insan çalışması değil, yazarların ticari ilgisi var.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 30, 1820])}>
        {/* sağ yarıdaki ton farkı: sol kâğıt rengiyle kapat */}
        <div style={{ position: "absolute", left: 1050, top: 0, width: 870, height: 1080,
          background: "linear-gradient(to right, rgba(247,246,234,0) 0px, rgb(247,246,234) 45px)" }} />
        <Etiket t={t} bas={K(0, "BPA free")} capa={[300, 420]} konum={[610, 230]} metin="BPA FREE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cell test")} capa={[480, 880]} konum={[910, 900]} metin="CELL TEST" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "did this")} satirlar={s.meta.baslik?.satirlar ?? []} x={1840} y={220} boyut={108} hiza="sag" />
      <Liste t={t} x={1140} y={500} aralik={104} boyut={34} isaret="nokta" genislik={720} ogeler={[
        { bas: K(1, "cell test"), metin: "A CELL TEST", renk: RENK.altin },
        { bas: K(1, "not a study"), metin: "NOT A STUDY OF PEOPLE", renk: RENK.mercan },
        { bas: K(1, "business interests"), metin: "AUTHORS: BUSINESS INTERESTS", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S22;
