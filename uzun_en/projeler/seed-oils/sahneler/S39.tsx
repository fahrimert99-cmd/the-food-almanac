// Sahne 39 — sızma zeytinyağı; tereyağına dönmenin takası.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, ANTON, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kutu: React.FC<{ t: number; bas: number; x: number; ust: string; ana: string; renk: string }> = ({ t, bas, x, ust, ana, renk }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: 500, width: 360, height: 240, boxSizing: "border-box", opacity: al,
      transform: `scale(${sc})`, background: "#FCF8EC", border: `5px solid ${renk}`, borderRadius: 26, textAlign: "center",
      padding: "22px 16px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: 68, lineHeight: 1.15, color: renk, marginTop: 12 }}>{ana}</div>
    </div>
  );
};

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "But switching") - 0.25;
  const [sc, al] = pop(t, K(0, "fine choice"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 50, 1800])}>
        <Etiket t={t} bas={K(0, "extra virgin")} capa={[765, 730]} konum={[1040, 330]} bitis={gec} metin="EXTRA VIRGIN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "from the fruit")} capa={[400, 520]} konum={[290, 180]} bitis={gec} metin="THE FRUIT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "extra virgin")} bitis={gec} satirlar={s.meta.baslik!.satirlar} x={1860} y={440} boyut={104} hiza="sag" />
      <div style={{ position: "absolute", right: 60, top: 660, opacity: al * sol(t, gec), transform: `scale(${sc})`,
        fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.koyuYesil }}>Simply pressed. A fine choice.</div>
      <Ikon t={t} bas={K(0, "fine choice")} bitis={gec} ad="onay" x={1110} y={685} boyut={80} />
      <BaslikBlok t={t} bas={K(1, "switching")} satirlar={["BACK TO BUTTER?"]} x={1480} y={250} boyut={92} hiza="orta" />
      <div style={{ position: "absolute", left: 1480, top: 360, transform: "translateX(-50%)", whiteSpace: "nowrap",
        opacity: pop(t, K(1, "refined seed oil"), 0.5)[1], fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>
        Refined seed oil → butter
      </div>
      <Kutu t={t} bas={K(1, "small unknown")} x={1100} ust="TRADING A" ana="SMALL UNKNOWN" renk={RENK.altin} />
      <Kutu t={t} bas={K(1, "known rise")} x={1500} ust="FOR A KNOWN" ana="↑ LDL" renk={RENK.mercan} />
    </>
  );
};

export default S39;
