// Sahne 29 — iddianın cümlesi: haftada en az 2 kup, sınırlı kanıt.
import React from "react";
import { Baslik, BaslikBlok, INTER, Kamera, Not, Panel, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const satirlar = s.meta.baslik?.satirlar ?? ["2 CUPS", "A WEEK"];
  const [sc, al] = pop(t, K(1, "limited"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1860])} />
      {/* görselin boş sağ yarısındaki keskin kenar yumuşatılır */}
      <Panel a={1} taraf="sag" genislik={1040} opak={1} />
      <Baslik t={t} bas={0.15} bitis={c[1].bas + 1.4} metin="IT READS LIKE THIS" x={1560} y={440} boyut={34} hiza="orta" renk={RENK.altin} font="inter" aralik={5} />
      <Not t={t} bas={K(1, "regularly")} metin="Eating yogurt regularly, at least" x={1560} y={140} hiza="orta" genislik={640} boyut={32} />
      <BaslikBlok t={t} bas={K(1, "2 cups")} satirlar={satirlar} x={1560} y={270} boyut={112} hiza="orta" />
      <Not t={t} bas={K(1, "3 servings")} metin="or 3 servings" x={1560} y={462} hiza="orta" genislik={640} boyut={40} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "may")} satirlar={["MAY REDUCE"]} x={1560} y={600} boyut={80} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "the risk")} metin="the risk of type 2 diabetes" x={1560} y={660} hiza="orta" genislik={640} boyut={36} />
      <div style={{ position: "absolute", left: 1560, top: 770, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "14px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.mercan }}>LIMITED SCIENTIFIC EVIDENCE</div>
    </>
  );
};

export default S29;
