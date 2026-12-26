// Sahne 34 — dürüst okuma: tabak solda, sağda önce küçük etki, sonra neden değişebileceği.
import React from "react";
import { BaslikBlok, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cik = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 60, 1780])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={880} opak={0.6} />
      <BaslikBlok t={t} bas={K(0, "fair reading")} satirlar={s.meta.baslik?.satirlar ?? []} x={1130} y={210} boyut={116} />
      <Liste t={t} x={1130} y={470} aralik={120} boyut={38} isaret="nokta" genislik={740} ogeler={[
        { bas: K(1, "nudge LDL down"), metin: "LDL: maybe a little lower", bitis: cik },
        { bas: K(1, "dramatic change"), metin: "Don't expect a dramatic change", bitis: cik, renk: RENK.mercan },
      ]} />
      <Liste t={t} x={1130} y={445} aralik={90} boyut={38} isaret="nokta" genislik={740} ogeler={[
        { bas: K(2, "people"), metin: "People differ", renk: RENK.altin },
        { bas: K(2, "apple products"), metin: "Apple products differ", renk: RENK.altin },
        { bas: K(2, "study designs"), metin: "Study designs differ", renk: RENK.altin },
        { bas: K(2, "doesn't settle"), metin: "One trial doesn't settle it", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S34;
