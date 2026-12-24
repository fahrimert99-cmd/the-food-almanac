// Sahne 34 — +300 kalori bildirildi, ağırlık belirgin değişmedi; tartı solda, metin sağda.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// tartı kadranı: bozuk rakamlar temiz çizgilerle örtülür (görsel koordinatı)
const CX = 375, CY = 509;

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tW = K(1, "body weight");
  // ibre kısa bir salınımla durur
  const d = Math.max(0, t - tW);
  const aci = 28 + (t > tW ? 9 * Math.exp(-d * 1.8) * Math.sin(d * 9) : 0);
  const [sc, al] = pop(t, K(1, "did not differ"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${CX} ${CY}) rotate(9) scale(1 0.64)`}>
            <circle r={94} fill="#f2eddc" />
            {Array.from({ length: 36 }, (_, i) => (
              <line key={i} y1={-90} y2={i % 3 ? -81 : -73} stroke="#2a2a2e" strokeWidth={i % 3 ? 2 : 3.5} transform={`rotate(${i * 10})`} />
            ))}
          </g>
          <g transform={`translate(${CX} ${CY}) rotate(${aci})`}>
            <line y1={20} y2={-58} stroke="#24242a" strokeWidth={6} strokeLinecap="round" />
          </g>
          <circle cx={CX} cy={CY} r={12} fill="#8d8d90" stroke="#24242a" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(0, "peanut butter")} capa={[800, 380]} konum={[830, 870]} metin="PEANUT BUTTER GROUP" renk={RENK.altin} />
        <Etiket t={t} bas={tW} capa={[215, 470]} konum={[215, 190]} metin="BODY WEIGHT" renk={RENK.lacivert} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "300")} vurgu={b?.vurgu ?? "+300"} not="reported calories a day vs. other group" x={1420} y={320}
        genislik={520} boyut={150} />
      <Baslik t={t} bas={K(1, "six months")} metin={b?.satirlar[0] ?? "SIX MONTHS"} x={1420} y={200} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 1420, top: 700, transform: `translate(-50%,0) scale(${sc})`, opacity: al, display: "flex",
        alignItems: "center", gap: 18, background: RENK.kagitAcik, border: `4px solid ${RENK.yesil}`, borderRadius: 26,
        padding: "18px 30px", whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <span style={{ width: 54, height: 54, borderRadius: "50%", background: RENK.yesil, color: "#fff", display: "flex",
          alignItems: "center", justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 40 }}>≈</span>
        <span style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>NO CLEAR WEIGHT CHANGE</span>
      </div>
    </>
  );
};

export default S34;
