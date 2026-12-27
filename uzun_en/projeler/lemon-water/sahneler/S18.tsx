// Sahne 18: dikkat: düz su kullanıldı, limonlu su değil
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, Hap, pop, sol } from "../kutuphane";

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

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDikkat = K(0, "Notice"), tDuz = K(1, "plain water"), tLimon = K(1, "not lemon water");
  const tKucuk = K(1, "small study"), tDiyet = K(1, "alongside a diet");
  const tSonuc = K(2, "has not been shown"), tYag = K(2, "burn any fat");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={tDuz} capa={[600, 610]} konum={[900, 400]} metin="PLAIN WATER" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={tLimon} capa={[1380, 640]} konum={[1590, 390]} metin="NOT LEMON WATER" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={tLimon + 0.2} ad="carpi" x={1590} y={490} zemin={RENK.mercan} boyut={78} />
      <Baslik t={t} bas={tDikkat} bitis={tSonuc - 0.3} metin="THE CATCH" x={1160} y={180} boyut={120} renk={RENK.mercan} hiza="orta" />
      <Cip t={t} bas={tKucuk} x={1010} y={720} metin="SMALL STUDY" />
      <Cip t={t} bas={tDiyet} x={1010} y={800} metin="ALONGSIDE A DIET" />
      <Baslik t={t} bas={tSonuc} metin="NOT SHOWN" x={1160} y={130} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tYag} metin="TO BURN FAT" x={1160} y={250} boyut={104} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S18;
