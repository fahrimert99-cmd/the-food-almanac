// Sahne 32 — marinat deneyi: malzemeler söylendikçe sayılır, sonra ızgara süresi.
import React from "react";
import { Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const MALZEME = ["brown sugar", "olive oil", "cider vinegar", "garlic", "mustard", "lemon juice", "salt"];

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIzgara = K(0, "then grilled");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 45, 1780])}>
        <Etiket t={t} bas={K(0, "chicken breasts")} metin="CHICKEN BREASTS" capa={[640, 620]} konum={[330, 460]} renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "brown sugar")} bitis={tIzgara} metin="MARINADE" capa={[1180, 420]} konum={[1000, 200]} renk={RENK.koyuYesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 40, right: 40, top: 872, display: "flex", justifyContent: "center", gap: 12 }}>
        {MALZEME.map((m) => {
          const [sc, al] = pop(t, K(0, m), 0.45);
          return (
            <div key={m} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`,
              borderRadius: 999, padding: "8px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 25, color: RENK.murekkep,
              whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{m.toUpperCase()}</div>
          );
        })}
      </div>
      <VurguRozet t={t} bas={K(0, "up to 40")} vurgu="40 MIN" not="grilled for up to" x={270} y={130} genislik={360} />
    </>
  );
};

export default S32;
