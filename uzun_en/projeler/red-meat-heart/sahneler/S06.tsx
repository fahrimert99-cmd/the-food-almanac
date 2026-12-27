// Sahne 6 — işlenmiş et: yöntemler, sonra örnekler.
import React from "react";
import { Baslik, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tOrnek = c[1].bas;
  const yontem = [["salting", "SALTING"], ["curing", "CURING"], ["smoking", "SMOKING"]];
  const ornek = [["bacon", "BACON"], ["ham", "HAM"], ["hot dogs", "HOT DOGS"], ["sausage", "SAUSAGE"], ["salami", "SALAMI"], ["deli slices", "DELI SLICES"]];
  const hap = (metin: string, bas: number, x: number, y: number, renk: string, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    const a = al * sol(t, bitis);
    if (a <= 0) return null;
    return (
      <div key={metin} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
        <Hap metin={metin} renk={renk} boyut={38} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1850])} />
      <Baslik t={t} bas={K(0, "Processed")} metin={s.meta.baslik?.satirlar[0] ?? "PROCESSED"} x={1500} y={240} boyut={130}
        renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "preserved")} bitis={tOrnek - 0.2} metin="preserved, usually by" genislik={700} x={1500} y={340} hiza="orta" boyut={42} />
      {yontem.map(([ifade, metin], i) => hap(metin, K(0, ifade), 1500, 470 + i * 120, RENK.altin, tOrnek - 0.2))}
      <Not t={t} bas={tOrnek} metin="Think:" x={1500} y={340} hiza="orta" boyut={42} />
      {ornek.map(([ifade, metin], i) => hap(metin, K(1, ifade), 1330 + (i % 2) * 340, 470 + Math.floor(i / 2) * 120, RENK.mercan))}
    </>
  );
};

export default S06;
