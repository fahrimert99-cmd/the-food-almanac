// Sahne 61 — küçük 12 haftalık deneme ve porsiyon / glisemik indeks.
import React from "react";
import { Baslik, Etiket, Hap, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "portion size");
  const [sc, al] = pop(t, K(0, "did not improve A1C"), 0.55);
  const [sg, ag] = pop(t, K(1, "glycemic index"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/61" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={gec} capa={[1225, 420]} konum={[1610, 320]} metin="PORTION SIZE" renk={RENK.yesil} boyut={38} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Christensen 2013 · randomized trial" bas={K(0, "small 12-week")} />
      <Baslik t={t} bas={K(0, "12-week")} bitis={gec - 0.4} metin="12-WEEK TRIAL" x={960} y={135} boyut={96} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 232, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, gec - 0.4) }}>
        <Hap metin="LESS-FRUIT ADVICE: NO BETTER A1C" renk={RENK.mercan} boyut={34} />
      </div>
      <Baslik t={t} bas={gec} metin="PORTION MATTERS" x={960} y={170} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 915, transform: `translate(-50%, -50%) scale(${sg})`, opacity: ag }}>
        <Hap metin="NOT JUST GLYCEMIC INDEX" renk={RENK.altin} boyut={34} />
      </div>
    </>
  );
};

export default S61;
