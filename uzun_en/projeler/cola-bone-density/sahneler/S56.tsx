// Sahne 56 — ilaçlar: kemiği etkileyebilenler; kendi başına bırakma; tedavi var.
import React from "react";
import { Baslik, Kamera, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDur = K(2, "don't stop"), tTed = K(3, "treatments");
  const p1 = eout(ilerle(t, tDur, 0.5)), p2 = eout(ilerle(t, tTed, 0.5));
  const kutu = (p: number, renk: string, y: number) => p > 0 && (
    <div style={{ position: "absolute", left: 1230, top: y, width: 620, height: 150, opacity: p, transform: `translateY(${(1 - p) * 18}px)`,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }} />
  );
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1830])} />
      <Baslik t={t} bas={K(0, "mention")} metin="CHECK YOUR" x={1540} y={170} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "medicines")} metin="MEDICINES" x={1540} y={280} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "can affect")} metin="CAN AFFECT BONE" x={1540} y={355} boyut={28} hiza="orta" genislik={560} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={1210} y={420} aralik={78} boyut={34} genislik={690} isaret="nokta" ogeler={[
        { bas: K(1, "steroid"), metin: "Long-term steroid pills", renk: RENK.altin },
        { bas: K(1, "acid reducers"), metin: "Some acid reducers", renk: RENK.altin },
        { bas: K(1, "seizure"), metin: "Some seizure drugs", renk: RENK.altin },
      ]} />
      {kutu(p1, RENK.mercan, 660)}
      <Baslik t={t} bas={tDur} metin="DON'T STOP" x={1540} y={710} boyut={58} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(2, "on your own")} metin="anything on your own" x={1540} y={755} boyut={32} hiza="orta" genislik={560} />
      {kutu(p2, RENK.yesil, 825)}
      <Not t={t} bas={K(3, "weak bones") } metin="Weak bones on a scan?" x={1540} y={843} boyut={32} hiza="orta" genislik={580} agirlik={800} />
      <Not t={t} bas={tTed} metin="There are treatments" x={1540} y={900} boyut={36} hiza="orta" genislik={580} agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S56;
