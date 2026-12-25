import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Sahne 45 — ipucu 1: sade al, meyve ve tarçınla kendin tatlandır; yarı yarıya karıştır.
const Ipucu: React.FC<{ t: number; bas: number; no: number }> = ({ t, bas, no }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: 56, top: 44, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center",
      gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "8px 8px 8px 28px", color: "#fff", fontFamily: INTER,
      fontWeight: 800, fontSize: 28, letterSpacing: 3 }}>
      TIP
      <span style={{ width: 52, height: 52, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 32, letterSpacing: 0 }}>{no}</span>
    </div>
  );
};

const Pul: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 32,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER,
      fontWeight: 800, fontSize: boyut, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYari = K(2, "half and half");
  const [sc, al] = pop(t, tYari, 0.5);
  // sade payı: yarıdan sadeye doğru kayar (temsili)
  const pay = 0.5 + 0.28 * einout(ilerle(t, K(3, "toward plain"), 1.6));
  const R = 70, C = 2 * Math.PI * R;
  const bitis = K(2, "If plain") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "plain")} capa={[760, 420]} konum={[300, 300]} metin="PLAIN" renk={RENK.lacivert} boyut={34} bitis={bitis} />
        <Etiket t={t} bas={K(1, "berries")} capa={[1270, 900]} konum={[1750, 830]} metin="BERRIES" renk={RENK.koyuYesil} bitis={bitis} />
        <Etiket t={t} bas={K(1, "sliced peach")} capa={[1560, 650]} konum={[1690, 360]} metin="SLICED PEACH" renk={RENK.koyuYesil} bitis={bitis} />
        <Etiket t={t} bas={K(1, "cinnamon")} capa={[520, 880]} konum={[190, 560]} metin="CINNAMON" renk={RENK.koyuYesil} bitis={bitis} />
      </Kamera>
      <Ipucu t={t} bas={0.05} no={1} />
      {t < tYari && <Pul t={t} bas={K(2, "too sharp")} x={260} y={220} metin="TOO SHARP?" />}
      <div style={{ position: "absolute", left: 260, top: 160, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <svg width={220} height={220} viewBox="-110 -110 220 220">
          <circle r={R} fill="none" stroke={RENK.altin} strokeWidth={50} />
          <circle r={R} fill="none" stroke={RENK.koyuYesil} strokeWidth={50} strokeDasharray={`${C * pay} ${C}`} transform="rotate(-90)" />
          <circle r={R - 26} fill={RENK.kagitAcik} />
        </svg>
      </div>
      <Pul t={t} bas={tYari + 0.1} x={260} y={400} metin="PLAIN" renk={RENK.koyuYesil} />
      <Pul t={t} bas={K(2, "flavored cup")} x={260} y={484} metin="FLAVORED" renk={RENK.altin} />
      <Pul t={t} bas={K(3, "toward plain")} x={1660} y={150} metin="SHIFT TOWARD PLAIN" renk={RENK.koyuYesil} />
    </>
  );
};

export default S45;
