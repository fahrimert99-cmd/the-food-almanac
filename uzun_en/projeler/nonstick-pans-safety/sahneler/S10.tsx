// Sahne 10 — tehlike ≠ risk; insan kanıtı sınırlı.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCan = K(0, "can cause"), tRisk = K(1, "how much risk"), tPan = K(1, "particular pan");
  const tLim = K(2, "limited"), tBob = K(2, "kidney"), tTes = K(2, "testicular");
  const cip = (bas: number, metin: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1540, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={RENK.mercan} boyut={28} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1760])}>
        <Etiket t={t} bas={tPan} capa={[400, 815]} konum={[720, 920]} metin="ONE PAN" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={0.2} metin="HAZARD" x={1540} y={170} boyut={120} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tRisk - 0.1} metin="IS NOT RISK" x={1540} y={310} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={tCan} ad="onay" x={1290} y={460} boyut={80} zemin={RENK.mercan} />
      <Not t={t} bas={tCan} metin="PFOA can cause cancer" x={1355} y={437} boyut={34} agirlik={800} />
      <Ikon t={t} bas={tRisk} ad="soru" x={1290} y={575} boyut={80} zemin={RENK.altin} />
      <Not t={t} bas={tRisk} metin="How much risk from one pan?" x={1355} y={552} boyut={32} agirlik={800} />
      <Baslik t={t} bas={tLim} metin="HUMAN EVIDENCE: LIMITED" x={1575} y={720} boyut={46} renk={RENK.lacivert} hiza="orta" />
      {cip(tBob, "KIDNEY CANCER", 810)}
      {cip(tTes, "TESTICULAR CANCER", 890)}
    </>
  );
};

export default S10;
