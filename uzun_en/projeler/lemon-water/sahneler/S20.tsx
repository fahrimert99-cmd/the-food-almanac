// Sahne 20: Bölüm 3, sindirim iddiası
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, Hap, pop, sol } from "../kutuphane";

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

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  const tDigestion = K(0, "wakes up digestion"), tHareket = K(0, "gets things moving");
  const tYok = K(1, "did not find"), tBardak = K(1, "morning glass"), tSu = K(1, "beyond what water");
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1800], [0, 50, 1840])}>
        <Etiket t={t} bas={tBardak} capa={[990, 850]} konum={[1290, 870]} metin="MORNING GLASS" renk={RENK.altin} />
      </Kamera>
      {b && <BaslikBlok t={t} bas={0.4} satirlar={b.satirlar} x={1450} y={230} boyut={130} hiza="orta" renkler={[RENK.koyuYesil]} />}
      <Cip t={t} bas={tDigestion} bitis={tYok - 0.2} x={1450} y={410} metin="“WAKES IT UP”" boyut={36} />
      <Cip t={t} bas={tHareket} bitis={tYok - 0.2} x={1450} y={510} metin="“GETS THINGS MOVING”" boyut={36} />
      <Ikon t={t} bas={tYok} ad="soru" x={1450} y={420} boyut={120} zemin={RENK.mercan} />
      <Cip t={t} bas={K(1, "good trials")} x={1450} y={550} metin="NO GOOD TRIALS FOUND" renk={RENK.mercan} boyut={36} />
      <Not t={t} bas={tSu} metin="beyond what water itself may do" x={1450} y={620} hiza="orta" genislik={700} boyut={36} />
    </>
  );
};

export default S20;
