// Sahne 49 — öğle yemeğinde şarküteri yerine seçenekler.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// zamanlı hap (x, y = merkez)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number; renk: string }> = ({
  t, bas, bitis = 1e9, metin, x, y, renk,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  return a <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[1].bas - 0.15;
  return (
    <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [20, 10, 1870], [70, 45, 1770])}>
      <ZHap t={t} bas={K(0, "lunch")} bitis={bitis} metin="LUNCH SWAPS" x={520} y={140} renk={RENK.altin} />
      <ZHap t={t} bas={K(0, "leftover")} bitis={bitis} metin="LEFTOVER ROAST CHICKEN" x={400} y={925} renk={RENK.yesil} />
      <Etiket t={t} bas={K(0, "canned salmon")} bitis={bitis} capa={[1480, 310]} konum={[1610, 130]} metin="CANNED SALMON" renk={RENK.yesil} />
      <Etiket t={t} bas={K(0, "egg salad")} bitis={bitis} capa={[1070, 350]} konum={[1010, 130]} metin="EGG SALAD" renk={RENK.yesil} />
      <ZHap t={t} bas={K(0, "bean spread")} bitis={bitis} metin="BEAN SPREAD" x={1680} y={700} renk={RENK.yesil} />
      <Etiket t={t} bas={K(1, "home-roasted beef")} capa={[700, 620]} konum={[360, 900]} metin="HOME-ROASTED BEEF" renk={RENK.altin} />
      <ZHap t={t} bas={K(1, "skips the curing")} metin="NO CURING" x={480} y={150} renk={RENK.koyuYesil} />
      <ZHap t={t} bas={K(1, "salt")} metin="MUCH LESS SALT" x={880} y={150} renk={RENK.koyuYesil} />
    </Kamera>
  );
};

export default S49;
