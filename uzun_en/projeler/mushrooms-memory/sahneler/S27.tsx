// Sahne 27 — Japonya denemesi: kimler, ne aldı.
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

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1830])}>
        <Etiket t={t} bas={K(0, "lion's mane")} capa={[520, 350]} konum={[230, 300]} renk={RENK.koyuYesil} metin="LION'S MANE" />
        <Etiket t={t} bas={K(1, "tablets")} capa={[1250, 780]} konum={[1600, 850]} renk={RENK.koyuYesil} metin="POWDER TABLETS" />
      </Kamera>
      <Rozet t={t} bas={K(1, "Japan")} x={1330} y={150} metin="JAPAN" renk={RENK.altin} dolu boyut={40} />
      <Baslik t={t} bas={K(1, "30 adults")} metin="30 ADULTS" x={1330} y={300} boyut={110} renk={RENK.koyuYesil} />
      <Rozet t={t} bas={K(1, "aged 50")} x={1330} y={385} metin="AGED 50 TO 80" />
      <Rozet t={t} bas={K(1, "mild cognitive")} x={1330} y={475} metin="MILD COGNITIVE IMPAIRMENT" boyut={24} />
      <Rozet t={t} bas={K(1, "placebo")} x={1330} y={570} metin="OR A PLACEBO" renk={RENK.mercan} dolu />
      <Rozet t={t} bas={K(1, "look-alike")} x={1330} y={655} metin="A LOOK-ALIKE DUMMY" boyut={26} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S27;
