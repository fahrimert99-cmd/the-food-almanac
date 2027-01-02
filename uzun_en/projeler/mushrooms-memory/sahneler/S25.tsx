// Sahne 25 — olası bağlantı: ergothioneine yalnızca bir ipucu.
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

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBir = K(1, "one idea"), tErgo = K(1, "Ergothioneine"), tAz = K(1, "lower levels"), tMci = K(1, "mild cognitive");
  const tIpucu = K(2, "a clue"), tDegil = K(2, "not an explanation");
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [40, 45, 1800])}>
        <Etiket t={t} bas={K(0, "link")} capa={[820, 780]} konum={[1020, 680]} renk={RENK.koyuYesil} metin="MUSHROOMS" />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "Why")} bitis={tErgo - 0.15} metin="WHY A LINK?" x={1450} y={420} boyut={120} hiza="orta" />
      <Baslik t={t} bas={tBir} metin={s.meta.baslik!.satirlar[0]} x={1450} y={230} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
      <Rozet t={t} bas={tErgo} x={1180} y={340} metin="ERGOTHIONEINE" renk={RENK.altin} dolu boyut={46} />
      <Rozet t={t} bas={tAz} x={1180} y={465} metin="LOWER LEVELS FOUND" renk={RENK.mercan} />
      <Rozet t={t} bas={tMci} x={1180} y={560} metin="IN MILD COGNITIVE IMPAIRMENT" boyut={28} />
      <Baslik t={t} bas={tIpucu} metin="A CLUE," x={1450} y={740} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tDegil} metin="NOT AN EXPLANATION" x={1450} y={860} boyut={68} hiza="orta" renk={RENK.mercan} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "earlier work")} metin={s.meta.etiket} />}
    </>
  );
};

export default S25;
