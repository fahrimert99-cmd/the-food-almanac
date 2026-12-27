// Sahne 19 — doymuş yağ: biftek kenarı ve peynir; beslenme denemeleri.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tL = K(0, "raise"), tF = K(1, "Controlled feeding"), tD = K(1, "much more"), tU = K(1, "long-term meat");
  const kart = (bas: number, ust: string, alt: string, renk: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1290, top: y, width: 540, opacity: al, transform: `scale(${sc})`, background: RENK.kagitAcik,
        border: `3px solid ${renk}`, borderRadius: 22, padding: "16px 26px", fontFamily: INTER, color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 32 }}>{ust}</div>
        <div style={{ fontWeight: 600, fontSize: 26, color: renk }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [40, 80, 1750])}>
        <Etiket t={t} bas={K(0, "fattier")} metin="FATTIER CUTS" capa={[400, 420]} konum={[360, 230]} renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "cheese")} metin="CHEESE" capa={[1010, 700]} konum={[930, 895]} renk={RENK.altin} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={900} opak={1} />
      <BaslikBlok t={t} bas={K(0, "Saturated")} satirlar={["SATURATED", "FAT"]} x={1290} y={190} boyut={104} />
      <div style={{ position: "absolute", left: 1290, top: 385, opacity: eout(ilerle(t, K(0, "butter"), 0.4)), fontFamily: INTER,
        fontWeight: 700, fontSize: 28, color: RENK.gri }}>fattier cuts · butter · cheese</div>
      <div style={{ position: "absolute", left: 1290, top: 450, opacity: eout(ilerle(t, tL, 0.4)), display: "flex", alignItems: "center",
        gap: 16, fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.mercan }}>
        <span style={{ fontSize: 56 }}>↑</span> TENDS TO RAISE LDL
      </div>
      {kart(tF, "FEEDING TRIALS", "show it much more directly", RENK.yesil, 580)}
      {kart(tU, "LONG-TERM MEAT STUDIES", "less direct evidence", "#787882", 750)}
      <Ikon t={t} bas={tD} ad="onay" x={1830} y={580} boyut={72} />
    </>
  );
};

export default S19;
