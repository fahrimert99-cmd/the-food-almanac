// Sahne 29 — tabletler bırakıldı, etki sürmedi.
import React from "react";
import { Baslik, Etiket, INTER, RENK, SP, Kamera, KaynakEtiketi, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = K(1, "Whatever");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [60, 30, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "stopped")} capa={[700, 780]} konum={[560, 920]} renk={RENK.koyuYesil} metin="TABLETS STOPPED" />
        <Etiket t={t} bas={K(0, "four weeks")} capa={[1150, 280]} konum={[1560, 330]} renk={RENK.koyuYesil} metin="4 WEEKS LATER" />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "scores")} bitis={tSon - 0.1} metin="SCORES" x={90} y={300} boyut={130} />
      <Baslik t={t} bas={K(0, "dropped")} bitis={tSon - 0.1} metin="DROPPED ↓" x={90} y={450} boyut={130} renk={RENK.mercan} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(1, "not appear")} metin="DID NOT" x={90} y={270} boyut={130} />
      <Baslik t={t} bas={K(1, "to last")} metin="APPEAR TO LAST" x={90} y={400} boyut={92} renk={RENK.mercan} />
      <Rozet t={t} bas={K(1, "30 people")} x={90} y={505} metin="30 PEOPLE: VERY FEW" renk={RENK.altin} dolu boyut={38} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S29;
