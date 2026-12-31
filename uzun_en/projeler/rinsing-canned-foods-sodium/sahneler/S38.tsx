// Sahne 38 — büyük tansiyon: –8 (düşük/yüksek hafta) ve –6 (olağan beslenmeye göre).
import React from "react";
import { Baslik, Hap, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Kadrandaki uydurma rakamları kadran rengiyle örten yamalar [x, y, r]
const YAMA: [number, number, number][] = [[532, 200, 20], [435, 213, 22], [414, 207, 16], [620, 208, 19], [392, 268, 20],
  [322, 337, 12], [373, 368, 19], [670, 348, 18], [720, 352, 13], [448, 471, 20], [617, 458, 20]];

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ilac = [
    { bas: K(2, "with or"), metin: "WITH MEDICINE", x: 1180 },
    { bas: K(2, "without"), metin: "WITHOUT MEDICINE", x: 1620 },
  ];
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="kadran">
              <stop offset="0.65" stopColor="#EFF0E6" />
              <stop offset="1" stopColor="#EFF0E6" stopOpacity={0} />
            </radialGradient>
          </defs>
          {YAMA.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * 1.15} fill="url(#kadran)" />)}
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "top number") - 0.1} metin="TOP NUMBER" x={1420} y={180} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "8 points")} vurgu="–8" not="mm Hg, low vs. high sodium week" x={1200} y={300} genislik={400} boyut={130} />
      <VurguRozet t={t} bas={K(1, "6 points")} vurgu="–6" not="mm Hg, low week vs. usual food" x={1640} y={300} genislik={400} boyut={130}
        renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "similar")} metin="SIMILAR EFFECT" x={1420} y={650} boyut={70} renk={RENK.koyuYesil} hiza="orta" />
      {ilac.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <React.Fragment key={h.metin}>
            <div style={{ position: "absolute", left: h.x, top: 730, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
              <Hap metin={h.metin} renk={RENK.yesil} boyut={26} />
            </div>
            <Ikon t={t} bas={h.bas + 0.15} ad="onay" x={h.x} y={850} boyut={80} />
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S38;
