// Sahne 19 — plastik ve yapışmaz araçlar parçacık ekledi; yıllık tahmin.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Parcaciklar, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tArac = K(0, "Plastic"), tEk = K(0, "add particles"), tPtfe = K(0, "PTFE");
  const tSayi = K(1, "2,400"), tYil = K(1, "a year"), tOgun = K(1, "one prepared");
  const [so, ao] = pop(t, tOgun, 0.55);
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={tArac} capa={[860, 250]} konum={[1500, 150]} metin="PLASTIC + NONSTICK ITEMS" renk={RENK.lacivert} boyut={30} />
        <Parcaciklar t={t} bas={tEk} kaynak={[640, 380]} hedef={[640, 760]} adet={50} aralik={0.14} yayilma={300} kavis={40}
          renk={RENK.mercan} boyut={5} tohum="s19" hedefYayilma={320} />
        <Etiket t={t} bas={tPtfe} capa={[760, 370]} konum={[1040, 530]} metin="PTFE TOO" renk={RENK.mercan} boyut={30} />
      </Kamera>
      <VurguRozet t={t} bas={tSayi} vurgu="2,400–5,000" not="estimated pieces from home-cooked food" x={1540} y={390}
        genislik={580} boyut={100} renk={RENK.mercan} />
      <Baslik t={t} bas={tYil} metin={b.satirlar[0]} x={1520} y={690} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1520, top: 820, transform: `translate(-50%, -50%) scale(${so})`, opacity: ao, whiteSpace: "nowrap" }}>
        <Hap metin="AT ONE PREPARED MEAL A DAY" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S19;
