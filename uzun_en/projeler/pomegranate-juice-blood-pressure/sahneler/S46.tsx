// Sahne 46 — böbrek hastaları için National Kidney Foundation notu.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, ust: string, altBas: number, alt: string, renk: string, y: number, ek?: { bas: number; metin: string }) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1250, top: y, width: 610, height: ek ? 230 : 180, opacity: al, transform: `scale(${sc})`,
        background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 26, textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ paddingTop: 22, fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert }}>{ust}</div>
        <div style={{ opacity: eout(ilerle(t, altBas, 0.4)), fontFamily: ANTON, fontSize: 58, lineHeight: 1.4, color: renk }}>{alt}</div>
        {ek && <div style={{ opacity: eout(ilerle(t, ek.bas, 0.4)), fontFamily: INTER, fontWeight: 600, fontSize: 28, color: RENK.lacivert }}>{ek.metin}</div>}
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/46" sinirla={false} pencere={kameraYolu(t, s.sure, [290, 0, 1920], [320, 30, 1850])}>
        <Etiket t={t} bas={K(0, "Kidney")} capa={[560, 500]} konum={[560, 210]} metin="KIDNEY" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "pomegranate")} capa={[1200, 660]} konum={[1080, 250]} metin="POMEGRANATE" renk={RENK.mercan} />
      </Kamera>
      <Panel a={1} genislik={760} opak={0.99} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "National")} />}
      {kart(K(0, "hemodialysis"), "ON HEMODIALYSIS", K(0, "limit"), "MAY NEED TO LIMIT", RENK.altin, 140)}
      {kart(K(0, "kidney transplant"), "KIDNEY TRANSPLANT", K(0, "avoid"), "MAY NEED TO AVOID", RENK.mercan, 370,
        { bas: K(0, "medicine interactions"), metin: "medicine interactions" })}
      {kart(K(1, "any kidney disease"), "ANY KIDNEY DISEASE", K(1, "ask first"), "ASK FIRST", RENK.yesil, 660)}
    </>
  );
};

export default S46;
