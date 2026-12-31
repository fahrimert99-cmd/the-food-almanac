import React from "react";
import { ANTON, BaslikBlok, Etiket, IkonYol, INTER, Kamera, RENK, kagit, SP, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, y: number, renk: string, ikon: "onay" | "carpi", ust: string, ana: React.ReactNode) => {
    const [sc, al] = pop(t, bas, 0.55);
    return al > 0 && (
      <div style={{ position: "absolute", left: 1100, top: y, width: 740, opacity: al, transform: `scale(${sc})`, display: "flex", gap: 24,
        alignItems: "center", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "20px 26px",
        boxSizing: "border-box", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ width: 76, height: 76, flex: "none", borderRadius: "50%", background: renk, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IkonYol ad={ikon} boyut={46} renk="#fff" />
        </div>
        <div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: renk }}>{ust}</div>
          <div style={{ fontFamily: ANTON, fontSize: 52, lineHeight: 1.18, color: RENK.lacivert }}>{ana}</div>
        </div>
      </div>
    );
  };
  const ek = eout(ilerle(t, K(1, "necessary"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1790])}>
        <Etiket t={t} bas={K(0, "look for")} capa={[500, 660]} konum={[800, 900]} metin="SALT PACKAGE" renk={RENK.altin} />
        {/* kâğıttaki silik sahte imza örtülür */}
        <div style={{ position: "absolute", left: 930, top: 735, width: 200, height: 90, background: `radial-gradient(closest-side, ${kagit(1)} 70%, ${kagit(0)} 100%)` }} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "look for") - 0.1} satirlar={["CHECK THE", "PACKAGE"]} x={1470} y={190} boyut={100} hiza="orta" />
      {kart(K(0, "this salt supplies"), 430, RENK.yesil, "onay", "IN THE UNITED STATES", <>“THIS SALT SUPPLIES<br />IODIDE”</>)}
      {kart(K(1, "does not supply"), 660, RENK.mercan, "carpi", "PLAIN SALT MUST SAY", <>IT DOES NOT<br />SUPPLY IODIDE</>)}
      <div style={{ position: "absolute", left: 1100, width: 740, top: 880, textAlign: "center", opacity: ek, fontFamily: INTER,
        fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>Iodide: a necessary nutrient</div>
    </>
  );
};

export default S27;
