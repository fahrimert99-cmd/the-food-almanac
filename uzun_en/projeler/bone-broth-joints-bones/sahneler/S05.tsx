// Sahne 5: mineral çerçeve + kolajen ağı; bardağa ne kadar geçiyor?
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Parcaciklar, RENK, SP, ANTON, INTER, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const soru = K(2, "how much");
  const kartlar = [
    { bas: K(1, "hard mineral frame"), ad: "MINERAL FRAME", alt: "calcium · phosphorus", altBas: K(1, "calcium"), renk: RENK.altin },
    { bas: K(1, "flexible mesh"), ad: "FLEXIBLE MESH", alt: "a protein: collagen", altBas: K(1, "collagen"), renk: RENK.yesil },
  ];
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1790])}>
        <Etiket t={t} bas={K(0, "Bones")} capa={[560, 430]} konum={[230, 300]} metin="BONE" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "your cup")} capa={[800, 690]} konum={[830, 470]} metin="YOUR CUP" renk={RENK.mercan} />
        <Parcaciklar t={t} bas={K(2, "leaves")} kaynak={[330, 730]} hedef={[790, 685]} adet={30} aralik={0.09} yayilma={90} hedefYayilma={70} kavis={-260} renk={RENK.altin} boyut={8} tohum="s5" />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "two main things")} satirlar={b.satirlar} x={1480} y={200} boyut={96} hiza="orta" />
      {kartlar.map((k, i) => {
        const [sc, al] = pop(t, k.bas, 0.6);
        const a = al * sol(t, soru - 0.1);
        const aa = eout(ilerle(t, k.altBas, 0.5));
        return a <= 0 ? null : (
          <div key={k.ad} style={{ position: "absolute", left: 1170, top: 430 + i * 215, width: 620, padding: "22px 0 24px", textAlign: "center",
            background: RENK.kagitAcik, border: `4px solid ${k.renk}`, borderRadius: 26, opacity: a, transform: `scale(${sc})`,
            boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 62, color: k.renk }}>{k.ad}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, opacity: aa }}>{k.alt}</div>
          </div>
        );
      })}
      <BaslikBlok t={t} bas={soru} satirlar={["HOW MUCH", "REACHES THE CUP?"]} x={1480} y={540} boyut={88} hiza="orta" renkler={[RENK.lacivert, RENK.mercan]} />
      <Not t={t} bas={K(2, "leaves the bone")} metin="of each one" x={1480} y={700} hiza="orta" genislik={500} />
    </>
  );
};

export default S05;
