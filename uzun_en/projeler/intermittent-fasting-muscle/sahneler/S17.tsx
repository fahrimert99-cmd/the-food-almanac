// Sahne 17 — yeme penceresi grubunun sonucu: kilo ve yağsız doku.
import React from "react";
import { Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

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

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYagsiz = K(1, "lean tissue");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Yama x={890} y={397} w={120} h={46} renk="#f1f0e8" />
        <Etiket t={t} bas={K(0, "eating window")} bitis={K(0, "two pounds") - 0.1} capa={[985, 650]} konum={[960, 200]} metin="EATING WINDOW GROUP" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "two pounds")} vurgu="≈ 2 LB" not="average weight lost" x={330} y={180} genislik={420} renk={RENK.yesil} />
      <Cip t={t} bas={K(0, "no weight loss")} x={960} y={190} metin="RANGE INCLUDED NO LOSS" renk={RENK.mercan} />
      <VurguRozet t={t} bas={tYagsiz} vurgu="1+ LB" not="lean tissue, on a body scan" x={1600} y={180} genislik={440} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
    </>
  );
};

export default S17;
