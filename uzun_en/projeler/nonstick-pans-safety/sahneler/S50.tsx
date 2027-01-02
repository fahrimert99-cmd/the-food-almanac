// Sahne 50 — 4. alışkanlık: havalandırma; 5. alışkanlık: yumuşak aletler ve bez.
import React from "react";
import { Baslik, Etiket, GorselKart, Hap, INTER, Kamera, Ortu, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBes = K(2, "Five");
  const son = tBes - 0.15;
  const a4 = sol(t, son, 0.35);
  const [sf, af] = pop(t, K(1, "exhaust"), 0.5);
  const [so, ao] = pop(t, K(1, "or open"), 0.4);
  const tPencere = K(1, "open");
  const aci = Math.max(0, t - K(1, "fan")) * 220;
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [24, 8, 1880])}>
        <Etiket t={t} bas={K(3, "wooden")} capa={[290, 240]} konum={[500, 75]} metin="WOODEN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "silicone")} capa={[770, 240]} konum={[965, 75]} metin="SILICONE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "soft sponge")} capa={[985, 800]} konum={[1250, 875]} metin="SOFT SPONGE" renk={RENK.altin} />
        <Etiket t={t} bas={K(3, "cloth")} capa={[1665, 430]} konum={[1690, 185]} metin="CLOTH BETWEEN" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={tBes} vurgu="5" x={110} y={40} genislik={120} boyut={80} />
      {a4 > 0 && (
        <div style={{ opacity: a4 }}>
          <Ortu a={0.97} />
          <VurguRozet t={t} bas={0.05} vurgu="4" x={960} y={80} genislik={180} boyut={120} />
          <Baslik t={t} bas={K(1, "Turn")} metin="LET FRESH AIR IN" x={960} y={340} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
          {/* basit pervane çizimi */}
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g opacity={af} transform={`translate(560 600) scale(${sf})`}>
              <circle r={150} fill={RENK.kagitAcik} stroke={RENK.lacivert} strokeWidth={8} />
              <g transform={`rotate(${aci})`}>
                {[0, 90, 180, 270].map((d) => (
                  <path key={d} d="M0 0 C 30 -40, 90 -110, 20 -122 C -30 -126, -24 -50, 0 0 Z" fill={RENK.yesil} transform={`rotate(${d})`} />
                ))}
              </g>
              <circle r={22} fill={RENK.lacivert} />
            </g>
          </svg>
          <div style={{ position: "absolute", left: 560, top: 820, transform: `translate(-50%, -50%) scale(${sf})`, opacity: af }}>
            <Hap metin="EXHAUST FAN" renk={RENK.yesil} boyut={34} />
          </div>
          <div style={{ position: "absolute", left: 960, top: 600, transform: `translate(-50%, -50%) scale(${so})`, opacity: ao,
            fontFamily: INTER, fontWeight: 800, fontSize: 44, color: RENK.altin }}>OR</div>
          <GorselKart t={t} bas={tPencere} gorsel="tam/54" kirp={[250, 40, 970, 580]} x={1360} y={595} w={420} h={315} aci={2} />
          <div style={{ position: "absolute", left: 1360, top: 820, transform: "translate(-50%, -50%)", opacity: pop(t, tPencere + 0.25, 0.4)[1] }}>
            <Hap metin="OPEN WINDOW" renk={RENK.yesil} boyut={34} />
          </div>
        </div>
      )}
    </>
  );
};

export default S50;
