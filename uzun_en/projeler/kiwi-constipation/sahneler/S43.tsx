// Sahne 43 — ekmek, fasulye, kivi: genel lif tavsiyesi ile denenmiş besin farkı.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(0, "although") - 0.35;
  const b2 = K(1, "In other words") - 0.3;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 50, 1760])}>
        <Etiket t={t} bas={K(1, "general advice")} capa={[640, 560]} konum={[500, 320]} metin="GENERAL ADVICE" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "specific food")} capa={[1620, 620]} konum={[1550, 320]} metin="A SPECIFIC FOOD" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "high fiber")} bitis={K(0, "enough evidence") - 0.45} metin="“EAT A HIGH FIBER DIET”" x={960} y={165} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "enough evidence") - 0.4} bitis={b1} metin="NOT ENOUGH EVIDENCE" x={960} y={150} boyut={84} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(0, "for constipation")} bitis={b1} metin="for constipation itself" x={960} y={200} hiza="orta" genislik={800} boyut={32} />
      <Baslik t={t} bas={K(0, "fiber remains")} bitis={b2} metin="FIBER: STILL GOOD" x={960} y={140} boyut={88} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "general health")} bitis={b2} metin="for general health" x={960} y={198} hiza="orta" genislik={800} boyut={32} />
      <Baslik t={t} bas={K(1, "not quite")} metin="NOT QUITE THE SAME" x={960} y={160} boyut={92} renk={RENK.lacivert} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S43;
