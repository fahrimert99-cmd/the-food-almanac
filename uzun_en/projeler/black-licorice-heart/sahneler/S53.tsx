// Sahne 53 — adım 2: ara sıra küçük bir ikram; tek seferde çok yeme.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Adım numarası rozeti
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
      background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
      letterSpacing: 3, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ width: 58, height: 58, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 36, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tFda = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [10, 5, 1900], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "small treat")} capa={[690, 780]} konum={[640, 610]} metin="SMALL TREAT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "large amount")} capa={[1400, 480]} konum={[1660, 330]} metin="LARGE AMOUNT" renk={RENK.mercan} />
      </Kamera>
      <Adim t={t} no={2} x={56} y={t < tFda ? 56 : 130} />
      <KaynakEtiketi t={t} metin="U.S. FDA" bas={K(2, "FDA")} />
      <BaslikBlok t={t} bas={K(1, "occasional")} bitis={tFda - 0.2} satirlar={["AN OCCASIONAL", "TREAT"]} x={70} y={270} boyut={84} />
      <Liste t={t} x={70} y={420} boyut={34} genislik={700} isaret="carpi" ogeler={[
        { bas: K(1, "not a daily"), metin: "NOT A DAILY HABIT", renk: RENK.mercan, bitis: tFda - 0.2 },
      ]} />
      <BaslikBlok t={t} bas={K(2, "advises against")} satirlar={["NOT A LOT", "AT ONE TIME"]} x={70} y={300} boyut={90} />
      <Liste t={t} x={70} y={470} boyut={34} genislik={600} isaret="nokta" ogeler={[
        { bas: K(2, "whatever your age"), metin: "AT ANY AGE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S53;
