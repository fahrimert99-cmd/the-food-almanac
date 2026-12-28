// Sahne 43 — 30 g ≈ 4 yemek kaşığı: günlük önerinin iki katı. Görseldeki 5. kaşık kâğıtla örtülür.
import React from "react";
import { Hap, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const KASIK = [500, 705, 962, 1162];

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDort = K(0, "4 tablespoons");
  const ayrac = (x0: number, x1: number, bas: number, metin: string, renk: string) => {
    const a = eout(ilerle(t, bas, 0.5));
    const [sc, al] = pop(t, bas + 0.2, 0.5);
    return (
      <>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
          <path d={`M ${x0} 690 v 30 H ${x0 + (x1 - x0) * a} v -30`} fill="none" stroke={renk} strokeWidth={8} strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", left: (x0 + x1) / 2, top: 745, transform: `translate(-50%,0) scale(${sc})`, opacity: al }}>
          <Hap metin={metin} renk={renk} boyut={26} />
        </div>
      </>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        {/* 5. kaşık: zemin renginde yama */}
        <div style={{ position: "absolute", left: 1274, top: 0, width: 646, height: 1080,
          background: "linear-gradient(to right, rgba(240,241,235,0) 0px, rgb(240,241,235) 22px)" }} />
        {KASIK.map((x, i) => {
          const [sc, al] = pop(t, tDort + i * 0.14, 0.45);
          return (
            <div key={x} style={{ position: "absolute", left: x - 34, top: 62, width: 68, height: 68, borderRadius: "50%",
              background: RENK.lacivert, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: INTER, fontWeight: 800, fontSize: 34, transform: `scale(${sc})`, opacity: al }}>{i + 1}</div>
          );
        })}
        {ayrac(400, 805, K(1, "everyday"), "EVERYDAY: 2 TBSP", RENK.yesil)}
        {ayrac(860, 1262, K(1, "double"), "DOUBLE", RENK.mercan)}
      </Kamera>
      <VurguRozet t={t} bas={K(0, "30 grams")} vurgu="30 g" not="used in the big trial" x={1610} y={170} genislik={420} />
      <Not t={t} bas={K(1, "talk")} metin="Talk it over before going that high" x={1610} y={420} boyut={38} hiza="orta" genislik={430}
        agirlik={800} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "six months")} vurgu="6 MONTHS" boyut={84} not="limited amounts may be safe" x={1610} y={600}
        genislik={430} renk={RENK.koyuYesil} />
      <Not t={t} bas={c[2].bas} metin="Federal health experts: up to" x={1610} y={550} boyut={28} hiza="orta" genislik={430} agirlik={800} />
    </>
  );
};

export default S43;
