// Sahne 29 — pişirme yöntemi: yüksek ısı daha çok kimyasal üretir; kanser riski için veri yetersiz.
import React from "react";
import { Baslik, Etiket, INTER, Ikon, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Zamanlı hap etiketi (x, y = merkez).
const ZHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string; boyut: number }> = ({
  t, bas, x, y, metin, renk, boyut,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, background: RENK.kagitAcik,
      border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800, fontSize: boyut,
      letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYontem = K(0, "cooking method"), tIsi = K(0, "high heat"), tCok = K(0, "more of these"), tVeri = K(0, "enough data"),
    tSoru = K(0, "whether the way"), tRisk = K(0, "cancer risk");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <Etiket t={t} bas={tIsi} capa={[620, 360]} konum={[850, 120]} metin="HIGH HEAT" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={tCok} capa={[380, 640]} konum={[360, 905]} metin="MORE OF THESE CHEMICALS" renk={RENK.mercan} boyut={28} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tYontem} metin="COOKING" x={70} y={180} boyut={80} renk={RENK.lacivert} />
      <Baslik t={t} bas={tYontem + 0.18} metin="METHOD" x={70} y={270} boyut={80} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tVeri} ad="soru" zemin={RENK.altin} x={1640} y={175} boyut={110} />
      <ZHap t={t} bas={tVeri + 0.15} x={1640} y={275} metin="NOT ENOUGH DATA" renk={RENK.altin} boyut={32} />
      <ZHap t={t} bas={tSoru} x={1400} y={820} metin="DOES COOKING METHOD" renk={RENK.lacivert} boyut={30} />
      <ZHap t={t} bas={tRisk} x={1400} y={900} metin="CHANGE CANCER RISK?" renk={RENK.lacivert} boyut={30} />
    </>
  );
};

export default S29;
