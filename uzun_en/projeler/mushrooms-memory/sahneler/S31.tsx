// Sahne 31 — ikinci Japon denemesi: üç testten biri.
import React from "react";
import { Baslik, Etiket, INTER, RENK, SP, Kamera, KaynakEtiketi, kameraYolu, kelimeZamani, pop, sol, Ikon } from "../kutuphane";

const Rozet: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; dolu?: boolean; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.lacivert, dolu = false, boyut = 32, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: a,
      background: dolu ? renk : RENK.kagitAcik, color: dolu ? "#fff" : RENK.murekkep, border: `3px solid ${renk}`, borderRadius: 999,
      padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: boyut, letterSpacing: 1.5, whiteSpace: "nowrap",
      boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTek = K(1, "Only one"), tIyi = K(1, "improved"), tPla = K(1, "placebo group");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [30, 60, 1800])} />
      <Rozet t={t} bas={K(0, "second Japanese")} bitis={tTek - 0.1} x={1240} y={220} metin="JAPAN · TRIAL 2" renk={RENK.altin} dolu boyut={38} />
      <Baslik t={t} bas={K(0, "30 healthy")} bitis={tTek - 0.1} metin="ABOUT 30" x={1240} y={390} boyut={130} renk={RENK.koyuYesil} />
      <Rozet t={t} bas={K(0, "healthy")} bitis={tTek - 0.1} x={1240} y={495} metin="HEALTHY ADULTS OVER 50" />
      <Rozet t={t} bas={K(0, "12 weeks")} bitis={tTek - 0.1} x={1240} y={590} metin="12 WEEKS" />
      <Baslik renk={RENK.lacivert} t={t} bas={tTek} metin={s.meta.baslik!.satirlar.join(" ")} x={1500} y={240} boyut={120} hiza="orta" />
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <Ikon t={t} bas={tTek + 0.15 + i * 0.15} bitis={i === 0 ? tIyi : 1e9} ad="soru" x={1320 + i * 180} y={440} boyut={130} zemin={RENK.gri} />
          {i === 0 && <Ikon t={t} bas={tIyi} ad="onay" x={1320} y={440} boyut={130} />}
        </React.Fragment>
      ))}
      <Rozet t={t} bas={tIyi} x={1200} y={550} metin="IMPROVED WITH LION'S MANE" renk={RENK.yesil} boyut={30} />
      <Rozet t={t} bas={tPla} x={1200} y={690} metin="PLACEBO GROUP" renk={RENK.mercan} dolu boyut={38} />
      <Baslik t={t} bas={K(1, "gained")} metin="GAINED ON IT TOO" x={1200} y={840} boyut={74} renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S31;
