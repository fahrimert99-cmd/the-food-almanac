// Sahne 26 — farkın ortaya çıkma zamanı; takvim sayfasındaki sahte yazı kâğıtla örtülür.
import React from "react";
import { ANTON, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { bas: K(0, "three months"), konu: K(0, "falls"), ad: "FALLS", ay: "3", renk: RENK.yesil, y: 310 },
    { bas: K(0, "five"), konu: K(0, "fractures"), ad: "FRACTURES", ay: "5", renk: RENK.koyuYesil, y: 545 },
  ];
  const [sd, ad] = pop(t, K(1, "deaths"), 0.5);
  const tAyni = K(1, "no different");
  const aAyni = eout(ilerle(t, tAyni, 0.4));
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1790])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="522,570 1046,570 1063,770 541,808" fill="#F5F2E6" />
        </svg>
        {satirlar.map((r) => {
          const a = eout(ilerle(t, r.konu, 0.4));
          const [sc, al] = pop(t, r.bas, 0.5);
          return (
            <div key={r.ad} style={{ position: "absolute", left: 530, top: r.y, width: 490, textAlign: "center", opacity: a }}>
              <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: RENK.lacivert }}>{r.ad} GAP</div>
              <div style={{ opacity: al, transform: `scale(${sc})`, fontFamily: ANTON, fontSize: 96, lineHeight: 1.2, color: r.renk }}>~{r.ay} MONTHS</div>
            </div>
          );
        })}
      </Kamera>
      <div style={{ position: "absolute", left: 1690, top: 400, width: 340, transform: `translate(-50%,0) scale(${sd})`, opacity: ad, textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "18px 10px 22px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 5, color: RENK.altin }}>DEATHS</div>
        <div style={{ opacity: aAyni, fontFamily: ANTON, fontSize: 68, lineHeight: 1.2, color: RENK.lacivert }}>NO<br />DIFFERENCE</div>
      </div>
    </>
  );
};

export default S26;
