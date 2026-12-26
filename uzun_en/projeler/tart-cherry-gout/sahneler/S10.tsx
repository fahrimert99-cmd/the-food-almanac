// Sahne 10: terazi solda, iki ayrı soru sağda.
import React from "react";
import { AdimAkisi, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, Baslik, pop } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik?.satirlar ?? ["LOWER IT?", "OR CALM IT?"];
  const tAz = K(1, "lower uric acid"), tSakin = K(1, "calm the flare"), tFark = K(2, "different questions");
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1830])}>
        {([[345, tAz, "URIC ACID", RENK.altin], [925, tSakin, "THE FLARE", RENK.mercan]] as const).map(([x, bas, metin, renk]) => {
          const [sc, al] = pop(t, bas, 0.5);
          return (
            <div key={metin} style={{ position: "absolute", left: x, top: 805, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
              <Hap metin={metin} renk={renk} boyut={32} />
            </div>
          );
        })}
      </Kamera>
      <Baslik t={t} bas={tAz} metin={b[0]} x={1520} y={310} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tSakin} metin={b[1]} x={1520} y={440} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={tFark} metin="Different questions, different answers" x={1520} y={550} hiza="orta" boyut={32} genislik={640} />
      <AdimAkisi t={t} x={1520} y={730} boyut={28} adimlar={[
        { bas: K(3, "one at"), metin: "URIC ACID", renk: RENK.altin },
        { bas: K(3, "a time"), metin: "FLARES", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S10;
