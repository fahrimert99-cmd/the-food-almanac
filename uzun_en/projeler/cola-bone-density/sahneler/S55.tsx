// Sahne 55 — erkekler: kanıt henüz yeterli değil, doktorla konuşun.
import React from "react";
import { Baslik, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTalk = K(0, "talk it");
  const hap = (bas: number, metin: string, renk: string, y: number, boyut: number, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.5);
    const a = al * (t > bitis ? Math.max(0, 1 - (t - bitis) / 0.25) : 1);
    return (
      <div style={{ position: "absolute", left: 960, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: a }}>
        <Hap metin={metin} renk={renk} boyut={boyut} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])} />
      <Baslik t={t} bas={K(0, "For men")} metin="FOR MEN" x={960} y={110} boyut={104} renk={RENK.lacivert} hiza="orta" />
      {hap(K(0, "not yet"), "EVIDENCE NOT YET ENOUGH", RENK.altin, 190, 32, tTalk - 0.25)}
      {hap(tTalk, "TALK WITH YOUR DOCTOR", RENK.yesil, 190, 32)}
      {hap(K(0, "broken a bone"), "BROKEN A BONE AFTER 50?", RENK.mercan, 870, 34)}
    </>
  );
};

export default S55;
