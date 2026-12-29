// Sahne 35 — NIH: az lif + çok kırmızı et; hareket, kilo, sigara; tek besin yetmez.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, KaynakEtiketi, Kamera, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAkt = K(1, "regular activity"), tKilo = K(1, "healthy weight"), tSig = K(1, "not smoking");
  const tSon = K(2, "no single food");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [90, 40, 1760])}>
        <Etiket t={t} bas={tAkt} metin="REGULAR ACTIVITY" capa={[560, 670]} konum={[420, 430]} renk={RENK.yesil} bitis={tSon - 0.2} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(0, "national")} metin="National Institutes of Health" />
      <div style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, tAkt - 0.25) }}>
        <AdimAkisi t={t} x={960} y={175} boyut={34} numarali={false} adimlar={[
          { bas: K(0, "low in fiber"), metin: "LOW FIBER", renk: RENK.altin },
          { bas: K(0, "high in red meat"), metin: "HIGH RED MEAT", renk: RENK.mercan },
          { bas: K(0, "raise the risk"), metin: "MAY RAISE RISK", renk: RENK.mercan },
        ]} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, tSon - 0.2) }}>
        <AdimAkisi t={t} x={960} y={175} boyut={34} numarali={false} adimlar={[
          { bas: tAkt, metin: "ACTIVITY", renk: RENK.yesil },
          { bas: tKilo, metin: "HEALTHY WEIGHT", renk: RENK.yesil },
          { bas: tSig, metin: "NOT SMOKING", renk: RENK.yesil },
        ]} />
      </div>
      <Ortu a={0.62 * eout(ilerle(t, tSon - 0.2, 0.5))} />
      <BaslikBlok t={t} bas={tSon} satirlar={["NO SINGLE FOOD", "IS THE WHOLE STORY"]} x={960} y={440} boyut={120} hiza="orta" />
    </>
  );
};

export default S35;
