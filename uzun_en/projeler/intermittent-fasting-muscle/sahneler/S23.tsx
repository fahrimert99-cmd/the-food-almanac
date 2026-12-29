// Sahne 23 — hareketsiz yetişkinlerde 8 haftalık deneme.
import React from "react";
import { INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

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

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [0, 0, 1920])} />
      <Cip t={t} bas={K(0, "56")} x={240} y={320} metin="56 ADULTS" boyut={32} />
      <Cip t={t} bas={K(0, "inactive")} x={240} y={420} metin="INACTIVE" boyut={32} />
      <Cip t={t} bas={K(0, "average age")} x={240} y={520} metin="AVERAGE AGE ≈ 58" boyut={28} />
      <Cip t={t} bas={K(0, "eight weeks")} x={240} y={640} metin="8 WEEKS" renk={RENK.yesil} boyut={32} />
      <VurguRozet t={t} bas={K(0, "lean mass")} vurgu="↓ LEAN" not="lean mass reduced" x={1420} y={150} genislik={320} renk={RENK.mercan} boyut={76} />
      <VurguRozet t={t} bas={K(0, "body fat")} vurgu="↓ FAT" not="body fat reduced" x={1720} y={150} genislik={260} renk={RENK.yesil} boyut={76} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
    </>
  );
};

export default S23;
