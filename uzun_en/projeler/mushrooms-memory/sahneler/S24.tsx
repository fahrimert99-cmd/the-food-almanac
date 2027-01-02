import React from "react";
import { ANTON, Baslik, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani,
  sayac } from "../kutuphane";

// ABD anketi: 2.840 kişi, bazı testlerde daha iyi, diğerlerinde net bağ yok
const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tN = K(0, "2,840");
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1790])}>
        {/* görseldeki başıboş çizgi kâğıt rengiyle kapatılır */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={252} y1={410} x2={640} y2={270} stroke="#F6F4EC" strokeWidth={18} strokeLinecap="round" />
        </svg>
        <Etiket t={t} bas={K(0, "mushroom eaters")} metin="MUSHROOMS" capa={[480, 520]} konum={[330, 250]} renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "national survey")} metin="US SURVEY" x={1430} y={170} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1080, width: 700, top: 220, textAlign: "center", fontFamily: ANTON, fontSize: 180,
        color: RENK.altin, opacity: eout(ilerle(t, tN, 0.3)) }}>{Number(sayac(t, tN, 2840, 0.9)).toLocaleString("en-US")}</div>
      <Not t={t} bas={K(0, "aged 60")} metin="adults aged 60 and older" x={1430} y={480} hiza="orta" genislik={700} boyut={40} />
      <Liste t={t} x={1110} y={600} aralik={110} boyut={34} genislik={760} isaret="nokta" ogeler={[
        { bas: K(0, "scored better"), metin: "Biggest eaters: better on a couple of tests", renk: RENK.yesil },
        { bas: K(1, "no clear"), metin: "Other measures: no clear link", renk: RENK.gri },
      ]} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S24;
