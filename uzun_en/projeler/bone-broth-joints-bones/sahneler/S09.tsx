// Sahne 9 — sindirim: protein parçalanır, vücut havuzdan kullanır.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, Parcaciklar, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, Liste } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPro = K(0, "protein"), tAm = K(0, "amino acids"), tSup = K(1, "supply"), tEt = K(2, "A mouthful");
  const tDiz = K(2, "your knees"), tKal = K(2, "your hips"), tCil = K(2, "your skin");
  const pP = eout(ilerle(t, tSup - 0.3, 0.6));
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 30, 1780])}>
        <Etiket t={t} bas={tPro} capa={[900, 470]} konum={[390, 420]} renk={RENK.altin} metin="STOMACH" bitis={tEt - 0.2} />
        <Etiket t={t} bas={tAm} capa={[1010, 870]} konum={[340, 700]} renk={RENK.altin} metin="AMINO ACIDS + FRAGMENTS" bitis={tEt - 0.2} />
        <Parcaciklar t={t} bas={tAm} kaynak={[960, 820]} hedef={[1520, 500]} adet={60} renk={RENK.altin} boyut={7} tohum="s9" />
      </Kamera>
      <Panel a={pP} taraf="sag" genislik={700} />
      <BaslikBlok t={t} bas={tSup} satirlar={["ONE SHARED", "SUPPLY"]} x={1860} y={230} boyut={84} hiza="sag" bitis={tEt - 0.3} />
      <Not t={t} bas={K(1, "whatever it needs") - 0.05} metin="Used wherever it is needed" x={1860} y={400} hiza="sag" genislik={560} bitis={tEt - 0.3} />
      <BaslikBlok t={t} bas={tEt} satirlar={["NOT LABELED", "FOR..."]} x={1860} y={230} boyut={84} hiza="sag" />
      <Liste t={t} isaret="carpi" x={1400} y={430} genislik={460} ogeler={[
        { bas: tDiz, metin: "Your knees", renk: RENK.mercan },
        { bas: tKal, metin: "Your hips", renk: RENK.mercan },
        { bas: tCil, metin: "Your skin", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S09;
