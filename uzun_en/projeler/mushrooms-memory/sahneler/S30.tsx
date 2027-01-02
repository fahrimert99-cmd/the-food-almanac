// Sahne 30 — kısa test puanı günlük yaşamla aynı şey değil.
import React from "react";
import { Baslik, Etiket, INTER, RENK, SP, Kamera, KaynakEtiketi, kameraYolu, kelimeZamani, pop, sol, eout, ilerle } from "../kutuphane";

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

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYok = K(2, "could not tell");
  const pRenk = eout(ilerle(t, tYok, 0.6));
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1840])}>
        {/* takvimdeki anlamsız harfler kâğıt tonuyla örtülür */}
        <div style={{ position: "absolute", left: 1180, top: 190, width: 500, height: 40, borderRadius: 14, background: "#F6F1E2", filter: "blur(3px)" }} />
        <Etiket t={t} bas={K(1, "staying independent")} capa={[1230, 860]} konum={[1010, 910]} renk={RENK.koyuYesil} metin="STAYING INDEPENDENT" />
        <Etiket t={t} bas={K(1, "remembering")} capa={[560, 640]} konum={[270, 420]} renk={RENK.koyuYesil} metin="YOUR MEDICINES" />
        <Etiket t={t} bas={K(1, "avoiding dementia")} capa={[1440, 420]} konum={[1580, 640]} renk={RENK.koyuYesil} metin="DEMENTIA, YEARS LATER" />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "measured")} bitis={K(1, "higher score") - 0.1} metin="WHAT WAS MEASURED?" x={80} y={170} boyut={80} />
      <Rozet t={t} bas={K(1, "higher score")} x={80} y={140} metin="A BRIEF TEST SCORE" renk={RENK.altin} dolu boyut={38} />
      <Baslik t={t} bas={K(1, "not the same")} metin="IS NOT THE SAME AS" x={86} y={250} boyut={44} renk={RENK.mercan} />
      {pRenk > 0 && (
        <div style={{ position: "absolute", left: 720, top: 50, transform: `translate(-50%, 0) scale(${0.9 + 0.1 * pRenk})`, opacity: pRenk,
          background: RENK.mercan, color: "#fff", borderRadius: 16, padding: "14px 34px", fontFamily: INTER, fontWeight: 800,
          fontSize: 38, letterSpacing: 2, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>THAT TRIAL COULD NOT TELL</div>
      )}
    </>
  );
};

export default S30;
