// Sahne 44 — alışkanlık 3: kavanoz ve konservelerde sodyum.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, INTER, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const HapG: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Three"), 0.45);
  const kart = (bas: number, sayi: string, ad: string, renk: string, y: number) => {
    const [k, a] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1240, top: y, width: 600, height: 160, opacity: a, transform: `scale(${k})`, display: "flex",
        alignItems: "center", gap: 30, paddingLeft: 30, background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 92, color: renk, width: 220 }}>{sayi}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, lineHeight: 1.25, color: RENK.lacivert, whiteSpace: "pre" }}>{ad}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [10, 30, 1840])}>
        <Etiket t={t} bas={K(1, "jars")} bitis={K(2, "On the label")} capa={[580, 320]} konum={[330, 140]} metin="JARS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cans")} bitis={K(2, "On the label")} capa={[570, 740]} konum={[330, 960 - 70]} metin="CANS" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 1200, top: 130, width: 90, height: 90, borderRadius: "50%", background: RENK.altin, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 50, opacity: al, transform: `scale(${sc})` }}>3</div>
      <BaslikBlok t={t} bas={K(1, "Check")} satirlar={s.meta.baslik!.satirlar} x={1540} y={175} boyut={96} hiza="orta" />
      <Not t={t} bas={K(2, "Daily Value")} metin="% Daily Value on the label" x={1540} y={378} hiza="orta" boyut={30} genislik={600} />
      {kart(K(2, "5 percent"), "≤5%", "of the Daily Value\nis LOW", RENK.yesil, 440)}
      {kart(K(2, "20 percent"), "20%+", "of the Daily Value\nis HIGH", RENK.mercan, 630)}
      <HapG t={t} bas={K(3, "no salt")} x={1540} y={870} metin="LOOK FOR “NO SALT ADDED”" renk={RENK.koyuYesil} />
    </>
  );
};

export default S44;
