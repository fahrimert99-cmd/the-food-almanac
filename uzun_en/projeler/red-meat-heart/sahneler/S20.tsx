// Sahne 20 — jambonlu sandviç ve tansiyon aleti: sodyum ve tansiyon.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tS = K(0, "sodium"), tB = K(1, "raise blood");
  const zincir = [
    { bas: K(1, "Too much"), metin: "TOO MUCH SODIUM", renk: RENK.altin },
    { bas: tB, metin: "BLOOD PRESSURE ↑", renk: RENK.mercan },
    { bas: K(1, "heart disease"), metin: "HEART DISEASE + STROKE", renk: RENK.lacivert },
  ];
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [40, 80, 1750])}>
        <Etiket t={t} bas={K(0, "Processed meat")} metin="PROCESSED MEAT" capa={[300, 560]} konum={[360, 190]} renk={RENK.mercan} />
        <Etiket t={t} bas={tB} metin="PRESSURE GAUGE" capa={[1140, 720]} konum={[1060, 540]} renk={RENK.lacivert} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.1, 0.6))} taraf="sag" genislik={720} opak={1} />
      <BaslikBlok t={t} bas={K(0, "second problem")} satirlar={["SALT AND", "PRESSURE"]} x={1340} y={200} boyut={108} />
      <div style={{ position: "absolute", left: 1340, top: 400, opacity: eout(ilerle(t, tS, 0.4)), fontFamily: INTER, fontWeight: 800,
        fontSize: 34, color: RENK.lacivert }}>second problem: SODIUM</div>
      {zincir.map((z, i) => {
        const [sc, al] = pop(t, z.bas, 0.5);
        return (
          <React.Fragment key={z.metin}>
            {i > 0 && <div style={{ position: "absolute", left: 1570, top: 480 + i * 140 - 56, opacity: al, fontFamily: INTER,
              fontWeight: 800, fontSize: 40, color: RENK.altin }}>↓</div>}
            <div style={{ position: "absolute", left: 1340, top: 480 + i * 140, width: 510, textAlign: "center", opacity: al,
              transform: `scale(${sc})`, background: RENK.kagitAcik, border: `3px solid ${z.renk}`, borderRadius: 999, padding: "18px 0",
              fontFamily: INTER, fontWeight: 800, fontSize: 31, color: RENK.murekkep, whiteSpace: "nowrap" }}>{z.metin}</div>
          </React.Fragment>
        );
      })}
    </>
  );
};

export default S20;
