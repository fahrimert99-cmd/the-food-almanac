// Sahne 14 — yaşlı yetişkinlerin %20–30'u vücut suyu açısından eksik.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const haplar = [
    { bas: K(1, "linked"), metin: "LINKED WITH WORSE HEALTH", renk: RENK.altin, x: 520 },
    { bas: K(1, "doesn't prove"), metin: "NOT PROOF OF CAUSE", renk: RENK.mercan, x: 1250 },
  ];
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "research review")} metin={b.satirlar[0]} x={120} y={250} boyut={120} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "20")} vurgu={b.vurgu!} not={b.not} x={1420} y={140} genislik={520} boyut={130} />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 850, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${h.renk}`, borderRadius: 999, padding: "14px 34px",
            fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{h.metin}</div>
        );
      })}
    </>
  );
};

export default S14;
