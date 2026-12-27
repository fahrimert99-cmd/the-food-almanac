// Sahne 15: üç içecek; sıvıya sayılır, sihirli saat yok
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Konumlu, yaylanarak gelen hap
const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDilim = K(0, "slice of lemon"), tFayda = K(0, "real benefit");
  const tSu = K(1, "Plain water"), tCay = K(1, "tea"), tSut = K(1, "milk"), tSay = K(1, "count toward");
  const tSihir = K(2, "nothing magic"), tSaat = K(2, "hour"), tIsi = K(2, "temperature");
  const tBardak = K(3, "A glass"), tLavabo = K(3, "kitchen sink"), tHatir = K(3, "easy reminder");
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={tDilim} bitis={tSu - 0.2} capa={[470, 620]} konum={[190, 480]} metin="LEMON SLICE" renk={RENK.altin} />
        <Etiket t={t} bas={tCay} bitis={tSihir - 0.2} capa={[950, 700]} konum={[950, 430]} metin="TEA" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tSut} bitis={tSihir - 0.2} capa={[1440, 730]} konum={[1500, 430]} metin="MILK" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={tBardak} capa={[480, 330]} konum={[850, 400]} metin="A GLASS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tFayda} bitis={tSu - 0.3} metin="A REAL BENEFIT" x={1230} y={300} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <Cip t={t} bas={tSu} bitis={tSihir - 0.2} x={640} y={140} metin="PLAIN WATER" renk={RENK.yesil} boyut={34} />
      <Baslik t={t} bas={tSay} bitis={tSihir - 0.3} metin="COUNT AS FLUIDS" x={1220} y={260} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tSihir} bitis={tBardak - 0.3} metin="NOTHING MAGIC" x={1230} y={230} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={tSaat} bitis={tBardak - 0.3} ad="saat" x={880} y={370} zemin={RENK.mercan} />
      <Cip t={t} bas={tSaat} bitis={tBardak - 0.3} x={1070} y={370} metin="THE HOUR" renk={RENK.mercan} />
      <Cip t={t} bas={tIsi} bitis={tBardak - 0.3} x={1440} y={370} metin="THE TEMPERATURE" renk={RENK.mercan} />
      <Baslik t={t} bas={tHatir} metin="EASY REMINDER" x={1270} y={240} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Cip t={t} bas={tLavabo} x={1270} y={360} metin="BY THE KITCHEN SINK" renk={RENK.yesil} boyut={32} />
    </>
  );
};

export default S15;
