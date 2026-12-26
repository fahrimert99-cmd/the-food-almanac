// Sahne 23 — 23 gönüllü, beş dönem: tabak etiketleri + sağda liste.
import React from "react";
import { BaslikBlok, Etiket, Hap, KaynakEtiketi, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Twenty-three") + 0.3, 0.5);
  const tWhole = K(0, "whole"), tDried = K(0, "dried"), tCloudy = K(0, "cloudy"), tClear = K(0, "clear"), tNo = K(0, "no apple");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1830])}>
        <Etiket t={t} bas={tWhole} capa={[310, 470]} konum={[215, 280]} metin="WHOLE APPLES" renk={RENK.yesil} />
        <Etiket t={t} bas={tDried} capa={[750, 660]} konum={[745, 440]} metin="DRIED PULP" renk={RENK.yesil} />
        <Etiket t={t} bas={tCloudy} capa={[1055, 460]} konum={[1070, 215]} metin="CLOUDY JUICE" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 56, top: 120, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%", display: "flex" }}>
        <Hap metin="23 HEALTHY VOLUNTEERS" renk={RENK.lacivert} boyut={26} />
      </div>
      <BaslikBlok t={t} bas={0.4} satirlar={s.meta.baslik!.satirlar} x={1860} y={185} boyut={88} hiza="sag" />
      <Liste t={t} x={1400} y={410} aralik={82} boyut={34} genislik={480} isaret="nokta" ogeler={[
        { bas: tWhole, metin: "WHOLE APPLES" },
        { bas: tDried, metin: "DRIED PULP" },
        { bas: tCloudy, metin: "CLOUDY JUICE", renk: RENK.altin },
        { bas: tClear, metin: "CLEAR JUICE", renk: RENK.mercan },
        { bas: tNo, metin: "NO APPLE PRODUCT", renk: RENK.gri },
      ]} />
      <VurguRozet t={t} bas={K(1, "four weeks")} vurgu="4 WEEKS" not="each period" x={1620} y={830} boyut={58} genislik={300} />
    </>
  );
};

export default S23;
