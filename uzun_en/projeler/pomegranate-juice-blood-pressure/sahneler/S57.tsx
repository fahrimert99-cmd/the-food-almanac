// Sahne 57 — bir bardaktaki şeker ve potasyum, sonra kimler önce eczacıya sormalı.
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bitis = K(1, "If you") - 0.1;
  const gruplar = [
    { bas: K(1, "kidney disease"), metin: "KIDNEY DISEASE" },
    { bas: K(1, "blood pressure pills"), metin: "BLOOD PRESSURE PILLS" },
    { bas: K(1, "blood thinners"), metin: "BLOOD THINNERS" },
    { bas: K(1, "statins"), metin: "STATINS" },
  ];
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])} />
      <VurguRozet t={t} bas={K(0, "31 grams")} vurgu="≈31 g" not="sugar in a cup" x={205} y={390} genislik={310} boyut={96} bitis={bitis} />
      <VurguRozet t={t} bas={K(0, "potassium")} vurgu="PLENTY" not="of potassium" x={1725} y={390} genislik={310} boyut={80}
        renk={RENK.koyuYesil} bitis={bitis} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", justifyContent: "center", gap: 22 }}>
        {gruplar.map((g) => {
          const [sc, al] = pop(t, g.bas, 0.45);
          return (
            <div key={g.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`,
              borderRadius: 999, padding: "14px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5,
              color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{g.metin}</div>
          );
        })}
      </div>
      <Baslik t={t} bas={K(1, "ask your")} metin="ASK YOUR PHARMACIST FIRST" x={960} y={916} boyut={60} hiza="orta" renk={RENK.koyuYesil}
        style={{ background: RENK.kagitAcik, borderRadius: 999, padding: "0 34px", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }} />
    </>
  );
};

export default S57;
