// Sahne 45 — potasyum ve bazı ilaçlar.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik;
  const tIlac = K(2, "Some medicines");
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        <Etiket t={t} bas={K(1, "the juice")} bitis={tIlac} capa={[440, 330]} konum={[810, 200]} metin="ONE CUP" renk={RENK.altin} />
        <Etiket t={t} bas={tIlac} capa={[330, 620]} konum={[200, 420]} metin="MEDICINES" renk={RENK.lacivert} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "cup")} />}
      {b && <Baslik t={t} bas={K(0, "potassium")} metin={b.satirlar[0]} x={1480} y={210} boyut={116} hiza="orta" renk={RENK.lacivert} />}
      {b?.vurgu && <VurguRozet t={t} bas={K(1, "533")} bitis={tIlac - 0.1} vurgu={b.vurgu} not={b.not} x={1480} y={330} genislik={520} boyut={150} />}
      <Liste t={t} x={1150} y={320} aralik={104} boyut={40} isaret="nokta" genislik={720} ogeler={[
        { bas: K(2, "ACE inhibitors"), metin: "ACE INHIBITORS", renk: RENK.altin },
        { bas: K(2, "ARBs"), metin: "ARBs", renk: RENK.altin },
        { bas: K(2, "water pills"), metin: "CERTAIN WATER PILLS", renk: RENK.altin },
      ]} />
      <Baslik t={t} bas={K(2, "can raise")} metin="CAN RAISE LEVELS ↑" x={1480} y={700} boyut={72} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "weak kidneys")} metin="ESP. WEAK KIDNEYS" x={1480} y={810} boyut={60} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S45;
