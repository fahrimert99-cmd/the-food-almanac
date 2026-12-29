import React from "react";
import { AbsoluteFill, ANTON, Baslik, Etiket, INTER, Ikon, IkonYol, Kamera, KaynakEtiketi, Liste, Not, Ortu, Panel, RENK, SP, VurguRozet, BolumKarti, eout, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Sahne 16: beş diyetlik dönüşüm şeması, ardından eşit doymuş yağ.
const DIYET = ["", "", "", "", ""];

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t5 = K(0, "five diets"), t4 = K(0, "four weeks");
  const tP = K(1, "cheese diet"), tT = K(1, "butter diet"), tE = K(1, "equal"), tY = K(1, "twelve and a half");
  const vurgu = eout(ilerle(t, tP, 0.5)), vurgu2 = eout(ilerle(t, tT, 0.5));
  const kart = (x: number, ad: string, renk: string, bas: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    const p = eout(ilerle(t, tE, 0.9));
    return (
      <div style={{ position: "absolute", left: x, top: 560, width: 560, height: 300, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 28, textAlign: "center", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ marginTop: 18, fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: RENK.lacivert }}>{ad}</div>
        <div style={{ fontFamily: ANTON, fontSize: 96, lineHeight: 1.25, color: renk, opacity: eout(ilerle(t, tY, 0.4)) }}>≈ 12.5%</div>
        <div style={{ margin: "0 40px", height: 22, borderRadius: 11, background: "#E4DDCB" }}>
          <div style={{ width: `${70 * p}%`, height: 22, borderRadius: 11, background: renk }} />
        </div>
        <div style={{ marginTop: 10, fontFamily: INTER, fontWeight: 600, fontSize: 24, color: RENK.gri }}>saturated fat, % of calories</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [100, 55, 1720])} />
      <Ortu a={0.93 * eout(ilerle(t, t5 - 0.35, 0.6))} />
      <Baslik t={t} bas={t5} metin="5 DIETS, IN TURN" x={960} y={170} boyut={96} hiza="orta" renk={RENK.lacivert} />
      {DIYET.map((_, i) => {
        const [sc, al] = pop(t, t5 + 0.15 + i * 0.18, 0.45);
        const x = 420 + i * 270;
        const renk = i === 0 && vurgu > 0.5 ? RENK.altin : i === 1 && vurgu2 > 0.5 ? RENK.mercan : RENK.koyuYesil;
        const ad = i === 0 && vurgu > 0 ? "CHEESE" : i === 1 && vurgu2 > 0 ? "BUTTER" : "DIET";
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x, top: 350, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, width: 180, height: 180,
              borderRadius: "50%", background: RENK.kagitAcik, border: `8px solid ${renk}`, display: "flex", alignItems: "center",
              justifyContent: "center", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{ad}</div>
            <div style={{ position: "absolute", left: x, top: 455, transform: "translateX(-50%)", opacity: eout(ilerle(t, t4 + i * 0.1, 0.4)),
              fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.gri, whiteSpace: "nowrap" }}>4 WEEKS</div>
            {i < 4 && <div style={{ position: "absolute", left: x + 135, top: 350, transform: "translate(-50%, -50%)", opacity: al,
              display: "flex" }}><IkonYol ad="ok" boyut={52} renk={RENK.altin} /></div>}
          </React.Fragment>
        );
      })}
      {kart(630, "CHEESE DIET", RENK.altin, tP)}
      {kart(1290, "BUTTER DIET", RENK.mercan, tT)}
      <Ikon t={t} bas={tE} ad="onay" x={960} y={710} boyut={72} />
    </>
  );
};

export default S16;
