// Sahne 14 — uyarı: ters nedensellik (zayıf kemik → daha çok süt).
import React from "react";
import { Etiket, Kamera, Baslik, RENK, SP, IkonYol, INTER, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCau = K(0, "caution"), tWeak = K(1, "weak bones"), tMore = K(1, "drinking more"), tG = K(1, "guilty"), tNote = K(0, "authors");
  const adim = (metin: string, bas: number, y: number, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1560, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "14px 34px", fontFamily: INTER, fontWeight: 800,
        fontSize: 36, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
    );
  };
  const ok = (bas: number, y: number) => (
    <div style={{ position: "absolute", left: 1530, top: y, opacity: eout(ilerle(t, bas, 0.4)), transform: "rotate(90deg)" }}>
      <IkonYol ad="ok" boyut={60} renk={RENK.altin} kalinlik={7} />
    </div>
  );
  // görsel sola kaydırılır: sağda diyagrama yer açılır
  const z = ilerle(t, 0, s.sure);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, background: "#F1EADB" }} />
      <div style={{ position: "absolute", inset: 0, transform: `translate(${-310 - 10 * z}px, 0) scale(${0.96 + 0.03 * z})`, transformOrigin: "40% 60%",
        maskImage: "linear-gradient(to right, black 82%, transparent 100%)" }}>
        <Kamera gorsel="tam/14" pencere={[0, 0, 1920]}>
          <Etiket t={t} bas={K(0, "pour")} bitis={K(1, "Someone") - 0.3} capa={[760, 560]} konum={[620, 230]} metin="BEFORE YOU POUR" renk={RENK.altin} boyut={32} />
        </Kamera>
      </div>
      <Baslik t={t} bas={tNote} metin="AUTHORS URGED" x={1560} y={160} boyut={54} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tCau} metin="CAUTION" x={1560} y={260} boyut={116} renk={RENK.mercan} hiza="orta" />
      {adim("WEAK BONES FIRST", tWeak, 400, RENK.lacivert)}
      {ok(tMore - 0.1, 490)}
      {adim("MORE MILK", tMore, 565, RENK.altin)}
      {ok(tG - 0.5, 655)}
      {adim("MILK LOOKS GUILTY", tG - 0.3, 730, RENK.mercan)}
    </>
  );
};

export default S14;
