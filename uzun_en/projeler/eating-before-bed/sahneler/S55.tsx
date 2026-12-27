// Sahne 55
import React from "react";
import { Kamera, kameraYolu, kelimeZamani, RENK, SP, BaslikBlok, Etiket, Hap, pop, eout, ilerle } from "../kutuphane";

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

// Gerçek ihtiyaç: küçük ve planlı; yoğurt ve fındık etiketleri
const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [50, 30, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(2, "yogurt")} capa={[900, 420]} konum={[360, 450]} metin="PLAIN YOGURT" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(2, "nuts")} capa={[1270, 640]} konum={[1660, 450]} metin="A FEW NUTS" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Hap metin="STEP 4" renk={RENK.altin} boyut={30} style={{ position: "absolute", left: 56, top: 44, opacity: eout(ilerle(t, 0.05, 0.4)) }} />
      <BaslikBlok t={t} bas={K(1, "truly")} satirlar={["TRULY", "NEED IT?"]} x={60} y={180} boyut={96} />
      <Cip t={t} bas={K(1, "hunger")} x={1560} y={170} metin="HUNGER" />
      <Cip t={t} bas={K(1, "doctor's")} x={1560} y={260} metin="DOCTOR'S ADVICE" />
      <Cip t={t} bas={K(1, "small")} x={790} y={140} metin="KEEP IT SMALL" renk={RENK.koyuYesil} boyut={32} />
      <Cip t={t} bas={K(1, "plan")} x={1160} y={140} metin="PLAN IT" renk={RENK.koyuYesil} boyut={32} />
    </>
  );
};

export default S55;
