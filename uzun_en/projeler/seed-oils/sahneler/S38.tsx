// Sahne 38 — heksan: görsel sağa kaydırılır, bilgiler solda.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, einout, ilerle, kagit, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const p = einout(ilerle(t, 0, s.sure + 0.7));
  const gec = K(1, "Europe limits") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={[-890 + 30 * p, 10 * p, 1920 - 20 * p]} sinirla={false}>
        {/* görselin sol kenarını zemine yumuşat */}
        <div style={{ position: "absolute", left: -2, top: 0, width: 72, height: 1080,
          background: `linear-gradient(to right, ${kagit(1)}, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(0, "out of seeds")} capa={[500, 875]} konum={[-120, 850]} bitis={K(2, "Data are limited") - 0.3} metin="SEEDS" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "hexane") - 0.2} satirlar={s.meta.baslik!.satirlar} x={90} y={210} boyut={104} />
      <AdimAkisi t={t} x={470} y={500} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "solvent"), metin: "A SOLVENT", renk: RENK.mercan },
        { bas: K(0, "pull oil"), metin: "PULLS OIL FROM SEEDS", renk: RENK.altin },
      ].map((a) => ({ ...a, bas: t < gec + 0.3 ? a.bas : 1e9 }))} />
      <VurguRozet t={t} bas={K(1, "1 milligram")} vurgu="1 mg" not="per kg of oil · Europe’s limit for leftover traces"
        x={450} y={430} genislik={660} boyut={140} />
      <Liste t={t} x={100} y={730} aralik={96} boyut={34} isaret="nokta" genislik={720} ogeler={[
        { bas: K(2, "Data are limited"), metin: "Data are limited", renk: RENK.altin },
        { bas: K(2, "food safety agency"), metin: "EU food safety agency: another look", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S38;
