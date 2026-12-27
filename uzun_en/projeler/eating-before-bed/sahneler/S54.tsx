// Sahne 54
import React from "react";
import { Kamera, kameraYolu, kelimeZamani, RENK, SP, BaslikBlok, Etiket, Hap, VurguRozet, eout, ilerle, pop } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 28,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Fincan ve kurabiye kavanozu: alışkanlık mı, açlık mı; on dakika bekle
const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "snack")} capa={[1400, 400]} konum={[1640, 190]} metin="HABIT SNACK" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "water")} capa={[660, 560]} konum={[300, 500]} metin="WATER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "caffeine-free")} capa={[700, 720]} konum={[300, 660]} metin="CAFFEINE-FREE TEA" renk={RENK.yesil} />
      </Kamera>
      <Hap metin="STEP 3" renk={RENK.altin} boyut={30} style={{ position: "absolute", left: 56, top: 44, opacity: eout(ilerle(t, 0.05, 0.4)) }} />
      <BaslikBlok t={t} bas={K(1, "habit")} satirlar={["HABIT,", "NOT HUNGER?"]} x={60} y={180} boyut={82} />
      <VurguRozet t={t} bas={K(2, "ten")} vurgu="10 MIN" not="give it time" x={1710} y={440} boyut={100} genislik={320} />
      <Cip t={t} bas={K(2, "urge")} x={1680} y={700} metin="URGE GONE?" renk={RENK.altin} />
    </>
  );
};

export default S54;
