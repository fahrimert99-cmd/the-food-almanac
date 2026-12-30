// Sahne 50 — yaşla savunma yavaşlar; sonra görselde bakteri ve küf iplikleri birlikte etiketlenir.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = s.cumleler[1].bas - 0.2;
  const tAge = K(0, "age");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <Etiket t={t} bas={K(1, "bacteria")} capa={[1330, 650]} konum={[1500, 900]} metin="BACTERIA" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(1, "along with the mold")} capa={[380, 580]} konum={[330, 880]} metin="MOLD THREADS" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(1, "moist moldy foods")} capa={[1500, 260]} konum={[1180, 170]} metin="MOIST MOLDY FOOD" renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, tAge - 0.2, 0.5)) * sol(t, son)} taraf="sol" genislik={1040} />
      <Baslik t={t} bas={tAge} bitis={son} metin="AS WE AGE" x={70} y={330} boyut={110} renk={RENK.lacivert} />
      <Liste t={t} x={76} y={440} isaret="nokta" aralik={84} boyut={42} ogeler={[
        { bas: K(0, "immune system"), bitis: son, metin: "Immune system", renk: RENK.altin },
        { bas: K(0, "organs"), bitis: son, metin: "Organs", renk: RENK.altin },
      ]} />
      <Not t={t} bas={K(0, "spot and clear")} bitis={son} metin="don't spot and clear harmful germs as well as they once did" x={76} y={640}
        boyut={38} genislik={600} agirlik={800} renk={RENK.mercan} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? "CDC"} />
    </>
  );
};

export default S50;
