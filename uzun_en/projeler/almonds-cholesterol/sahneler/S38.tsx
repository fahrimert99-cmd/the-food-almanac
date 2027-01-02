// Sahne 38 — tabaktan neyin çıkarılacağı: hamur işi, kurabiye, cips, kraker.
import React from "react";
import { Baslik, Hap, INTER, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const halkalar = [
    { bas: K(1, "pastries"), x: 450, y: 390, rx: 140, ry: 85 },
    { bas: K(1, "cookies"), x: 370, y: 540, rx: 265, ry: 185 },
    { bas: K(1, "chips"), x: 740, y: 385, rx: 185, ry: 110 },
  ];
  const ogeler = ["pastries", "cookies", "chips", "crackers"].map((m) => ({ bas: K(1, m), metin: m.toUpperCase(), renk: RENK.mercan }));
  const getirir = [
    { bas: K(1, "refined starch"), m: "REFINED STARCH" },
    { bas: K(1, "saturated fat"), m: "SATURATED FAT" },
    { bas: K(1, "salt"), m: "A LOT OF SALT" },
  ];
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {halkalar.map((h, i) => {
            const a = eout(ilerle(t, h.bas, 0.4)) * (1 - ilerle(t, h.bas + 1.2, 0.4));
            return <ellipse key={i} cx={h.x} cy={h.y} rx={h.rx} ry={h.ry} fill="none" stroke={RENK.mercan} strokeWidth={8} strokeDasharray="18 12" opacity={a} />;
          })}
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "pick")} metin={b.satirlar[0]} x={1160} y={190} boyut={130} renk={RENK.koyuYesil} />
      <Liste t={t} ogeler={ogeler} x={1170} y={310} aralik={92} boyut={44} isaret="carpi" genislik={640} />
      <div style={{ position: "absolute", left: 1170, top: 704, opacity: eout(ilerle(t, K(1, "foods that bring"), 0.4)), fontFamily: INTER,
        fontWeight: 800, fontSize: 26, letterSpacing: 4, color: RENK.altin }}>THEY BRING</div>
      {getirir.map((g, i) => {
        const [sc, al] = pop(t, g.bas, 0.5);
        return (
          <div key={g.m} style={{ position: "absolute", left: 1170, top: 750 + i * 66, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
            <Hap metin={g.m} renk={RENK.mercan} boyut={26} />
          </div>
        );
      })}
    </>
  );
};

export default S38;
