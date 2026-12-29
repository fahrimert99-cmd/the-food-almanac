// Sahne 32 — meyve lifi öne çıktı; sebze lifinde net bağ yok; ilişkiler mütevazı.
import React from "react";
import { BaslikBlok, Etiket, IkonYol, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol, VurguRozet } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tV = K(1, "vegetable fiber"), tNo = K(1, "no clear link"), tMod = K(2, "modest"), tSon = K(3, "later");
  const tIlac = K(3, "medicine habit");
  const kart = (bas: number, y: number, ust: string, alt: string, renk: string, ikon: "soru" | "uyari" | "saat") => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1650, top: y, width: 440, boxSizing: "border-box", transform: `translate(-50%, 0) scale(${sc})`,
        opacity: al, background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "18px 20px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ display: "flex", justifyContent: "center" }}><IkonYol ad={ikon} boyut={54} renk={renk} /></div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 36, color: renk }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [30, 17, 1860], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "apples")} metin="APPLES" capa={[660, 470]} konum={[330, 440]} renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "pears")} metin="PEARS" capa={[800, 300]} konum={[470, 210]} renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "prunes")} metin="PRUNES" capa={[640, 885]} konum={[310, 750]} renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={0.15} satirlar={["FRUIT", "FIBER"]} x={1650} y={200} boyut={104} hiza="orta" bitis={tV - 0.2} />
      <div style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, tV - 0.2) }}>
        <VurguRozet t={t} bas={K(0, "lower risk")} vurgu="LOWER RISK" x={1650} y={430} genislik={440} boyut={68} renk={RENK.yesil} />
      </div>
      {t >= tV && kart(tV, 180, "VEGETABLE FIBER", t >= tNo ? "NO CLEAR LINK" : "ON ITS OWN", RENK.mercan, "soru")}
      {kart(tMod, 460, "THESE LINKS", "MODEST", RENK.altin, "uyari")}
      {kart(t >= tSon ? tSon : 1e9, 700, "LATER", t >= tIlac ? "A MEDICINE HABIT" : "…", RENK.lacivert, "saat")}
    </>
  );
};

export default S32;
