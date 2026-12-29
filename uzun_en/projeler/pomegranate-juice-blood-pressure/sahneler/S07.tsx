// Sahne 7 — birim: mmHg = "puan"; evdeki cihazın iki ana sayısı.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEv = K(2, "at home") - 0.25;
  const [sc, al] = pop(t, K(2, "at home"), 0.55);
  const satir = (metin: string, bas: number, renk: string) => {
    const [ss, sa] = pop(t, bas, 0.5);
    return (
      <div style={{ margin: "18px 40px 0", padding: "14px 0", borderRadius: 18, border: `4px solid ${renk}`, fontFamily: ANTON,
        fontSize: 72, color: renk, opacity: sa, transform: `scale(${ss})` }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        {/* kadrandaki sahte yazı: ibrenin iki yanı kadran rengiyle örtülür */}
        {[[716, 297], [764, 297]].map(([x, y]) => (
          <div key={x} style={{ position: "absolute", left: x - 27, top: y - 21, width: 54, height: 42,
            background: "radial-gradient(ellipse 50% 50% at 50% 50%, #F3EFE3 0%, #F3EFE3 72%, rgba(243,239,227,0) 100%)" }} />
        ))}
        <Etiket t={t} bas={K(0, "readings")} capa={[610, 340]} konum={[300, 340]} metin="PRESSURE GAUGE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "millimeters")} bitis={tEv} metin="mmHg" x={1380} y={270} boyut={170} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "mercury")} bitis={tEv} metin="millimeters of mercury" x={1380} y={400} boyut={40} hiza="orta" font="inter" renk={RENK.gri} />
      <Baslik t={t} bas={K(1, "points")} bitis={tEv} metin="= POINTS" x={1380} y={535} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 1150, top: 130, width: 520, height: 470, opacity: al, transform: `scale(${sc})`,
          background: "#FCF8EC", border: `5px solid ${RENK.lacivert}`, borderRadius: 36, textAlign: "center",
          boxShadow: "0 12px 30px rgba(48,40,34,0.2)" }}>
          <div style={{ marginTop: 28, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: RENK.lacivert }}>AT HOME</div>
          {satir("TOP", K(2, "two main"), RENK.mercan)}
          {satir("BOTTOM", K(2, "numbers"), RENK.yesil)}
        </div>
      )}
    </>
  );
};

export default S07;
