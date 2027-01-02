// Sahne 53 — özet: parçacıklar dökülür; uzun vadeli etki bilinmiyor.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, x: number, ust: string, buyuk: string, renk: string, alt?: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 150, width: 430, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        textAlign: "center", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "16px 14px 18px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: alt ? 52 : 64, lineHeight: 1.2, color: renk, whiteSpace: "nowrap" }}>{buyuk}</div>
        {alt && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.lacivert }}>{alt}</div>}
      </div>
    );
  };
  const tReg = K(1, "regulators");
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Parcaciklar t={t} bas={K(0, "shed")} kaynak={[950, 520]} hedef={[1230, 760]} adet={20} aralik={0.08} kavis={-120}
          renk="#5A5550" boyut={5} hedefYayilma={130} tohum="s53" />
        <Etiket t={t} bas={K(0, "Damaged")} bitis={tReg - 0.3} capa={[800, 470]} konum={[320, 290]} metin="DAMAGED COATING" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "particles")} capa={[1215, 750]} konum={[1610, 860]} metin="TINY PARTICLES" renk={RENK.altin} />
      </Kamera>
      {kart(K(1, "long-term"), 1610, "LONG-TERM EFFECTS", t >= K(1, "unknown") ? "UNKNOWN" : "?", RENK.mercan)}
      {kart(tReg, 290, "REGULATORS", "NO HARM EXPECTED", RENK.koyuYesil, "FROM NORMAL USE")}
    </>
  );
};

export default S53;
