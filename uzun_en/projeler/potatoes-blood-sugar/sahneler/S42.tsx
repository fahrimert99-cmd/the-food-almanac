// Sahne 42 — çeşit ve yöntem; diyabet çalışmaları tatlı patatesi ayrı incelemedi.
import React from "react";
import { AbsoluteFill, ANTON, Img, INTER, Liste, Panel, RENK, SP, einout, eout, ilerle, kelimeZamani, pop, sol, staticFile } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; bitis?: number; y: number; children: React.ReactNode; renk?: string }> = ({
  t, bas, bitis = 1e9, y, children, renk = RENK.lacivert,
}) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: 1335, top: y, width: 530, boxSizing: "border-box", opacity: al * sol(t, bitis),
      transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "18px 22px",
      textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>{children}</div>
  );
};
const buyuk = (renk: string, boyut = 72): React.CSSProperties => ({ fontFamily: ANTON, fontSize: boyut, lineHeight: 1.12, color: renk });
const kucuk: React.CSSProperties = { fontFamily: INTER, fontWeight: 800, fontSize: 28, lineHeight: 1.3, color: RENK.lacivert };

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const z = einout(ilerle(t, 0, s.sure + 0.7));
  const b1 = K(1, "big diabetes"), b2 = K(2, "Choose");
  return (
    <AbsoluteFill style={{ backgroundColor: "#F3F4EC" }}>
      {/* kasa sola kaydırılır, sağ sütun yazılara kalır */}
      <Img src={staticFile("img/tam/42.jpg")} style={{ position: "absolute", left: -250, top: 0, width: 1920, height: 1080,
        transform: `scale(${1 + 0.05 * z})`, transformOrigin: "45% 55%" }} />
      <Panel a={eout(ilerle(t, 0, 0.3))} genislik={640} opak={0.97} />
      <Kart t={t} bas={K(0, "variety")} bitis={b1 - 0.2} y={300} renk={RENK.yesil}><div style={buyuk(RENK.koyuYesil)}>VARIETY</div></Kart>
      <Kart t={t} bas={K(0, "method")} bitis={b1 - 0.2} y={470} renk={RENK.yesil}><div style={buyuk(RENK.koyuYesil)}>METHOD</div></Kart>
      <Kart t={t} bas={b1} bitis={b2 - 0.2} y={210}>
        <div style={buyuk(RENK.lacivert, 60)}>BIG DIABETES STUDIES</div>
      </Kart>
      <Kart t={t} bas={K(1, "did not examine")} bitis={b2 - 0.2} y={350} renk={RENK.altin}>
        <div style={kucuk}>sweet potatoes not examined separately</div>
      </Kart>
      <Kart t={t} bas={K(1, "lower your")} bitis={b2 - 0.2} y={510} renk={RENK.altin}>
        <div style={buyuk(RENK.altin, 66)}>LONG-TERM RISK?</div>
        <div style={kucuk}>we cannot say they lower it</div>
      </Kart>
      <Liste t={t} isaret="onay" x={1340} y={330} aralik={130} boyut={38} genislik={530} ogeler={[
        { bas: b2, metin: "Choose one you enjoy" },
        { bas: K(2, "how it is cooked"), metin: "How it is cooked" },
        { bas: K(2, "what goes"), metin: "What goes with it" },
      ]} />
    </AbsoluteFill>
  );
};

export default S42;
