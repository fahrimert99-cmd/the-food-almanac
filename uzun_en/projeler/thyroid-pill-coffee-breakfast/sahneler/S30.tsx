// Sahne 30 — 9/14 daha fazla belirti; olası neden: demir hormona bağlanıyor.
import React from "react";
import { Kamera, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBag = K(1, "iron binds");
  return (
    <>
      {/* molekül sola kaydırılır, sağda açılan boşluk panelle örtülür */}
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [260, 0, 1920], [300, 30, 1820])} sinirla={false}>
        {t >= tBag && <Parcaciklar t={t} bas={tBag} kaynak={[120, 700]} hedef={[640, 520]} adet={40} aralik={0.11} renk={RENK.mercan} boyut={9} kavis={-160} tohum="demir" />}
      </Kamera>
      <Panel a={1} genislik={620} opak={1} />
      <VurguRozet t={t} bas={K(0, "Nine")} vurgu="9 OF 14" not="felt more low-thyroid symptoms" x={1600} y={150} genislik={500} renk={RENK.mercan} />
      <Not t={t} bas={K(1, "likely reason")} metin="THE LIKELY REASON" x={1360} y={470} boyut={34} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1360} y={550} aralik={100} boyut={34} genislik={520} ogeler={[
        { bas: tBag, metin: "Iron binds the hormone", renk: RENK.mercan },
        { bas: K(1, "forms a compound"), metin: "Forms a compound", renk: RENK.altin },
        { bas: K(1, "hard to absorb"), metin: "Hard to absorb", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S30;
