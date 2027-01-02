import React from "react";
import { AdimAkisi, Hap, Ikon, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sk, ak] = pop(t, K(0, "safety rule"), 0.5);
  const [sn, an] = pop(t, K(2, "Never partly"), 0.5);
  const [ss, as_] = pop(t, K(2, "set it aside"), 0.5);
  const hap = (x: number, y: number, sc: number, a: number, metin: string) => (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.mercan} boyut={34} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [110, 60, 1720])} />
      {hap(960, 150, sk, ak * (t < K(1, "Move") ? 1 : 0), "ONE SAFETY RULE")}
      <AdimAkisi t={t} x={960} y={150} boyut={36} numarali={false} adimlar={[
        { bas: K(1, "microwave"), metin: "MICROWAVE", renk: RENK.altin },
        { bas: K(1, "grill"), metin: "STRAIGHT TO THE GRILL", renk: RENK.yesil },
      ]} />
      {hap(620, 880, sn, an, "NEVER PARTLY COOK")}
      {hap(1250, 880, ss, as_, "AND SET ASIDE")}
      <Ikon t={t} bas={K(2, "Never partly")} ad="carpi" x={300} y={880} zemin={RENK.mercan} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S45;
