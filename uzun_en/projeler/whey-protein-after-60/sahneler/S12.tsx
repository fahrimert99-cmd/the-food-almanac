// Sahne 12 — 2025 derlemesi: 25 çalışma; alt vücutta küçük kazanç, üst vücutta belirsiz.
import React from "react";
import { Baslik, INTER, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik!;
  const cik = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1850])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "25 randomized")} bitis={cik} vurgu="25" not="randomized trials" x={1540} y={170} genislik={460} boyut={140} />
      <VurguRozet t={t} bas={K(0, "1,454")} bitis={cik} vurgu="1,454" not="older adults" x={1540} y={450} genislik={460} boyut={120} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "same way")} bitis={cik} metin="SAME DIRECTION" x={1540} y={760} boyut={56} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "Lower body")} metin={b.satirlar[0]} x={1540} y={230} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "small amount")} metin={b.not!.toUpperCase()} x={1540} y={300} boyut={34} hiza="orta" renk={RENK.altin} agirlik={800} genislik={600} />
      <Liste t={t} x={1250} y={430} aralik={170} boyut={40} isaret="onay" genislik={640} ogeler={[
        { bas: K(1, "Lower body"), metin: "LOWER BODY STRENGTH" },
      ]} />
      <Not t={t} bas={K(1, "small amount")} metin="small improvement" x={1326} y={494} boyut={30} renk={RENK.koyuYesil} />
      <Liste t={t} x={1250} y={620} boyut={40} isaret="nokta" genislik={640} ogeler={[
        { bas: K(2, "Upper body"), metin: "UPPER BODY STRENGTH", renk: RENK.gri },
      ]} />
      <div style={{ fontFamily: INTER }}>
        <Not t={t} bas={K(2, "not clearly")} metin="no clear change" x={1326} y={684} boyut={30} renk={RENK.gri} />
      </div>
    </>
  );
};

export default S12;
