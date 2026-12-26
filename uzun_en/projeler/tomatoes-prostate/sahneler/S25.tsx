// Sahne 25 — ısı likopeni hücre yapısından açığa çıkarır (temsili hücre şeması).
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, random, sol } from "../kutuphane";

const CX = 1520, CY = 650, R = 165;

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHucre = K(0, "locked"), tIsi = K(1, "Heating"), tKir = K(1, "break");
  const tListe = K(2, "paste");
  const aH = eout(ilerle(t, tHucre - 0.15, 0.5)) * sol(t, tListe - 0.55);
  const kir = eout(ilerle(t, tKir, 1.0));
  const cik = eout(ilerle(t, tKir + 0.3, 2.2));
  const liste = [
    { bas: tListe, metin: "PASTE" }, { bas: K(2, "puree"), metin: "PUREE" }, { bas: K(2, "sauce"), metin: "SAUCE" },
  ];
  const [sv, av] = pop(t, K(2, "more than"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "raw tomato")} bitis={tIsi} capa={[300, 640]} konum={[300, 290]} metin="RAW TOMATO" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={tIsi} bitis={tListe - 0.4} capa={[880, 640]} konum={[840, 270]} metin="HEAT" renk={RENK.altin} boyut={32} />
      </Kamera>
      <BaslikBlok t={t} bas={tIsi + 0.15} satirlar={s.meta.baslik!.satirlar} x={CX} y={170} boyut={90} hiza="orta" />
      {aH > 0 && (
        <div style={{ position: "absolute", inset: 0, opacity: aH }}>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            {/* hücre duvarı: parçalanınca kesikli hale gelir */}
            <circle cx={CX} cy={CY} r={R + 24 * kir} fill="#F4D9CC" fillOpacity={0.55} stroke={RENK.koyuYesil} strokeWidth={14}
              strokeLinecap="round" strokeDasharray={`${70 - 30 * kir} ${60 * kir}`} />
            {Array.from({ length: 16 }, (_, i) => {
              const ac = random(`l${i}a`) * Math.PI * 2, r = Math.sqrt(random(`l${i}r`)) * (R - 45);
              const d = i % 3 === 0 ? 0 : cik * (110 + 50 * random(`l${i}d`));
              return <circle key={i} cx={CX + Math.cos(ac) * (r + d)} cy={CY + Math.sin(ac) * (r + d)} r={17} fill={RENK.mercan} stroke="#fff" strokeWidth={4} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: CX, top: 866, transform: "translateX(-50%)", whiteSpace: "nowrap", display: "flex", gap: 14, alignItems: "center" }}>
            <Hap metin={t < tKir + 0.4 ? "LYCOPENE LOCKED IN" : "EASIER TO REACH"} renk={RENK.mercan} boyut={28} />
          </div>
          <div style={{ position: "absolute", left: CX, top: 352, transform: "translateX(-50%)", opacity: t < tKir ? 1 : 0.9, fontFamily: INTER,
            fontWeight: 800, fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
        </div>
      )}
      {liste.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={o.metin} style={{ position: "absolute", left: CX, top: 390 + i * 100, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
            <Hap metin={o.metin} renk={RENK.mercan} boyut={40} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: CX, top: 710, transform: `translateX(-50%) scale(${sv})`, opacity: av, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.koyuYesil, textAlign: "center" }}>
        often more than<br />a fresh slice
      </div>
    </>
  );
};

export default S25;
