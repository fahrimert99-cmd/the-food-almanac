// Sahne 52
import React from "react";
import { Kamera, kameraYolu, kelimeZamani, RENK, SP, BaslikBlok, Hap, Liste, eout, ilerle, pop } from "../kutuphane";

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

// Solda başlık ve ilaç uyarısı, sağda azaltılacaklar listesi
const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = ["bread", "rice", "pasta", "potatoes", "dessert"].map((k) => ({
    bas: K(1, k), metin: k.toUpperCase(), renk: RENK.altin }));
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])} />
      <Hap metin="STEP 2" renk={RENK.altin} boyut={30} style={{ position: "absolute", left: 56, top: 44, opacity: eout(ilerle(t, 0.05, 0.4)) }} />
      <BaslikBlok t={t} bas={K(1, "make")} satirlar={["MAKE IT", "LIGHTER"]} x={60} y={190} boyut={92} />
      <Cip t={t} bas={K(1, "especially")} x={1710} y={200} metin="GO LIGHT ON" renk={RENK.altin} />
      <Liste t={t} ogeler={ogeler} x={1580} y={270} aralik={84} boyut={34} isaret="nokta" genislik={300} />
      <Cip t={t} bas={K(2, "medicine")} x={220} y={600} metin="ON MEDICINE?" renk={RENK.mercan} />
      <Cip t={t} bas={K(2, "low")} x={220} y={690} metin="LOW SUGAR RISK" renk={RENK.mercan} />
      <Cip t={t} bas={K(2, "ask")} x={250} y={830} metin="ASK YOUR CARE TEAM" renk={RENK.yesil} />
    </>
  );
};

export default S52;
