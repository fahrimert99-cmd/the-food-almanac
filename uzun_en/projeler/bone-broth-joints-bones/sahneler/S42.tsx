// Sahne 42 — adım 1: kalsiyum. Masanın sağ kenarı kâğıda eritilir.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "One"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        {/* sert kenarı (x≈1180) gizleyen geçiş */}
        <div style={{ position: "absolute", left: 1070, top: 0, width: 850, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 108px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "calcium")} capa={[260, 330]} konum={[220, 140]} metin="MILK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "reliable")} capa={[530, 610]} konum={[560, 860]} metin="YOGURT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "foods")} capa={[880, 760]} konum={[1020, 850]} metin="LEAFY GREENS" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1500, top: 150, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="STEP 1 OF 5" renk={RENK.altin} boyut={30} />
      </div>
      <BaslikBlok t={t} bas={K(1, "calcium") - 0.1} satirlar={["CALCIUM", "FIRST"]} x={1500} y={290} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "1,200")} vurgu="1,200" not="mg a day · women 51+, men 71+" x={1500} y={490} genislik={500} />
      <VurguRozet t={t} bas={K(3, "1,000")} vurgu="1,000" not="mg a day · men 51–70" x={1500} y={710} genislik={500} renk={RENK.yesil} />
    </>
  );
};

export default S42;
