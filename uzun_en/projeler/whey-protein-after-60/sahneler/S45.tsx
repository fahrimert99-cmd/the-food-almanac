// Sahne 45 — alendronat zamanlaması: sade su, en az 30 dakika bekle.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Hap, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sc, al] = pop(t, K(1, "Alendronate"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1850])}>
        {/* şişedeki sahte yazı düz bir etiketle örtülür */}
        <div style={{ position: "absolute", left: 692, top: 390, width: 120, height: 58, borderRadius: 10, background: "#FBF8F1",
          border: "3px solid #3A332C", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: INTER,
          fontWeight: 800, fontSize: 25, letterSpacing: 2, color: RENK.lacivert }}>SHAKE</div>
        <Etiket t={t} bas={K(1, "Alendronate")} capa={[640, 750]} konum={[690, 900]} metin="ALENDRONATE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "plain water")} capa={[380, 520]} konum={[240, 260]} metin="PLAIN WATER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "shake")} capa={[780, 300]} konum={[630, 85]} metin="SHAKE: LATER" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <div style={{ position: "absolute", left: 1450, top: 170, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="BONE DRUG · FOSAMAX" renk={RENK.altin} boyut={28} />
      </div>
      <BaslikBlok t={t} bas={K(1, "plain water")} satirlar={b.satirlar} x={1450} y={290} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(2, "30 minutes")} vurgu={b.vurgu!} not={b.not} x={1450} y={500} genislik={500} boyut={120} />
      <AdimAkisi t={t} x={1450} y={830} boyut={26} adimlar={[
        { bas: K(2, "Wait"), metin: "TABLET", renk: RENK.altin },
        { bas: K(2, "30 minutes"), metin: "WAIT", renk: RENK.lacivert },
        { bas: K(2, "shake"), metin: "SHAKE / FOOD", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S45;
