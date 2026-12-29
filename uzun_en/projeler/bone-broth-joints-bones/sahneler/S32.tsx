// Sahne 32 — kemikler kurşun da biriktirebilir; 2013 küçük çalışma.
import React from "react";
import { Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const PARCA = [
  { ifade: "bones", metin: "BONES" },
  { ifade: "meat", metin: "MEAT" },
  { ifade: "skin and cartilage", metin: "SKIN & CARTILAGE" },
];

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 40, 1780])}>
        <Etiket t={t} bas={K(0, "store lead")} bitis={c[1].bas} capa={[1300, 910]} konum={[1710, 620]} metin="CAN STORE LEAD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "chicken broths")} capa={[1190, 440]} konum={[1650, 370]} metin="CHICKEN BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "tap water")} capa={[780, 800]} konum={[260, 640]} metin="TAP WATER" renk={RENK.yesil} />
      </Kamera>
      {/* kaynak hapı sağda: sol üstte musluk kolu var */}
      {s.meta.etiket && (
        <div style={{ position: "absolute", right: 60, top: 120, opacity: eout(ilerle(t, K(1, "2013"), 0.5)), display: "flex",
          alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "12px 28px 12px 20px", color: "#fff",
          fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>
          <span style={{ width: 14, height: 14, borderRadius: "50%", background: RENK.altin }} />
          {s.meta.etiket}
        </div>
      )}
      <div style={{ position: "absolute", left: 820, top: 220, display: "flex", gap: 18 }}>
        {PARCA.map((p, i) => {
          const [sc, al] = pop(t, K(2, p.ifade), 0.5);
          return (
            <div key={p.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999,
              padding: "10px 26px 10px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep,
              boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <span style={{ width: 40, height: 40, borderRadius: "50%", background: RENK.altin, color: "#fff", display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: 22 }}>{i + 1}</span>
              {p.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S32;
