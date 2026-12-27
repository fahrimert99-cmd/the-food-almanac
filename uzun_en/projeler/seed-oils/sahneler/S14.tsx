// Sahne 14 — 2017 analizi: 30 deneme, 1.377 kişi, tek çekince.
import React from "react";
import { Baslik, INTER, IkonYol, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sa, aa] = pop(t, K(0, "same overall"), 0.55);
  const [sk, ak] = pop(t, K(1, "one caveat"), 0.55);
  const satir = (bas: number, metin: string, renk: string, boyut: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return <div style={{ fontSize: boyut, color: renk, opacity: al, transform: `scale(${sc})`, marginTop: 14, whiteSpace: "nowrap" }}>{metin}</div>;
  };
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [30, 40, 1820], [0, 0, 1920])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2017")} />}
      <Baslik t={t} bas={K(0, "larger")} metin="A LARGER ANALYSIS" x={1430} y={135} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={6} />
      <Baslik t={t} bas={K(0, "30")} metin={b.satirlar[0]} x={1430} y={235} boyut={112} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "1,377")} metin={b.satirlar[1]} x={1430} y={365} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 1430, top: 448, transform: `translateX(-50%) scale(${sa})`, opacity: aa, display: "flex",
        alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 999,
        padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>
        <IkonYol ad="onay" boyut={40} renk={RENK.yesil} />SAME OVERALL ANSWER
      </div>
      <div style={{ position: "absolute", left: 1090, top: 575, width: 680, height: 290, boxSizing: "border-box", opacity: ak,
        transform: `scale(${sk})`, background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 28, padding: "22px 30px",
        textAlign: "center", fontFamily: INTER, fontWeight: 800, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontSize: 26, letterSpacing: 6, color: RENK.altin }}>ONE CAVEAT</div>
        {satir(K(1, "very large"), "VERY LARGE INCREASES", RENK.lacivert, 40)}
        {satir(K(1, "might nudge"), "MIGHT NUDGE CRP UP ↑", RENK.mercan, 40)}
        {satir(K(1, "not firm"), "SIGNAL NOT FIRM", RENK.gri, 34)}
      </div>
    </>
  );
};

export default S14;
