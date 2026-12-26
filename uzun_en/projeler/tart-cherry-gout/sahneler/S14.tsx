// Sahne 14: deneyin sınırları; solda eksikler, sağda "kısa düşüş ≠ daha az atak".
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDip = K(2, "A dip"), tAtak = K(2, "fewer attacks");
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(3, "sweet cherries")} capa={[800, 740]} konum={[420, 800]} metin="SWEET CHERRIES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(3, "not tart")} capa={[1010, 760]} konum={[1500, 900]} metin="NOT TART JUICE" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "limits") - 0.2} metin="THE LIMITS" x={960} y={170} boyut={116} renk={RENK.koyuYesil} hiza="orta" />
      <Liste t={t} x={70} y={320} boyut={32} aralik={92} genislik={620} isaret="carpi" ogeler={[
        { bas: K(1, "without gout"), metin: "NO GOUT" },
        { bas: K(1, "single sitting"), metin: "ONE SITTING ONLY" },
        { bas: K(1, "no comparison"), metin: "NO COMPARISON FOOD" },
      ].map((o) => ({ ...o, renk: RENK.mercan }))} />
      <Baslik t={t} bas={tDip} metin="A SHORT DIP" x={1550} y={330} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 1550, top: 372, transform: "translateX(-50%)", fontSize: 90, lineHeight: "100px",
        color: RENK.mercan, fontWeight: 800, opacity: eout(ilerle(t, K(2, "not the same"), 0.4)) }}>≠</div>
      <Baslik t={t} bas={tAtak} metin="FEWER ATTACKS" x={1550} y={530} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S14;
