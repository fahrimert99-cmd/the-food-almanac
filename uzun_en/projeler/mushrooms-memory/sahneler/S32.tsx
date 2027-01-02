// Sahne 32 — genç yetişkinler: tek görevde hız, bir ay sonra çoğunlukla düz.
import React from "react";
import { Baslik, Etiket, INTER, RENK, SP, Kamera, KaynakEtiketi, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAy = K(1, "other results");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [40, 25, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "one dose")} capa={[420, 715]} konum={[190, 620]} renk={RENK.koyuYesil} metin="ONE DOSE" />
        <Etiket t={t} bas={K(0, "tested")} capa={[1470, 270]} konum={[1720, 180]} renk={RENK.koyuYesil} metin="LION'S MANE" />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "Younger")} bitis={K(1, "41") - 0.1} metin="YOUNGER PEOPLE TOO" x={80} y={180} boyut={82} />
      <Baslik t={t} bas={K(1, "41")} bitis={tAy - 0.1} metin="41 ADULTS" x={80} y={180} boyut={110} renk={RENK.koyuYesil} />
      <Rozet t={t} bas={K(1, "aged 18")} bitis={tAy - 0.1} x={80} y={265} metin="AGED 18 TO 45" />
      <Rozet t={t} bas={K(1, "sped up")} bitis={tAy - 0.1} x={80} y={360} metin="ONE TASK: FASTER" renk={RENK.yesil} dolu />
      <Rozet t={t} bas={K(1, "after a month")} x={80} y={135} metin="AFTER A MONTH" renk={RENK.altin} dolu boyut={36} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(1, "mostly flat")} metin="MOSTLY FLAT" x={80} y={290} boyut={100} />
      <Baslik t={t} bas={K(1, "or even")} metin="OR UNFAVORABLE" x={80} y={410} boyut={76} renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} y={895} />}
    </>
  );
};

export default S32;
