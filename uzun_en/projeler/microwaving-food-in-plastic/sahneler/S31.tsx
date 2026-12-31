// Sahne 31 — sonuç: mikrodalganız hakkında hüküm değil, daha çok araştırma gerektiriyor.
import React from "react";
import { ANTON, Etiket, Hap, INTER, IkonYol, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tMik = K(0, "microwave"), tHasta = K(1, "patients"), tAtar = K(1, "artery disease"), tHalk = K(1, "general public");
  const tArast = K(2, "more research"), tHukum = K(2, "not a verdict");
  const tSon = c[2].bas - 0.2;
  const [sH, aH] = pop(t, tHalk, 0.5);
  const satir = (bas: number, y: number, renk: string, ikon: "onay" | "carpi", metin: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return al <= 0 ? null : (
      <div style={{ position: "absolute", left: 1330, top: y, width: 530, transform: `scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 18, background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, padding: "20px 22px",
        boxSizing: "border-box", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <span style={{ width: 62, height: 62, flex: "none", borderRadius: "50%", background: renk, display: "flex", alignItems: "center",
          justifyContent: "center" }}><IkonYol ad={ikon} boyut={38} renk="#fff" /></span>
        <span style={{ fontFamily: ANTON, fontSize: 46, lineHeight: 1.15, color: RENK.lacivert }}>{metin}</span>
      </div>
    );
  };
  const p1 = eout(ilerle(t, tHasta, 0.5)) * sol(t, tSon);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [20, 0, 1800], [60, 20, 1730])}>
        {/* sahte logo ve panel yazıları örtülür */}
        <div style={{ position: "absolute", left: 852, top: 688, width: 70, height: 32, background: "#F0EDDC", borderRadius: 10, filter: "blur(2px)" }} />
        <div style={{ position: "absolute", left: 1130, top: 431, width: 92, height: 32, background: "#F1EEDF", borderRadius: 8, filter: "blur(2px)" }} />
        <Etiket t={t} bas={tMik} bitis={tSon} capa={[760, 300]} konum={[760, 110]} metin="YOUR MICROWAVE?" renk={RENK.altin} />
      </Kamera>
      {p1 > 0 && (
        <div style={{ position: "absolute", left: 1330, top: 130, width: 530, opacity: p1, background: RENK.kagitAcik,
          border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "18px 26px 22px", boxSizing: "border-box",
          transform: `translateY(${(1 - eout(ilerle(t, tHasta, 0.5))) * 16}px)` }}>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.altin }}>WHO WAS STUDIED</div>
          <div style={{ fontFamily: ANTON, fontSize: 50, lineHeight: 1.25, color: RENK.lacivert }}>SURGERY PATIENTS</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.mercan, opacity: eout(ilerle(t, tAtar, 0.4)) }}>
            with significant artery disease
          </div>
        </div>
      )}
      <div style={{ position: "absolute", left: 1595, top: 390, transform: `translate(-50%, -50%) scale(${sH})`, opacity: aH * sol(t, tSon) }}>
        <Hap metin="NOT THE GENERAL PUBLIC" renk={RENK.mercan} boyut={26} />
      </div>
      {satir(tArast, 140, RENK.yesil, "onay", "MORE RESEARCH")}
      {satir(tHukum, 290, RENK.mercan, "carpi", "NOT A VERDICT")}
    </>
  );
};

export default S31;
