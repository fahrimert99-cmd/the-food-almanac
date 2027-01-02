// Sahne 54 — özet: aşırı ısınma, orta ateş, tavayı ne zaman değiştirmeli.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, Liste, Panel, RENK, SP, Baslik, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "overheating"), 0.5);
  const [, al2] = pop(t, K(0, "empty pan"), 0.4);
  const tDegis = K(1, "replace");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(1, "moderate")} capa={[800, 850]} konum={[330, 880]} metin="MODERATE HEAT" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 48, top: 60, width: 500, transform: `scale(${sc})`, transformOrigin: "0 0", opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "10px 0 16px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 70, lineHeight: 1.2, color: RENK.mercan }}>OVERHEATING</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: RENK.lacivert, opacity: al2 }}>
          ESPECIALLY AN EMPTY PAN
        </div>
      </div>
      <Panel a={eout(ilerle(t, tDegis - 0.2, 0.5))} taraf="sag" genislik={700} />
      <Baslik t={t} bas={tDegis} metin="REPLACE IF" x={1420} y={330} boyut={82} renk={RENK.koyuYesil} />
      <Liste t={t} x={1420} y={420} aralik={96} boyut={34} genislik={460} isaret="onay" ogeler={[
        { bas: K(1, "flaking"), metin: "FLAKING", renk: RENK.mercan },
        { bas: K(1, "deeply"), metin: "DEEPLY SCRATCHED", renk: RENK.mercan },
        { bas: K(1, "warped"), metin: "WARPED", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S54;
