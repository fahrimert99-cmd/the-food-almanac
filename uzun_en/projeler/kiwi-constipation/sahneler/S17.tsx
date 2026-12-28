// Sahne 17 — pencere pervazındaki kiviler: görsel sola kayık, sağda başlık ve deneme maddeleri.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Panel, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c2 = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/17" sinirla={false} pencere={kameraYolu(t, s.sure, [300, 10, 1920], [310, 30, 1860])}>
        <Etiket t={t} bas={K(1, "kiwi against")} capa={[800, 690]} konum={[520, 890]} metin="GREEN KIWI" renk={RENK.yesil} />
      </Kamera>
      <Panel a={1} genislik={660} opak={1} />
      <BaslikBlok t={t} bas={K(0, "remedy")} bitis={c2 - 0.35} satirlar={["ONLY HELPS IF", "YOU KEEP", "USING IT"]} x={1330} y={380} boyut={82} />
      <BaslikBlok t={t} bas={K(1, "larger trial")} satirlar={["A LARGER", "TRIAL"]} x={1330} y={210} boyut={92} />
      <Liste t={t} x={1320} y={430} aralik={112} boyut={31} genislik={570} isaret="nokta" ogeler={[
        { bas: K(1, "kiwi against"), metin: "KIWI VS PSYLLIUM" },
        { bas: K(1, "each person"), metin: "EACH TRIED BOTH", renk: RENK.altin },
        { bas: K(1, "complete bowel"), metin: "COMPLETE BOWEL MOVEMENTS", renk: RENK.lacivert },
        { bas: K(1, "comfort"), metin: "COMFORT", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S17;
