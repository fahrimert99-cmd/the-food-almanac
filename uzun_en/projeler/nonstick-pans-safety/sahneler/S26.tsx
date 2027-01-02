// Sahne 26 — ABD zehir danışma uzmanları daha temkinli: 500°F; iki değerin de epey altında kal.
import React from "react";
import { BaslikBlok, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Görseldeki bozuk rakamlı kadranın üstüne temiz kadran
const CX = 652, CY = 290;

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tUzman = K(0, "poison"), tTemkin = K(0, "more cautious"), t500 = K(1, "500"), tAlt = K(2, "stay well"), tIki = K(2, "both");
  const aci = -120 + 180 * einout(ilerle(t, K(1, "starts"), t500 - K(1, "starts") + 0.6)) - 110 * einout(ilerle(t, tAlt, 1.4));
  const [sm, am] = pop(t, tTemkin, 0.5);
  const [si, ai] = pop(t, tIki, 0.5);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1810])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={CX} cy={CY} r={86} fill="#F4EEDA" stroke={RENK.murekkep} strokeWidth={3} />
          {Array.from({ length: 25 }, (_, i) => {
            const r = ((-135 + i * 11.25) * Math.PI) / 180, ic = i % 4 === 0 ? 62 : 70;
            return <line key={i} x1={CX + ic * Math.sin(r)} y1={CY - ic * Math.cos(r)} x2={CX + 79 * Math.sin(r)} y2={CY - 79 * Math.cos(r)}
              stroke={i > 18 ? RENK.mercan : RENK.murekkep} strokeWidth={i % 4 === 0 ? 4 : 2} />;
          })}
          <g transform={`rotate(${aci} ${CX} ${CY})`}>
            <line x1={CX} y1={CY + 16} x2={CX} y2={CY - 64} stroke={RENK.murekkep} strokeWidth={6} strokeLinecap="round" />
          </g>
          <circle cx={CX} cy={CY} r={10} fill="#B8923E" stroke={RENK.murekkep} strokeWidth={3} />
        </svg>
      </Kamera>
      <KaynakEtiketi t={t} bas={tUzman} metin={s.meta.etiket ?? "Poison Control · poison.org"} />
      <div style={{ position: "absolute", left: 1470, top: 220, transform: `translate(-50%, 0) scale(${sm})`, opacity: am * sol(t, tAlt - 0.3) }}>
        <Hap metin="MORE CAUTIOUS" renk={RENK.altin} boyut={34} />
      </div>
      <BaslikBlok t={t} bas={tAlt} satirlar={s.meta.baslik?.satirlar ?? ["STAY WELL", "BELOW"]} x={1470} y={230} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={t500} vurgu={s.meta.baslik?.vurgu ?? "500°F"} not="coating starts to break down above about this" x={1470} y={440}
        genislik={520} boyut={140} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 1470, top: 770, transform: `translate(-50%, 0) scale(${si})`, opacity: ai }}>
        <Hap metin="BELOW BOTH: 500°F AND 680°F" renk={RENK.yesil} boyut={30} />
      </div>
    </>
  );
};

export default S26;
