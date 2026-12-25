// Sahne 14 — katılımcılar: 65 nokta, yaş aralığı, tanı ve ilaçsız koşulu.
import React from "react";
import { Baslik, Etiket, INTER, Ikon, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const n = K(0, "65");
  const hap = (m: string, bas: number, y: number, renk: string, x = 1530) => {
    const a = eout(ilerle(t, bas, 0.45));
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, ${(1 - a) * 14}px)`, opacity: a, whiteSpace: "nowrap",
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 999, padding: "10px 34px", fontFamily: INTER, fontWeight: 800,
        fontSize: 32, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{m}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        <Etiket t={t} bas={K(1, "blood pressure")} capa={[500, 540]} konum={[760, 800]} metin="BLOOD PRESSURE CUFF" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={n} metin="65 ADULTS" x={1530} y={220} boyut={128} hiza="orta" renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {Array.from({ length: 65 }, (_, i) => (
          <circle key={i} cx={1278 + (i % 13) * 42} cy={340 + Math.floor(i / 13) * 42} r={13} fill={RENK.lacivert}
            opacity={eout(ilerle(t, n + 0.2 + i * 0.012, 0.3))} />
        ))}
      </svg>
      {hap("AGES 30–70", K(0, "aged"), 580, RENK.altin)}
      {hap("PREHYPERTENSION", K(0, "prehypertension"), 670, "#D07A35")}
      {hap("OR MILD HYPERTENSION", K(0, "mild"), 755, RENK.mercan)}
      {hap("NO PRESSURE MEDICINE", K(1, "None"), 855, RENK.lacivert, 1560)}
      <Ikon t={t} bas={K(1, "medicine")} ad="carpi" x={1285} y={889} boyut={76} zemin={RENK.mercan} />
    </>
  );
};

export default S14;
