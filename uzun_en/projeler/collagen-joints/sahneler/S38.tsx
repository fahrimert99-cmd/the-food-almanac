// Sonuçlar yanlış değil, ama daha güçlü denemeler gerek.
import React from "react";
import { BaslikBlok, Hap, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani , pop, sol } from "../kutuphane";

// Kelimeyle gelen hap (x,y = merkez)
const SHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])} />
      <BaslikBlok t={t} bas={K(0, "false")} satirlar={["NOT", "FALSE"]} x={80} y={280} boyut={130} />
      <Not t={t} bas={K(1, "we should want")} metin="WHAT WE SHOULD WANT" x={1340} y={130} boyut={30} agirlik={800} renk={RENK.altin} />
      <Liste t={t} x={1340} y={200} aralik={82} boyut={34} isaret="onay" genislik={560} ogeler={[
        { bas: K(1, "larger"), metin: "LARGER TRIALS" },
        { bas: K(1, "longer"), metin: "LONGER TRIALS" },
        { bas: K(1, "independent"), metin: "INDEPENDENT TRIALS" },
        { bas: K(1, "more people"), metin: "MORE PEOPLE OVER 65" },
      ]} />
      <SHap t={t} bas={K(1, "before feeling sure")} x={340} y={610} metin="BEFORE FEELING SURE" renk={RENK.altin} />
    </>
  );
};

export default S38;
