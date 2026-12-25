// Sahne 35 — gıda güvenliği: 2 saat içinde buzdolabı, artıklar 3–4 gün.
import React from "react";
import { Etiket, IkonYol, INTER, ANTON, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, y: number, ust: string, deger: string, alt: string, renk: string, ikon?: "uyari" | "saat") => {
    const [sc, al] = pop(t, bas, 0.55);
    return al > 0 ? (
      <div style={{ position: "absolute", left: 1320, top: y, width: 540, transform: `scale(${sc})`, opacity: al, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "14px 16px 18px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, fontFamily: INTER, fontWeight: 800,
          fontSize: 28, letterSpacing: 2, color: RENK.lacivert }}>
          {ikon && <IkonYol ad={ikon} boyut={36} renk={renk} />}{ust}
        </div>
        <div style={{ fontFamily: ANTON, fontSize: 92, lineHeight: 1.15, color: renk, whiteSpace: "nowrap" }}>{deger}</div>
        <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 28, color: RENK.lacivert }}>{alt}</div>
      </div>
    ) : null;
  };
  return (
    <>
      {/* pencere x>=150: sol kenardaki bozuk yazı kadraj dışında */}
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [150, 60, 1760], [170, 90, 1700])}>
        <Etiket t={t} bas={K(0, "potatoes")} metin="COOKED POTATOES" capa={[700, 600]} renk={RENK.koyuYesil} konum={[520, 250]} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(1, "Department")} metin="USDA · Food Safety and Inspection Service" />
      {kart(K(0, "food safety"), 140, "FOOD SAFETY", "COMES FIRST", "if you make potatoes ahead", RENK.lacivert, "uyari")}
      {kart(K(1, "two hours") - 0.1, 405, "REFRIGERATE WITHIN", "2 HOURS", "cooked food", RENK.koyuYesil, "saat")}
      {kart(K(1, "three to four") - 0.1, 670, "USE LEFTOVERS WITHIN", "3–4 DAYS", "cooked leftovers", RENK.altin)}
    </>
  );
};

export default S35;
