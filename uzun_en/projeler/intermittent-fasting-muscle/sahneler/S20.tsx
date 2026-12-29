// Sahne 20 — kavrama gücü ve pilot çalışma uyarısı.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Görseldeki sahte yazıyı örten yama (görsel koordinatı)
const Yama = ({ x, y, w, h, renk }: { x: number; y: number; w: number; h: number; renk: string }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%",
    background: `radial-gradient(closest-side, ${renk} 72%, ${renk}00 100%)` }} />
);

// Ortalanmış hap: x,y = merkez
const Cip = ({ t, bas, x, y, metin, renk = RENK.altin, boyut = 30 }: { t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [55, 30, 1810])}>
        <Yama x={1445} y={408} w={130} h={42} renk="#f0efe3" />
        <Etiket t={t} bas={K(0, "Grip strength")} capa={[468, 370]} konum={[260, 210]} metin="GRIP STRENGTH" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "barely")} satirlar={["BARELY MOVED"]} x={1230} y={120} boyut={96} hiza="orta" />
      <Cip t={t} bas={K(1, "pilot")} x={520} y={910} metin="PILOT STUDY" />
      <Cip t={t} bas={K(1, "not designed")} x={960} y={910} metin="NOT PROOF" renk={RENK.mercan} />
      <Cip t={t} bas={K(1, "early clues")} x={1400} y={910} metin="EARLY CLUES" renk={RENK.yesil} />
    </>
  );
};

export default S20;
