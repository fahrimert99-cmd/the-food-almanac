// Sahne 44 — sitrülin takviyesi: nitrat ve sertleşme ilaçlarıyla birlikte alınmamalı.
import React from "react";
import { Baslik, Etiket, Hap, Ikon, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani,
  pop } from "../kutuphane";

const X = 1090;

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satir = (bas: number, y: number, metin: string, alt?: string, basAlt = 0) => {
    if (t < bas) return null;
    const a = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: X, top: y, display: "flex", alignItems: "center", gap: 22, opacity: a,
        transform: `translateX(${(1 - a) * 20}px)` }}>
        <div style={{ position: "relative", width: 60, height: 60, flex: "none" }}>
          <Ikon ad="carpi" t={t} bas={bas} x={30} y={30} boyut={60} zemin={RENK.mercan} />
        </div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 34, lineHeight: 1.3, color: RENK.lacivert, whiteSpace: "nowrap" }}>
          {metin}
          {alt && <div style={{ fontWeight: 600, fontSize: 28, color: RENK.gri, opacity: eout(ilerle(t, basAlt, 0.4)) }}>{alt}</div>}
        </div>
      </div>
    );
  };
  const [sc, al] = pop(t, K(1, "pressure may drop"), 0.5);
  const [sc2, al2] = pop(t, K(2, "Be cautious"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(0, "citrulline")} capa={[500, 560]} konum={[600, 150]} metin="CITRULLINE SUPPLEMENT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "supplements")} metin={s.meta.baslik?.satirlar[0] ?? ""} x={X} y={190} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "extra care")} metin={s.meta.baslik?.satirlar[1] ?? ""} x={X} y={290} boyut={84} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "not combining")} metin="DO NOT COMBINE WITH" x={X} y={375} boyut={28} renk={RENK.altin} agirlik={800} />
      {satir(K(1, "nitrates"), 445, "NITRATES")}
      {satir(K(1, "erectile"), 545, "ERECTILE DYSFUNCTION DRUGS", "such as sildenafil", K(1, "sildenafil"))}
      <div style={{ position: "absolute", left: X, top: 690, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="PRESSURE MAY DROP DANGEROUSLY" renk={RENK.mercan} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: X, top: 800, transform: `scale(${sc2})`, transformOrigin: "0% 50%", opacity: al2 }}>
        <Hap metin="CAUTION: BP MEDICINES TOO" renk={RENK.altin} boyut={30} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "WebMD")} metin={s.meta.etiket} />}
    </>
  );
};

export default S44;
