// Sahne 22 — küçük deneme: ne ölçüldü, ne ölçülmedi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tMuscle = K(2, "not muscle");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 24, 1830])}>
        <Etiket t={t} bas={K(0, "cottage cheese")} capa={[880, 380]} renk={RENK.yesil} konum={[1100, 300]} metin="COTTAGE CHEESE" />
        <Etiket t={t} bas={K(0, "bedtime")} capa={[430, 270]} renk={RENK.yesil} konum={[760, 130]} metin="BEDTIME" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "one small trial")} y={900 - 40} />}
      <VurguRozet t={t} bas={K(1, "ten women")} bitis={tMuscle - 0.2} vurgu="10" not="women in their early twenties" x={1600} y={140}
        boyut={150} genislik={520} />
      <BaslikBlok t={t} bas={tMuscle} satirlar={b.satirlar} x={1520} y={200} boyut={100} hiza="orta" />
      <Liste t={t} x={1260} y={500} aralik={100} isaret="onay" genislik={620}
        ogeler={[{ bas: K(2, "calories burned"), metin: "CALORIES BURNED" }, { bas: K(2, "appetite"), metin: "APPETITE" }]} />
      <Liste t={t} x={1260} y={700} isaret="carpi" genislik={620}
        ogeler={[{ bas: tMuscle + 0.15, metin: "MUSCLE", renk: RENK.mercan }]} />
      <Not t={t} bas={K(2, "no difference")} metin="No difference from placebo" x={1520} y={830} boyut={40} hiza="orta" genislik={720} agirlik={800} />
    </>
  );
};

export default S22;
