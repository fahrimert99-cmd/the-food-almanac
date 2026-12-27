// Sahne 16 — tahtada pastırma, salam ve biftek: işlenmiş ette sinyal daha net.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// sağdaki iki çubuk: sayı yok, yalnızca "daha büyük / daha küçük"
const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tI = K(1, "processed meat"), tF = K(1, "fresh meat"), tD = K(1, "clearer");
  const a = eout(ilerle(t, tD, 0.5));
  const satir = (ad: string, w: number, renk: string, bas: number, y: number) => {
    const p = eout(ilerle(t, bas, 0.8));
    return (
      <div style={{ position: "absolute", left: 1240, top: y, opacity: eout(ilerle(t, bas, 0.4)) }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert, marginBottom: 10 }}>{ad}</div>
        <div style={{ width: w * p, height: 46, borderRadius: 10, background: renk }} />
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 20, 1860], [40, 50, 1760])}>
        <Etiket t={t} bas={tI} metin="PROCESSED" capa={[300, 660]} konum={[300, 900]} renk={RENK.mercan} />
        <Etiket t={t} bas={tF} metin="FRESH MEAT" capa={[640, 340]} konum={[640, 170]} renk={RENK.yesil} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={1000} opak={1} />
      <BaslikBlok t={t} bas={K(0, "one pattern")} satirlar={["THE CLEARER", "SIGNAL"]} x={1240} y={220} boyut={96} />
      <div style={{ position: "absolute", left: 1240, top: 420, opacity: a, fontFamily: INTER, fontWeight: 700, fontSize: 28, color: RENK.gri }}>
        warning sign for the heart
      </div>
      {satir("PROCESSED MEAT", 560, RENK.mercan, tI, 480)}
      {satir("FRESH MEAT", 260, RENK.yesil, tF, 610)}
      <div style={{ position: "absolute", left: 1240, top: 718, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: RENK.gri }}>
        ILLUSTRATIVE
      </div>
      <div style={{ position: "absolute", left: 1240, top: 790, opacity: eout(ilerle(t, K(2, "replaces the meat"), 0.5)),
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "14px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert, whiteSpace: "nowrap" }}>
        LATER: WHAT REPLACES IT
      </div>
    </>
  );
};

export default S16;
