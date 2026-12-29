// Sahne 29 — NIDDK: çoğu kişi için genel yasak yok.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(0, "nuts")} capa={[500, 560]} konum={[200, 310]} metin="NUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "popcorn")} capa={[1070, 540]} konum={[1100, 260]} metin="POPCORN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "seeds")} capa={[790, 540]} konum={[780, 160]} metin="SEEDS" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(0, "National")} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "says")} satirlar={["NO BLANKET", "BAN"]} x={1580} y={230} boyut={104} hiza="orta" />
      <Not t={t} bas={K(0, "most people")} metin="Most people with diverticulosis don't need to avoid:" x={1580} y={440} boyut={32} hiza="orta" genislik={520} />
      <Liste t={t} x={1450} y={580} boyut={42} aralik={96} genislik={400} isaret="onay"
        ogeler={[
          { bas: K(0, "nuts"), metin: "NUTS" },
          { bas: K(0, "popcorn"), metin: "POPCORN" },
          { bas: K(0, "seeds"), metin: "SEEDS" },
        ]} />
    </>
  );
};

export default S29;
