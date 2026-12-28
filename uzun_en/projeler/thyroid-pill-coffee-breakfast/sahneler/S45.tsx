// Sahne 45 — adım 1: komodindeki su ve hap; sağda koşullar.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const degis = c[2].bas - 0.15;
  const a = eout(ilerle(t, K(0, "One"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        <Etiket t={t} bas={K(1, "the pill")} capa={[697, 712]} konum={[880, 560]} metin="PILL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "plain water")} capa={[470, 500]} konum={[330, 190]} metin="PLAIN WATER" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1180, top: 160, opacity: a, background: RENK.altin, color: "#fff", borderRadius: 999,
        padding: "8px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4 }}>STEP 1</div>
      {s.meta.baslik && <BaslikBlok t={t} bas={K(1, "plain water")} satirlar={s.meta.baslik.satirlar} x={1176} y={300} boyut={110} />}
      <Liste t={t} x={1180} y={440} aralik={120} boyut={38} genislik={680} isaret="onay" ogeler={[
        { bas: K(1, "empty stomach"), metin: "Empty stomach", bitis: degis },
        { bas: K(1, "wake up"), metin: "When you wake up", bitis: degis },
      ]} />
      <div style={{ position: "absolute", left: 1180, top: 430, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3,
        color: RENK.altin, opacity: eout(ilerle(t, K(2, "by your bed"), 0.4)) * sol(t, 1e9) }}>KEEP IT BY YOUR BED</div>
      <Liste t={t} x={1180} y={500} aralik={120} boyut={38} genislik={680} isaret="onay" ogeler={[
        { bas: K(2, "away from moisture"), metin: "Away from moisture" },
        { bas: K(2, "out of reach"), metin: "Out of children's reach" },
      ]} />
    </>
  );
};

export default S45;
