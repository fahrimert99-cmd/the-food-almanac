// Sahne 22 — adil okuma: etki mütevazı; reçeteyi bırakmak için neden değil; geniş planın bir parçası.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(1, "modestly"), tEmin = K(1, "not sure"), tRec = K(2, "reason to stop"), tYil = K(3, "over years"), tPlan = K(3, "one part");
  const cip = (bas: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1420, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={renk} boyut={32} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 20, 1880], [40, 50, 1780])}>
        <Etiket t={t} bas={K(1, "Chia")} bitis={tRec - 0.3} capa={[420, 420]} konum={[420, 130]} metin="CHIA" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "prescription")} capa={[775, 745]} konum={[1140, 875]} metin="PRESCRIPTION" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "fair reading")} metin="A FAIR READING" x={1420} y={140} hiza="orta" boyut={32} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={tAz} satirlar={s.meta.baslik?.satirlar ?? ["MODEST", "AT BEST"]} x={1420} y={270} boyut={120} hiza="orta" />
      <Not t={t} bas={tEmin} bitis={tRec - 0.2} metin="size of the effect: not certain" x={1420} y={500} hiza="orta" boyut={34} agirlik={700} />
      {cip(tRec, 505, "NOT A REASON TO STOP", RENK.mercan)}
      <Ikon t={t} bas={tRec + 0.2} ad="carpi" x={1100} y={538} boyut={80} zemin={RENK.mercan} />
      {cip(tYil, 665, "A FEW POINTS, OVER YEARS", RENK.yesil)}
      {cip(tPlan, 765, "ONE PART OF A WIDER PLAN", RENK.koyuYesil)}
    </>
  );
};

export default S22;
