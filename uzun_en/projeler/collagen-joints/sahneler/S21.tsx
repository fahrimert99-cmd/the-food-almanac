// Sahne 21 — güven düzeyi ve yan etkiler: kolajen lehine noktalar.
import React from "react";
import { Baslik, INTER, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(2, "fair points");
  const guven = [
    { bas: K(0, "moderate"), ad: "PAIN", d: "MODERATE", n: 3, x: 1270 },
    { bas: K(0, "high"), ad: "FUNCTION", d: "HIGH", n: 4, x: 1650 },
  ];
  return (
    <>
      <Kamera gorsel="tam/21" sinirla={false} pencere={kameraYolu(t, s.sure, [280, -70, 2300], [255, -85, 2340])} />
      <Panel a={eout(ilerle(t, 0, 0.6))} genislik={880} opak={0.97} />
      <Baslik t={t} bas={K(0, "confidence")} metin="AUTHORS' CONFIDENCE" x={1460} y={180} boyut={76} renk={RENK.lacivert} hiza="orta" />
      {guven.map((g) => {
        const [sc, al] = pop(t, g.bas, 0.5);
        return (
          <div key={g.ad} style={{ position: "absolute", left: g.x, top: 260, width: 330, transform: `translateX(-50%) scale(${sc})`, opacity: al,
            textAlign: "center", background: "#FCF8EC", border: `4px solid ${RENK.altin}`, borderRadius: 26, padding: "18px 0 24px", fontFamily: INTER, fontWeight: 800, color: RENK.lacivert }}>
            <div style={{ fontSize: 28, letterSpacing: 3 }}>{g.ad}</div>
            <div style={{ fontSize: 46, color: RENK.koyuYesil, margin: "8px 0 14px" }}>{g.d}</div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              {[0, 1, 2, 3].map((i) => <span key={i} style={{ width: 46, height: 14, borderRadius: 7, background: i < g.n ? RENK.yesil : "#D9D3C4" }} />)}
            </div>
          </div>
        );
      })}
      <Liste t={t} x={1110} y={580} isaret="onay" boyut={36} genislik={760} ogeler={[
        { bas: K(1, "dropouts"), metin: "No increase in dropouts" },
        { bas: K(1, "side effects"), metin: "No increase in side effects" },
      ]} />
      <Baslik t={t} bas={son} metin="FAIR POINTS" x={1460} y={850} boyut={110} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S21;
