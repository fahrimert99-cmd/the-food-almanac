// Sahne 24 — EFSA ve Almanya: BPA sınırında uzman görüş ayrılığı.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(0, "sharply"), tBan = K(0, "ban"), tAyri = K(1, "Not every"), tAlm = K(2, "Germany's"), tYuk = K(2, "much higher");
  const kart = (bas: number, y: number, renk: string, ust: string, ana: string, altBas: number, alt: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    const a = eout(ilerle(t, altBas, 0.45));
    return al <= 0 ? null : (
      <div style={{ position: "absolute", left: 1120, top: y, width: 700, height: 176, transform: `scale(${sc})`, opacity: al,
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, boxShadow: "0 10px 26px rgba(48,40,34,0.16)",
        padding: "20px 30px", boxSizing: "border-box" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 62, lineHeight: 1.25, color: renk, whiteSpace: "nowrap" }}>{ana}</div>
        {alt && <div style={{ position: "absolute", right: 26, bottom: 26, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 24,
          color: "#fff", background: renk, borderRadius: 999, padding: "5px 16px" }}>{alt}</div>}
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        {/* sağ yarıdaki beyaz ton sol yarının kremine eşitlenir */}
        <div style={{ position: "absolute", left: 1006, top: 0, width: 914, height: 1080, background: "#FAF7EB", mixBlendMode: "multiply",
          clipPath: "polygon(0 0, 914px 0, 914px 1080px, 150px 1080px, 150px 992px, 228px 984px, 228px 958px, 102px 750px, 0 750px)" }} />
        <Etiket t={t} bas={K(0, "European Food")} bitis={tBan - 0.2} capa={[540, 280]} konum={[860, 170]} metin="EUROPE" renk={RENK.lacivert} />
        <Etiket t={t} bas={tBan} capa={[845, 640]} konum={[900, 440]} metin="FOOD CONTACT" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={tAyri} satirlar={s.meta.baslik!.satirlar} x={1140} y={190} boyut={112} />
      {kart(tAz, 420, RENK.mercan, "EFSA · TOLERABLE DAILY AMOUNT", "SHARPLY LOWER ↓", tBan, "EU: BPA BAN")}
      {kart(tAlm, 630, RENK.koyuYesil, "GERMANY · RISK INSTITUTE", "MUCH HIGHER LIMIT ↑", tYuk, "")}
    </>
  );
};

export default S24;
