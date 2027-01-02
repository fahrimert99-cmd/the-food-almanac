// Sahne 28 — doz, süre ve bilişsel ölçekte fark.
import React from "react";
import { Baslik, Etiket, INTER, RENK, SP, Kamera, KaynakEtiketi, kameraYolu, kelimeZamani, pop, sol, kagit } from "../kutuphane";

const Rozet: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; dolu?: boolean; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.lacivert, dolu = false, boyut = 32, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: a,
      background: dolu ? renk : RENK.kagitAcik, color: dolu ? "#fff" : RENK.murekkep, border: `3px solid ${renk}`, borderRadius: 999,
      padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: boyut, letterSpacing: 1.5, whiteSpace: "nowrap",
      boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSkor = K(1, "scored higher");
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        {/* soldaki kablo kalıntısı örtülür */}
        <div style={{ position: "absolute", left: 90, top: 675, width: 240, height: 80,
          background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${kagit(1)} 0%, ${kagit(1)} 75%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={K(0, "3 grams")} capa={[520, 420]} konum={[330, 240]} renk={RENK.koyuYesil} metin="ABOUT 3 G A DAY" />
        <Etiket t={t} bas={K(1, "lion's mane")} capa={[1475, 690]} konum={[1475, 890]} renk={RENK.koyuYesil} metin="LION'S MANE" />
      </Kamera>
      <Baslik t={t} bas={K(0, "16 weeks")} metin={s.meta.baslik!.satirlar[0]} x={1360} y={190} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Rozet t={t} bas={K(0, "16 weeks") + 0.35} x={1160} y={285} metin={`${s.meta.baslik!.vurgu} ADULTS IN THE TRIAL`} />
      <Baslik t={t} bas={tSkor} metin="HIGHER SCORE ↑" x={1360} y={410} boyut={92} hiza="orta" renk={RENK.altin} />
      <Rozet t={t} bas={K(1, "short cognitive")} x={1135} y={468} metin="SHORT COGNITIVE SCALE" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S28;
