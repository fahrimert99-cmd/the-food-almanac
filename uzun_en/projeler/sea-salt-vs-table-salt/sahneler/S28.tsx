import React from "react";
import { Baslik, Etiket, Hap, Kamera, INTER, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Zamanlı hap: merkez (x, y)
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al > 0 ? (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  ) : null;
};

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "raising"), 0.55);
  const gruplar = [
    { m: "PREGNANT", x: 520, bas: K(1, "pregnant") }, { m: "LITTLE FISH", x: 850, bas: K(1, "little fish") },
    { m: "LITTLE DAIRY", x: 1200, bas: K(1, "dairy") }, { m: "FEW EGGS", x: 1520, bas: K(1, "eggs") },
  ];
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [50, 30, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "iodized salt")} capa={[1520, 650]} konum={[1690, 380]} metin="NOT IODIZED?" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Who")} metin="WHO MIGHT RUN LOW?" x={960} y={115} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <ZHap t={t} bas={K(1, "don't use")} metin="NO IODIZED SALT" x={960} y={215} renk={RENK.mercan} />
      {t < K(2, "raising") - 0.1 && gruplar.map((g) => <ZHap key={g.m} t={t} bas={g.bas} metin={g.m} x={g.x} y={910} renk={RENK.altin} />)}
      <div style={{ position: "absolute", left: 960, top: 872, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.koyuYesil, color: "#fff", borderRadius: 999, padding: "16px 46px", fontFamily: INTER, fontWeight: 800, fontSize: 40 }}>
        RAISE IT AT YOUR NEXT CHECKUP
      </div>
    </>
  );
};

export default S28;
