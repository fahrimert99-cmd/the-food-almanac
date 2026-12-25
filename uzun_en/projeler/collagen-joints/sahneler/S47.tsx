// Sahne 47 — adım 1: önce doktora/eczacıya danış.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop, INTER } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "doctor")} capa={[500, 620]} konum={[210, 420]} metin="ASK FIRST" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "collagen")} capa={[1310, 620]} konum={[1700, 420]} metin="COLLAGEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "adds")} capa={[1380, 640]} konum={[1660, 580]} metin="ADDS PROTEIN" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={0} metin="STEP 1" x={1140} y={90} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "doctor")} metin="DOCTOR OR PHARMACIST" x={1140} y={185} boyut={60} hiza="orta" renk={RENK.lacivert} />
      {/* iki koşul yan yana (ok yok: sıra değil) */}
      <div style={{ position: "absolute", left: 960, top: 895, transform: "translate(-50%, -50%)", display: "flex", gap: 24 }}>
        {[{ bas: K(2, "kidney"), metin: "KIDNEY DISEASE?" }, { bas: K(2, "limit"), metin: "PROTEIN LIMIT?" }].map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 36, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{o.metin}</div>
          );
        })}
      </div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(2, "kidney")} />
    </>
  );
};

export default S47;
