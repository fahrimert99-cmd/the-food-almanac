// Sahne 16 — en çok yemiş yiyenler: –%21 (bağlantı, kanıt değil); yarısı yer fıstığı.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  const tYari = K(1, "half");
  const [sc, al] = pop(t, tYari, 0.55);
  const p = eout(ilerle(t, tYari + 0.2, 1.1));
  const R = 62, C = 2 * Math.PI * R;
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1800])}>
        <Etiket t={t} bas={K(0, "peanuts")} capa={[540, 450]} konum={[830, 620]} metin="PEANUTS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "most nuts")} metin={b?.satirlar[0] ?? "MOST NUTS"} x={1430} y={190} boyut={108} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "21")} vurgu={b?.vurgu ?? "–21%"} not={b?.not} x={1430} y={280} boyut={150} genislik={560} />
      <div style={{ position: "absolute", left: 1150, top: 640, width: 560, opacity: al, transform: `scale(${sc})`, display: "flex",
        alignItems: "center", gap: 30, background: "#FCF8EC", border: `4px solid ${RENK.yesil}`, borderRadius: 26, padding: "22px 30px",
        boxSizing: "border-box", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <svg width={150} height={150} viewBox="0 0 150 150" style={{ flex: "none" }}>
          <circle cx={75} cy={75} r={R} fill="none" stroke="#E4DCC8" strokeWidth={24} />
          <circle cx={75} cy={75} r={R} fill="none" stroke={RENK.yesil} strokeWidth={24} strokeDasharray={`${C * 0.5 * p} ${C}`}
            transform="rotate(-90 75 75)" />
        </svg>
        <div>
          <div style={{ fontFamily: ANTON, fontSize: 64, lineHeight: 1.1, color: RENK.koyuYesil }}>≈ HALF</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, lineHeight: 1.3, color: RENK.lacivert }}>of what they ate<br />was peanuts</div>
        </div>
      </div>
    </>
  );
};

export default S16;
