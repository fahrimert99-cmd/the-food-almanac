// Sahne 28 — plasebo etkisi: iki benzer kavanoz; etkisiz toz bile ağrıyı hafifletebilir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tEv = K(2, "At home");
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(1, "dummy powder")} capa={[770, 620]} konum={[1070, 740]} metin="DUMMY POWDER" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "powerful reminder")} satirlar={b.satirlar} x={1470} y={210} boyut={116} hiza="orta" />
      <Liste t={t} x={1140} y={455} boyut={38} aralik={96} isaret="nokta" genislik={720} ogeler={[
        { bas: K(1, "Pain often eases"), metin: "Pain often eases" },
        { bas: K(1, "join a study"), metin: "You join a study" },
        { bas: K(1, "take something every day"), metin: "You take something daily" },
      ]} />
      <Not t={t} bas={tEv} metin="At home, too:" x={1470} y={820} hiza="orta" genislik={700} boyut={32} />
      <BaslikBlok t={t} bas={K(2, "new supplement")} satirlar={["ANY NEW SUPPLEMENT"]} x={1470} y={902} boyut={64} hiza="orta" renkler={[RENK.altin]} />
    </>
  );
};

export default S28;
