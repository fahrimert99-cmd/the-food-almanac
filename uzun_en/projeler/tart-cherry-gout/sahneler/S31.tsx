// Sahne 31 — atak sırasında: görsel solda, sağda ilaç seçenekleri ve plan.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, ilerle, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = ilerle(t, 0, s.sure);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={[320 + 40 * z, 30 + 20 * z, 1900 - 80 * z]} sinirla={false}>
        <Etiket t={t} bas={K(1, "plan")} capa={[850, 740]} konum={[600, 900]} metin="HAVE A PLAN" renk={RENK.altin} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={980} opak={0.98} />
      <Baslik t={t} bas={K(0, "flare")} metin="DURING A FLARE" x={1450} y={180} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Liste t={t} x={1170} y={270} boyut={38} aralik={92} isaret="nokta" genislik={680}
        ogeler={[
          { bas: K(0, "anti-inflammatory"), metin: "ANTI-INFLAMMATORY DRUGS" },
          { bas: K(0, "colchicine"), metin: "COLCHICINE" },
          { bas: K(0, "steroid"), metin: "STEROID" },
        ]} />
      <Liste t={t} x={1170} y={610} boyut={34} aralik={90} isaret="onay" genislik={690}
        ogeler={[
          { bas: K(1, "started early"), metin: "BEST STARTED EARLY", renk: RENK.altin },
          { bas: K(1, "agree on a plan"), metin: "AGREE ON A PLAN FIRST", renk: RENK.altin },
          { bas: K(2, "ask which"), metin: "ASK WHICH SUITS YOU", renk: RENK.lacivert },
        ]} />
    </>
  );
};

export default S31;
