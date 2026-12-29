// Sahne 32 — gözlemsel çalışma uyarısı, sonra doktora söyle.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tObs = K(0, "observational"), tProve = K(0, "cannot prove"), gec = c[1].bas - 0.1;
  const tLoud = K(1, "snore loudly"), tStop = K(1, "stop breathing"), tTell = K(1, "tell your doctor");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={tStop} capa={[730, 260]} konum={[760, 150]} renk={RENK.altin} metin="BREATHING AT NIGHT" />
      </Kamera>
      <Baslik t={t} bas={tObs} bitis={gec} metin="OBSERVATIONAL" renk={RENK.lacivert} x={1840} y={300} boyut={90} hiza="sag" />
      <Baslik t={t} bas={tObs + 0.2} bitis={gec} metin="STUDIES" renk={RENK.koyuYesil} x={1840} y={402} boyut={90} hiza="sag" />
      <Not t={t} bas={tProve} bitis={gec} metin="cannot prove that drinking causes it" x={1840} y={490} boyut={38} hiza="sag" genislik={520} renk={RENK.mercan} agirlik={800} />
      <Liste t={t} x={1280} y={250} genislik={600} boyut={40} aralik={100} isaret="nokta"
        ogeler={[{ bas: tLoud, metin: "Loud snoring" }, { bas: tStop, metin: "Breathing stops at night" }]} />
      <BaslikBlok t={t} bas={tTell} satirlar={s.meta.baslik!.satirlar} x={1840} y={600} boyut={130} hiza="sag" />
    </>
  );
};

export default S32;
