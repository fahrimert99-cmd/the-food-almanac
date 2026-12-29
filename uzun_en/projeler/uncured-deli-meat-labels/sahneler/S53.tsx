// Sahne 53 — "uncured" yine nitrit içerir; içindekiler listesine bak.
// Görseldeki saplar kereviz gibi durmuyor: yalnızca et kırpımı kullanılır.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, GorselKart, Hap, INTER, KaynakEtiketi, RENK, SP, eout, ilerle, kelimeZamani, pop, sol } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoz = K(1, "The wording"), tList = K(2, "ingredients list");
  const a1 = sol(t, tSoz - 0.25);
  const tAvg = K(0, "on average");
  const cubuk = (bas: number, ad: string, y: number, renk: string) => {
    const p = eout(ilerle(t, bas, 0.9));
    return (
      <div style={{ position: "absolute", left: 130, top: y, opacity: Math.min(1, p * 3) }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert, marginBottom: 10 }}>{ad}</div>
        <div style={{ width: 760 * p, height: 62, borderRadius: 12, background: renk }} />
      </div>
    );
  };
  const kart = (bas: number, x: number, ust: string, govde: React.ReactNode, renk: string) => {
    const [sc, al] = pop(t, bas, 0.6);
    return (
      <div style={{ position: "absolute", left: x, top: 340, width: 660, height: 400, transform: `scale(${sc})`, opacity: al,
        background: RENK.kagitAcik, border: `5px solid ${renk}`, borderRadius: 30, boxShadow: "0 16px 36px rgba(48,40,34,0.2)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
        {govde}
      </div>
    );
  };
  const [sr, ar] = pop(t, K(1, "labeling rules"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 50%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ opacity: a1 }}>
        <Baslik t={t} bas={0.1} metin="“UNCURED”" x={130} y={215} boyut={120} renk={RENK.lacivert} />
        <Baslik t={t} bas={K(0, "celery powder")} metin="made with celery powder" x={134} y={315} boyut={40} renk={RENK.gri} font="inter" agirlik={700} />
        <Baslik t={t} bas={K(0, "still contains")} metin="STILL CONTAINS NITRITE" x={130} y={420} boyut={72} renk={RENK.mercan} />
        {cubuk(tAvg, "UNCURED", 515, RENK.altin)}
        {cubuk(K(0, "as cured"), "CURED", 655, RENK.lacivert)}
        <div style={{ position: "absolute", left: 130, top: 800, opacity: eout(ilerle(t, tAvg, 0.5)), fontFamily: INTER, fontWeight: 700,
          fontSize: 30, color: RENK.lacivert }}>about the same nitrite, on average · <span style={{ color: RENK.gri }}>ILLUSTRATIVE</span></div>
        <GorselKart t={t} bas={0.3} gorsel="tam/53" kirp={[930, 450, 1450, 840]} x={1440} y={520} w={600} h={450} aci={2} />
      </div>
      <div style={{ opacity: sol(t, tList - 0.25) }}>
        <Baslik t={t} bas={tSoz} metin="THE WORDING" x={960} y={430} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
        <div style={{ position: "absolute", left: 960, top: 600, transform: `translate(-50%,-50%) scale(${sr})`, opacity: ar }}>
          <Hap metin="COMES FROM LABELING RULES" renk={RENK.altin} boyut={44} />
        </div>
      </div>
      <Baslik t={t} bas={tList} metin="INGREDIENTS TELL YOU MORE" x={960} y={220} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      {kart(tList, 230, "INGREDIENTS LIST",
        <div style={{ fontFamily: ANTON, fontSize: 76, color: RENK.koyuYesil }}>CELERY POWDER</div>, RENK.yesil)}
      {kart(K(2, "front of the package"), 1030, "FRONT OF PACKAGE",
        <div style={{ fontFamily: ANTON, fontSize: 96, color: RENK.gri }}>“UNCURED”</div>, RENK.gri)}
      <KaynakEtiketi t={t} metin="Consumer Reports tests, 2019" bas={tAvg} bitis={tSoz - 0.25} y={40} />
    </AbsoluteFill>
  );
};

export default S53;
