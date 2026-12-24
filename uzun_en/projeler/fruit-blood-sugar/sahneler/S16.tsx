// Sahne 16 — meyve suyu: yaklaşık %8 yüksek risk; bütün meyvelerin tersi yön.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  const tOk = K(1, "8 percent");
  const satirlar = [
    { bas: K(2, "blueberries"), metin: "BLUEBERRIES", yukari: false },
    { bas: K(2, "grapes"), metin: "GRAPES", yukari: false },
    { bas: K(2, "apples"), metin: "APPLES", yukari: false },
  ];
  const tUst = K(2, "opposite");
  const hap = (bas: number, metin: string, yukari: boolean, x: number) => {
    const [sc, al] = pop(t, bas, 0.45);
    const renk = yukari ? RENK.mercan : RENK.yesil;
    return (
      <div key={metin} style={{ position: "absolute", left: x, top: 700, width: 196, transform: `translate(-50%, 0) scale(${sc})`,
        opacity: al, background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 0 16px",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <span style={{ transform: `rotate(${yukari ? -90 : 90}deg)`, display: "flex" }}><IkonYol ad="ok" boyut={72} renk={renk} kalinlik={7} /></span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 23, letterSpacing: 0.5, color: RENK.lacivert }}>{metin}</span>
      </div>
    );
  };
  const a = eout(ilerle(t, tUst, 0.5));
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1820])}>
        <Etiket t={t} bas={K(0, "juice")} capa={[800, 640]} konum={[960, 350]} metin="JUICE" renk={RENK.altin} bitis={tOk - 0.1} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fruit juice")} metin={b?.satirlar[0] ?? ""} x={1400} y={190} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "8 percent")} vurgu={`≈ ${b?.vurgu ?? ""}`} not="higher risk · per 3 servings a week" x={1400} y={300}
        genislik={500} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1450, top: 626, transform: "translateX(-50%)", opacity: a, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.altin }}>OPPOSITE DIRECTIONS</div>
      {hap(tUst, "JUICE", true, 1120)}
      {satirlar.map((o, i) => hap(o.bas, o.metin, o.yukari, 1340 + i * 220))}
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
    </>
  );
};

export default S16;
