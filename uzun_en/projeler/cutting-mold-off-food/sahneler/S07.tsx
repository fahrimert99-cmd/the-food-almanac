// Sahne 7: sporlar uçar, nemli yiyeceğe konar; buzdolabı, tuz ve şeker.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tKon = K(1, "land on"), tDolap = K(1, "even in the refrigerator");
  const kart = (bas: number, ust: string, alt: string, y: number) => {
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 60, top: y, width: 420, opacity: a, transform: `translateX(${(1 - a) * -30}px)` }}>
        <Baslik t={t} bas={bas} metin={ust} x={0} y={30} boyut={28} renk={RENK.altin} font="inter" aralik={2} />
        <Baslik t={t} bas={bas + 0.15} metin={alt} x={0} y={110} boyut={62} renk={RENK.koyuYesil} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 0, 1840])}>
        <Etiket t={t} bas={K(0, "spores")} bitis={c[1].bas} capa={[900, 320]} konum={[760, 100]} metin="MOLD SPORES" renk={RENK.lacivert} />
        <Parcaciklar t={t} bas={K(0, "drift")} kaynak={[700, 390]} hedef={[1100, 260]} kavis={-90} adet={26} aralik={0.1} tohum="a" />
        <Parcaciklar t={t} bas={tKon - 0.3} kaynak={[760, 370]} hedef={[1340, 640]} kavis={-240} adet={45} aralik={0.09} hedefYayilma={220} tohum="b" />
        <Etiket t={t} bas={K(1, "damp food")} capa={[1380, 660]} konum={[1090, 430]} metin="DAMP FOOD" renk={RENK.mercan} />
      </Kamera>
      {t < c[1].bas + 0.4 && (
        <div style={{ opacity: sol(t, c[1].bas) }}>{kart(K(0, "dandelion"), "MUCH LIKE", "DANDELIONS", 200)}</div>
      )}
      {kart(tDolap, "SOME KINDS GROW", "IN THE FRIDGE", 220)}
      {kart(c[2].bas, "SOME PUT UP WITH", "", 530)}
      <div style={{ opacity: eout(ilerle(t, K(2, "salt"), 0.4)) }}><Hap metin="SALT" renk={RENK.altin} boyut={40} style={{ position: "absolute", left: 60, top: 610 }} /></div>
      <div style={{ opacity: eout(ilerle(t, K(2, "sugar"), 0.4)) }}><Hap metin="SUGAR" renk={RENK.altin} boyut={40} style={{ position: "absolute", left: 60, top: 710 }} /></div>
    </>
  );
};

export default S07;
