import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, INTER, ANTON, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Vaka: 45 yaşında kadın, günde altıya kadar fincan, yaklaşık bir yıl; yüksek tansiyon, düşük potasyum.
const Fincan: React.FC<{ a: number; sc: number }> = ({ a, sc }) => (
  <svg width={96} height={80} viewBox="0 0 96 80" style={{ opacity: a, transform: `scale(${sc})` }}>
    <path d="M10 14 H70 V40 C70 62 56 72 40 72 C24 72 10 62 10 40 Z" fill={RENK.koyuYesil} />
    <path d="M70 22 C92 20 92 50 66 50" fill="none" stroke={RENK.koyuYesil} strokeWidth={8} strokeLinecap="round" />
  </svg>
);

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const v = K(1, "blood pressure") - 0.15;
  const kart = (bas: number): React.CSSProperties => {
    const [sc, al] = pop(t, bas, 0.55);
    return { position: "absolute", top: 125, width: 600, opacity: al, transform: `scale(${sc})`, textAlign: "center", background: "#FCF8EC",
      border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "14px 10px 20px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" };
  };
  const alt: React.CSSProperties = { fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert };
  const ust: React.CSSProperties = { fontFamily: ANTON, fontSize: 104, lineHeight: 1.1, color: RENK.mercan };
  const bas6 = K(0, "six cups");
  const aW = eout(ilerle(t, K(0, "45-year-old"), 0.5)) * sol(t, v - 0.3);
  const aY = eout(ilerle(t, K(0, "about a year"), 0.5)) * sol(t, v - 0.3);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "licorice tea")} bitis={v} capa={[1440, 735]} konum={[1000, 880]} renk={RENK.altin} metin="LICORICE" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <div style={{ position: "absolute", left: 0, right: 220, top: 130, textAlign: "center", opacity: aW, fontFamily: ANTON, fontSize: 72, color: RENK.lacivert }}>
        45-YEAR-OLD WOMAN
      </div>
      <div style={{ position: "absolute", left: 0, right: 220, top: 248, display: "flex", justifyContent: "center", gap: 18, opacity: sol(t, v - 0.3) }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const [sc, al] = pop(t, bas6 + i * 0.13, 0.45);
          return <Fincan key={i} a={al} sc={sc} />;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 220, top: 340, textAlign: "center", opacity: eout(ilerle(t, bas6 + 0.5, 0.4)) * sol(t, v - 0.3), ...alt }}>
        UP TO 6 CUPS A DAY<span style={{ opacity: aY, color: RENK.altin }}> · ABOUT A YEAR</span>
      </div>
      <div style={{ ...kart(v), left: 240 }}>
        <div style={ust}>HIGH</div>
        <div style={alt}>BLOOD PRESSURE</div>
      </div>
      <div style={{ ...kart(K(1, "potassium") - 0.05), left: 880 }}>
        <div style={ust}>LOW</div>
        <div style={alt}>POTASSIUM</div>
      </div>
    </>
  );
};
export default S38;
