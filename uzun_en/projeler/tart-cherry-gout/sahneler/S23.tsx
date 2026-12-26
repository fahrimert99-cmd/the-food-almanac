// Sahne 23 — deneme düzeni: Yeni Zelanda, 50 kişi, plasebo / konsantre, günde iki kez, 28 gün.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; w: number; renk: string; dolu?: boolean }> = ({
  t, bas, metin, x, y, w, renk, dolu,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transform: `scale(${sc})`, opacity: al, textAlign: "center",
      background: dolu ? renk : RENK.kagitAcik, color: dolu ? "#fff" : RENK.murekkep, border: `4px solid ${renk}`, borderRadius: 22,
      padding: "18px 0", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5,
      boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{metin}</div>
  );
};

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 24, 1810])}>
        <Etiket t={t} bas={K(0, "tart cherry concentrate")} capa={[640, 450]} konum={[600, 280]} metin="TART CHERRY CONCENTRATE" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Kutu t={t} bas={K(0, "New Zealand")} metin="NEW ZEALAND" x={1520} y={150} w={340} renk={RENK.lacivert} dolu />
      <Baslik t={t} bas={K(0, "50 people")} metin="50 PEOPLE" x={1520} y={330} boyut={112} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "28 days")} metin="28 DAYS" x={1520} y={462} boyut={112} hiza="orta" renk={RENK.koyuYesil} />
      <Kutu t={t} bas={K(0, "placebo")} metin="PLACEBO" x={1335} y={580} w={300} renk={RENK.gri} />
      <Kutu t={t} bas={K(0, "tart cherry concentrate")} metin="CONCENTRATE" x={1695} y={580} w={330} renk={RENK.mercan} />
      <Kutu t={t} bas={K(0, "randomly")} metin="RANDOMLY ASSIGNED" x={1520} y={710} w={420} renk={RENK.altin} />
      <Kutu t={t} bas={K(0, "twice a day")} metin="TWICE A DAY" x={1520} y={830} w={340} renk={RENK.yesil} />
    </>
  );
};

export default S23;
