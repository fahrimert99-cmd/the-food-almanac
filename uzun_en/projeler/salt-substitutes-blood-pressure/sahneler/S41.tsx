// Sahne 41 — önce sor: diyabet, kalp yetmezliği, potasyum sınırı; kılavuz desteği ve istisnaları.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string; bitis?: number }> = ({ t, bas, metin, x, y, renk, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `scale(${sc})`, transformOrigin: "0% 50%", background: RENK.kagitAcik,
      border: `4px solid ${renk}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.murekkep,
      whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = s.cumleler[1].bas - 0.15;
  const tDes = K(1, "supports");
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        {/* görseldeki başıboş yatay çizgiyi örten kâğıt şeridi */}
        <div style={{ position: "absolute", left: 300, top: 341, width: 1096, height: 22,
          background: `linear-gradient(to bottom, ${kagit(0)} 0%, ${kagit(1)} 30%, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(1, "substitutes")} capa={[1500, 470]} konum={[1640, 760]} metin="SUBSTITUTES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "ask")} bitis={gecis} metin="ASK FIRST IF…" x={80} y={180} boyut={96} renk={RENK.koyuYesil} />
      <Cip t={t} bas={K(0, "diabetes")} bitis={gecis} metin="DIABETES" x={80} y={262} renk={RENK.mercan} />
      <Cip t={t} bas={K(0, "heart failure")} bitis={gecis} metin="HEART FAILURE" x={335} y={262} renk={RENK.mercan} />
      <Cip t={t} bas={K(0, "told to limit")} bitis={gecis} metin="TOLD TO LIMIT POTASSIUM" x={672} y={262} renk={RENK.mercan} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(1, "2025")} />
      <Baslik t={t} bas={tDes} metin="SUPPORTED…" x={80} y={172} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 80, top: 232, opacity: eout(ilerle(t, K(1, "not automatically"), 0.5)),
        fontFamily: ANTON, fontSize: 40, color: RENK.mercan, letterSpacing: 1 }}>NOT AUTOMATICALLY FOR:</div>
      <Cip t={t} bas={K(1, "kidney disease")} metin="KIDNEY DISEASE" x={80} y={298} renk={RENK.mercan} />
      <Cip t={t} bas={K(1, "potassium retaining")} metin="POTASSIUM-RETAINING DRUGS" x={440} y={298} renk={RENK.mercan} />
    </>
  );
};

export default S41;
