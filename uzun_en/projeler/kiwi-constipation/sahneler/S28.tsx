// Sahne 28 — miktar vücut ağırlığına göre. Kadrandaki bozuk rakamlar temiz bir kadranla örtülür.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const CX = 460, CY = 420, R = 189;

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const p = einout(ilerle(t, K(1, "150 pounds"), 1.1));
  const aci = -110 + 130 * p;
  const tIki = K(1, "two a day");
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [70, 45, 1770])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={CX} cy={CY} r={R} fill="#ECEDE6" stroke="#3A3430" strokeWidth={4} />
          {Array.from({ length: 48 }, (_, i) => (
            <line key={i} x1={CX} x2={CX} y1={CY - R + 10} y2={CY - R + (i % 4 ? 22 : 38)} stroke="#3A3430"
              strokeWidth={i % 4 ? 2.5 : 4.5} transform={`rotate(${i * 7.5} ${CX} ${CY})`} />
          ))}
          <g transform={`rotate(${aci} ${CX} ${CY})`}>
            <line x1={CX} y1={CY + 30} x2={CX} y2={CY - R + 44} stroke={RENK.mercan} strokeWidth={9} strokeLinecap="round" />
          </g>
          <circle cx={CX} cy={CY} r={18} fill="#3A3430" />
          <text x={CX} y={CY + 108} textAnchor="middle" opacity={ilerle(t, K(1, "150 pounds") + 0.3, 0.4)}
            style={{ fontFamily: INTER, fontWeight: 800, fontSize: 48, fill: RENK.lacivert }}>150 LB</text>
        </svg>
        <Etiket t={t} bas={K(0, "body weight")} bitis={K(1, "For a") - 0.1} metin="BODY WEIGHT" renk={RENK.altin} capa={[600, 290]} konum={[850, 170]} />
      </Kamera>
      <div style={{ opacity: sol(t, tIki - 0.2) }}>
        <VurguRozet t={t} bas={K(0, "one kiwi")} vurgu="1 KIWI" not="for every 66 pounds" x={1440} y={340} genislik={480} boyut={120} />
      </div>
      <BaslikBlok t={t} bas={tIki} satirlar={b.satirlar} x={1440} y={440} boyut={116} hiza="orta" renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={tIki + 0.3} metin={b.not!} x={1440} y={540} boyut={40} hiza="orta" genislik={620} />
    </>
  );
};

export default S28;
