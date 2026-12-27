import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 19 — doz ve karışık hafıza sonuçları.
const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const t1 = K(1, "Immediate");
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [30, 40, 1860], [20, 70, 1760])}>
        <Etiket t={t} bas={K(0, "cup and a quarter")} capa={[500, 300]} konum={[860, 190]} metin="≈ 1¼ CUPS FRESH" renk={RENK.altin} boyut={34} />
      </Kamera>
      <Panel a={eout(ilerle(t, t1 - 0.4, 0.6))} genislik={860} />
      <BaslikBlok t={t} bas={t1 - 0.2} satirlar={b.satirlar} x={1860} y={220} boyut={104} hiza="sag" />
      {b.not && <Not t={t} bas={t1 + 0.3} metin={b.not} x={1860} y={296} hiza="sag" boyut={30} />}
      <Liste t={t} x={1250} y={420} aralik={120} boyut={36} genislik={660} isaret="onay" ogeler={[
        { bas: t1, metin: "Immediate word recall" },
        { bas: K(1, "task switching"), metin: "Task switching" },
      ]} />
      <Liste t={t} x={1250} y={660} boyut={36} genislik={660} isaret="carpi" ogeler={[
        { bas: K(1, "delayed recall"), metin: "Delayed recall favored placebo", renk: RENK.mercan },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S19;
