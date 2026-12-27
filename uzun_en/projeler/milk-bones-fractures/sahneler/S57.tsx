// Sahne 57 — kapanış kartı: "Evidence over hype" + altta tek senkron öğe (abone ol düğmesi ve veda).
import React from "react";
import { BolumKarti, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

// Kapanış bölümünden kusursuz 4:3 kırpımlar (54'te sağ alttaki imza dışarıda)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [220, 180, 1220, 930] },
  { gorsel: "tam/55", kirp: [560, 180, 1440, 840] },
  { gorsel: "tam/56", kirp: [470, 80, 1510, 860] },
];

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAbone = K(0, "subscribe");
  const [sc, al] = pop(t, tAbone - 0.05, 0.55);
  const halka = ilerle(t, tAbone + 0.15, 1.0);
  // kanal adı söylenince hafif nabız
  const nabiz = Math.sin(Math.PI * ilerle(t, K(0, "The Food Almanac"), 0.6));
  const veda = eout(ilerle(t, K(2, "See you") - 0.05, 0.5));
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 30, whiteSpace: "nowrap" }}>
        <div style={{ position: "relative", opacity: al, transform: `scale(${sc * (1 + 0.06 * nabiz)})` }}>
          {halka > 0 && halka < 1 && (
            <div style={{ position: "absolute", inset: 0, borderRadius: 999, border: `4px solid ${RENK.altin}`,
              transform: `scale(${1 + 0.18 * halka}, ${1 + 0.5 * halka})`, opacity: 1 - halka }} />
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 16, background: RENK.lacivert, color: "#fff", borderRadius: 999,
            padding: "12px 36px 12px 12px", fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3,
            boxShadow: "0 10px 24px rgba(48,40,34,0.22)" }}>
            <span style={{ width: 54, height: 54, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
              justifyContent: "center" }}>
              <svg width={24} height={24} viewBox="0 0 24 24"><polygon points="7,4 21,12 7,20" fill="#fff" /></svg>
            </span>
            SUBSCRIBE
          </div>
        </div>
        <div style={{ opacity: veda, transform: `translateX(${(1 - veda) * -16}px)`, fontFamily: INTER, fontWeight: 800,
          fontSize: 28, letterSpacing: 4, color: RENK.altin }}>SEE YOU IN THE NEXT ONE</div>
      </div>
    </>
  );
};

export default S57;
