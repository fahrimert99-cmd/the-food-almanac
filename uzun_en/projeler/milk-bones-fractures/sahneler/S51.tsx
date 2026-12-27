// Sahne 51 — kemik yoğunluğu taraması: kadınlar 65+, riskli genç menopoz sonrası; erkeklerde kanıt yetersiz.
import React from "react";
import { Baslik, Etiket, INTER, Ikon, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; ust: string; alt: string; y: number; renk: string; ikon: "onay" | "soru" }> =
  ({ t, bas, ust, alt, y, renk, ikon }) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <>
        <div style={{ position: "absolute", left: 1220, top: y, width: 640, height: 150, boxSizing: "border-box", borderRadius: 24,
          background: RENK.kagitAcik, border: `4px solid ${renk}`, boxShadow: "0 10px 26px rgba(48,40,34,0.18)",
          transform: `scale(${sc})`, opacity: al, padding: "22px 20px 0 140px", fontFamily: INTER }}>
          <div style={{ fontWeight: 800, fontSize: 35, color: RENK.lacivert, whiteSpace: "nowrap" }}>{ust}</div>
          <div style={{ fontWeight: 600, fontSize: 27, color: renk, marginTop: 6, whiteSpace: "nowrap" }}>{alt}</div>
        </div>
        <Ikon t={t} bas={bas + 0.15} ad={ikon} x={1290} y={y + 75} boyut={84} zemin={renk} />
      </>
    );
  };

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const aRisk = eout(ilerle(t, K(0, "increased risk"), 0.4));
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1850])}>
        <Etiket t={t} bas={K(0, "bone density scan")} capa={[650, 690]} konum={[940, 440]} metin="SCAN TABLE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "bone density") - 0.2} metin="BONE DENSITY" x={1540} y={175} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "scan")} metin="SCAN" x={1540} y={290} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Kart t={t} bas={K(0, "women 65")} ust="WOMEN 65+" alt="SCAN RECOMMENDED" y={390} renk={RENK.yesil} ikon="onay" />
      <Kart t={t} bas={K(0, "younger women")} ust="YOUNGER WOMEN" alt="AFTER MENOPAUSE" y={565} renk={RENK.yesil} ikon="onay" />
      <div style={{ position: "absolute", left: 1640, top: 690, opacity: aRisk, background: RENK.altin, color: "#fff", borderRadius: 999,
        padding: "6px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 22, whiteSpace: "nowrap" }}>HIGHER RISK</div>
      <Kart t={t} bas={K(1, "For men")} ust="MEN: ASK YOUR DOCTOR" alt="EVIDENCE INSUFFICIENT" y={750} renk={RENK.altin} ikon="soru" />
      <KaynakEtiketi t={t} bas={0.4} metin="US Preventive Services Task Force" />
    </>
  );
};

export default S51;
