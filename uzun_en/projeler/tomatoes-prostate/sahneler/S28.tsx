// Sahne 28 — Avustralya çalışması: 5 gün pişmiş domates, yağlı / yağsız; öncesinde düşük likopen.
import React from "react";
import { Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; y: number; w: number; renk: string; children: React.ReactNode }> = ({ t, bas, x, y, w, renk, children }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `scale(${sc})`, opacity: al, textAlign: "center", padding: "14px 8px",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, fontFamily: INTER, fontWeight: 800, fontSize: 28,
      color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{children}</div>
  );
};

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOnce = K(2, "Beforehand");
  const gun = K(1, "five days");
  const eski = sol(t, tOnce - 0.3);
  const cizelge = (bas: number, y: number, renk: string, etiket: string, etBas: number) => (
    <>
      <div style={{ position: "absolute", left: 60, top: y - 44, opacity: eout(ilerle(t, etBas, 0.4)), fontFamily: INTER, fontWeight: 800,
        fontSize: 26, letterSpacing: 2, color: RENK.lacivert }}>{etiket}</div>
      {[0, 1, 2, 3, 4].map((i) => {
        const [sc, al] = pop(t, bas + i * 0.14, 0.4);
        return <div key={i} style={{ position: "absolute", left: 60 + i * 84, top: y, width: 68, height: 68, borderRadius: 14, background: renk,
          transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
          fontFamily: INTER, fontWeight: 800, fontSize: 28 }}>{i + 1}</div>;
      })}
    </>
  );
  return (
    <>
      {/* görsel küçültülüp sağa alınır (soldaki çizelgeye yer); kenarlar kâğıda yumuşatılır */}
      <Kamera gorsel="tam/28" sinirla={false} pencere={kameraYolu(t, s.sure, [-500, -60, 2300], [-450, -30, 2230])}>
        <div style={{ position: "absolute", inset: 0, boxShadow: `inset 0 0 60px 50px ${RENK.kagit}` }} />
        <Etiket t={t} bas={K(1, "cooked diced")} bitis={tOnce - 0.3} capa={[770, 520]} konum={[720, 270]} metin="COOKED TOMATOES" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(1, "olive oil")} bitis={tOnce - 0.3} capa={[1330, 560]} konum={[1620, 300]} metin="OLIVE OIL" renk={RENK.altin} boyut={30} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Kutu t={t} bas={K(1, "23 healthy")} x={60} y={180} w={420} renk={RENK.lacivert}>23 HEALTHY ADULTS</Kutu>
      <div style={{ opacity: eski }}>
        {cizelge(gun, 390, RENK.koyuYesil, "COOKED TOMATOES, 5 DAYS", gun)}
        <Kutu t={t} bas={K(1, "some with")} x={60} y={540} w={420} renk={RENK.altin}>SOME WITH OLIVE OIL</Kutu>
        <Kutu t={t} bas={K(1, "some without")} x={60} y={660} w={420} renk={RENK.gri}>SOME WITHOUT</Kutu>
      </div>
      {t >= tOnce - 0.1 && (
        <>
          {cizelge(tOnce + 0.4, 390, RENK.gri, "BEFOREHAND, 5 DAYS", tOnce)}
          <Kutu t={t} bas={K(2, "very little")} x={60} y={540} w={420} renk={RENK.mercan}>VERY LITTLE LYCOPENE</Kutu>
        </>
      )}
    </>
  );
};

export default S28;
