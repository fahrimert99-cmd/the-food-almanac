// Sahne 50 — 60 sonrası protein: eti çıkarırken yerine başka protein koy.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tListe = K(2, "Fish");
  const chip = (bas: number, metin: string, renk: string, x: number, y: number, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
        <Hap metin={metin} renk={renk} boyut={32} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [50, 28, 1820])}>
        <Etiket t={t} bas={K(0, "remove the meat")} bitis={tListe - 0.3} capa={[1390, 620]} konum={[1690, 450]} metin="DELI MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={tListe} capa={[570, 450]} konum={[210, 330]} metin="FISH" renk={RENK.lacivert} boyut={34} />
        <Etiket t={t} bas={K(2, "eggs")} capa={[755, 515]} konum={[210, 600]} metin="EGGS" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(2, "beans")} capa={[950, 760]} konum={[300, 850]} metin="BEANS" renk={RENK.koyuYesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Protein")} bitis={tListe - 0.3} metin="PROTEIN STILL MATTERS" x={960} y={95} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      {chip(K(0, "after 60"), "AFTER 60", RENK.altin, 210, 260, tListe - 0.3)}
      {chip(K(0, "bread and lettuce"), "NOT JUST BREAD + LETTUCE", RENK.mercan, 1590, 260, K(1, "Replace"))}
      {chip(K(1, "another protein food"), "SWAP IN ANOTHER PROTEIN", RENK.yesil, 1590, 260, tListe - 0.3)}
      {chip(K(2, "yogurt"), "YOGURT", RENK.lacivert, 1700, 300)}
      {chip(K(2, "leftover roast chicken"), "LEFTOVER ROAST CHICKEN", RENK.altin, 1590, 170)}
      <Baslik t={t} bas={K(2, "add protein")} metin="ALL ADD PROTEIN" x={960} y={95} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S50;
