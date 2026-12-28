// Sahne 24 — araştırmanın sınırları: kasa solda, madde listesi sağda.
import React from "react";
import { Baslik, Kamera, KaynakEtiketi, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = RENK.altin;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [150, 50, 1750], [190, 80, 1670])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={920} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={0.25} metin="THE CAVEATS" x={1190} y={200} boyut={92} renk={RENK.koyuYesil} />
      <Liste t={t} x={1190} y={300} aralik={100} boyut={34} genislik={690} isaret="nokta" ogeler={[
        { bas: K(0, "knew what"), metin: "Knew what they ate", renk: g },
        { bas: K(0, "average ages"), metin: "Average ages about 31–45", renk: g },
        { bas: K(0, "most were women"), metin: "Mostly women", renk: g },
        { bas: K(1, "Zespri"), metin: "Main sponsor: Zespri", renk: RENK.mercan },
        { bas: K(2, "only four weeks"), metin: "Only 4 weeks per treatment", renk: g },
        { bas: K(2, "long term"), metin: "Long term unknown", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S24;
