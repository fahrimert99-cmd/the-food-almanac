// Sahne 34 — Alt rafta, derin kapta: sular hazır yiyeceklere damlamasın.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "cannot drip"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 22, 1850])}>
        {/* görseldeki dikey ayraç çizgisi kâğıt yamayla örtülür */}
        <div style={{ position: "absolute", left: 1070, top: 0, width: 40, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)}, #F7F5EC 25%, #F7F5EC 75%, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(0, "plate")} capa={[860, 770]} konum={[1420, 640]} metin="PLATE OR CONTAINER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "low shelf")} capa={[960, 985]} konum={[1420, 820]} metin="LOW SHELF" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "salad")} capa={[280, 300]} konum={[170, 545]} metin="SALAD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "fruit")} capa={[890, 270]} konum={[960, 545]} metin="FRUIT" renk={RENK.mercan} />
        <div style={{ position: "absolute", left: 560, top: 540, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
          <Hap metin="NO DRIPPING JUICES" renk={RENK.mercan} boyut={28} />
        </div>
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "Put") + 0.2} satirlar={s.meta.baslik!.satirlar} x={1480} y={170} boyut={100} hiza="orta" />
    </>
  );
};

export default S34;
