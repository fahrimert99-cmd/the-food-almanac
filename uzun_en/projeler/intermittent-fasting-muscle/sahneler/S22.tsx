// Sahne 22 — ayrıntılı test edilen alt grup: kol ve bacaklarda yağsız kütle.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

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

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])}>
        <Yama x={731} y={529} w={70} h={46} renk="#6f6d69" />
        <Etiket t={t} bas={K(1, "raised a flag")} capa={[520, 360]} konum={[250, 220]} metin="A FLAG" renk={RENK.mercan} />
      </Kamera>
      <Cip t={t} bas={K(0, "50")} x={1440} y={200} metin="50 HAD DETAILED TESTING" />
      <VurguRozet t={t} bas={K(0, "one pound")} vurgu="≈ 1 LB" not="more lean mass lost from arms and legs" x={1440} y={290} genislik={600}
        renk={RENK.mercan} boyut={120} />
      <Cip t={t} bas={K(1, "small subset")} x={1440} y={590} metin="SMALL SUBSET" />
      <BaslikBlok t={t} bas={K(1, "raised")} satirlar={s.meta.baslik?.satirlar ?? []} x={1440} y={720} boyut={104} hiza="orta" />
    </>
  );
};

export default S22;
