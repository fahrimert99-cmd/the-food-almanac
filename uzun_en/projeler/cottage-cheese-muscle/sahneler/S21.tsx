// Sahne 21 — sınırlar: protein zaten yeterliydi, denemeler küçük ve yalnız erkeklerde.
import React from "react";
import { Etiket, Hap, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı, ortalanmış hap
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string }> = ({ t, bas, bitis = 1e9, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c2 = s.cumleler[2].bas;
  const kay = eout(ilerle(t, c2 - 0.2, 0.8));
  return (
    <>
      {/* liste gelirken masa sola kayar, süzme peynir görünür kalır */}
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "protein")} bitis={c2} capa={[960, 560]} konum={[960, 885]} metin="PROTEIN ON THE PLATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "protein") + 0.2} bitis={c2} capa={[440, 510]} konum={[240, 280]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <ZHap t={t} bas={K(0, "reasonable amount")} bitis={s.cumleler[1].bas} x={1400} y={130} metin="ALREADY A REASONABLE AMOUNT" />
      <ZHap t={t} bas={K(1, "timing")} bitis={c2} x={1400} y={130} metin="TIMING ADDED LITTLE" />
      <Panel a={kay} genislik={920} opak={0.98} />
      <Liste t={t} x={1280} y={340} aralik={130} boyut={36} isaret="nokta" genislik={620} ogeler={[
        { bas: K(2, "small"), metin: "BOTH TRIALS SMALL", renk: RENK.altin },
        { bas: K(2, "only in men"), metin: "ONLY IN MEN", renk: RENK.altin },
        { bas: K(2, "older women"), metin: "OLDER WOMEN: LESS KNOWN", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S21;
