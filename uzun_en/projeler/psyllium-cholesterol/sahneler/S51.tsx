// Sahne 51 — resmi ilaç bilgisinde adı geçen ilaçlar.
import React from "react";
import { BaslikBlok, Etiket, INTER, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const ILACLAR = [
  { ifade: "lithium", ad: "Lithium", ne: "" },
  { ifade: "carbamazepine", ad: "Carbamazepine", ne: "for seizures" },
  { ifade: "digoxin", ad: "Digoxin", ne: "for the heart" },
  { ifade: "metformin", ad: "Metformin", ne: "for diabetes" },
];

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "drug information")} capa={[840, 640]} konum={[760, 200]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.35} satirlar={m.baslik!.satirlar} x={1200} y={200} boyut={84} />
      {ILACLAR.map((o, i) => {
        const bas = K(0, o.ifade);
        const p = eout(ilerle(t, bas, 0.45));
        if (p <= 0) return null;
        return (
          <div key={o.ad} style={{ position: "absolute", left: 1200, top: 380 + i * 112, width: 640, height: 92, opacity: p,
            transform: `translateX(${(1 - p) * 40}px)`, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 22,
            display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", boxSizing: "border-box",
            fontFamily: INTER, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
            <span style={{ fontWeight: 800, fontSize: 38, color: RENK.murekkep }}>{o.ad}</span>
            <span style={{ fontWeight: 600, fontSize: 28, color: RENK.koyuYesil }}>{o.ne}</span>
          </div>
        );
      })}
      {(() => {
        const [sc, al] = pop(t, K(1, "list"), 0.5);
        return (
          <div style={{ position: "absolute", left: 1520, top: 872, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: RENK.mercan, color: "#fff", borderRadius: 999, padding: "10px 30px",
            fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>NOT A COMPLETE LIST</div>
        );
      })()}
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "government")} />}
    </>
  );
};

export default S51;
