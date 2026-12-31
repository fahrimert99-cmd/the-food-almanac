// Sahne 19 — BPA sert plastik ve kutu astarında; ftalatlar yumuşatıcı; ikisi de yemeğe geçebilir.
import React from "react";
import { AdimAkisi, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [70, 34, 1800])}>
        <Etiket t={t} bas={K(0, "hard plastics")} capa={[360, 420]} konum={[260, 790]} metin="BPA: HARD PLASTIC" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "can linings")} capa={[1480, 560]} konum={[1660, 800]} metin="BPA: CAN LININGS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "Phthalates")} capa={[1010, 590]} konum={[1110, 170]} metin="PHTHALATES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "soft and flexible")} capa={[850, 700]} konum={[370, 915]} metin="SOFT & FLEXIBLE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <AdimAkisi t={t} x={1340} y={900} boyut={30} numarali={false} adimlar={[
        { bas: K(2, "both"), metin: "BOTH MAY MOVE", renk: RENK.lacivert },
        { bas: K(2, "into food"), metin: "INTO FOOD", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S19;
