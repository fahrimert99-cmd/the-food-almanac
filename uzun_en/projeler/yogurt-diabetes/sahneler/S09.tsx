// Sahne 9 — yıllar süren gelişim: uzun takip çizgisi ile birkaç haftalık deneme kıyası.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Ikon, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const X0 = 960, X1 = 1830, Y = 405;

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYil = K(0, "over years"), tTakip = K(1, "follow people"), tUzun = K(1, "very long time");
  const tHafta = K(2, "few weeks"), tYogurt = K(2, "yogurt"), tYok = K(2, "can't answer");
  const pUzun = einout(ilerle(t, tTakip, tUzun - tTakip + 0.6));
  const aEks = eout(ilerle(t, tTakip - 0.1, 0.4));
  const aH = eout(ilerle(t, tHafta, 0.5));
  const yazi: React.CSSProperties = { position: "absolute", fontFamily: INTER, fontWeight: 800, whiteSpace: "nowrap" };
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={tYogurt - 0.05} capa={[1470, 720]} konum={[1640, 560]} metin="YOGURT" renk={RENK.altin} boyut={28} />
      </Kamera>
      <BaslikBlok t={t} bas={tYil - 0.1} satirlar={["OVER YEARS"]} x={1395} y={170} boyut={104} hiza="orta" renkler={[RENK.koyuYesil]} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aEks}>
          <line x1={X0} x2={X0 + (X1 - X0) * pUzun} y1={Y} y2={Y} stroke={RENK.koyuYesil} strokeWidth={12} strokeLinecap="round" />
          {Array.from({ length: 9 }, (_, k) => {
            const f = k / 8;
            return pUzun >= f ? <circle key={k} cx={X0 + (X1 - X0) * f} cy={Y} r={13} fill={RENK.kagitAcik} stroke={RENK.koyuYesil} strokeWidth={5} /> : null;
          })}
        </g>
        <g opacity={aH}>
          <rect x={X0 - 14} y={Y - 30} width={70} height={60} rx={12} fill={RENK.mercan} />
        </g>
      </svg>
      <div style={{ ...yazi, left: X1, top: Y - 70, transform: "translateX(-100%)", fontSize: 30, color: RENK.koyuYesil, opacity: eout(ilerle(t, tUzun, 0.4)) }}>
        FOLLOW PEOPLE FOR A VERY LONG TIME
      </div>
      <div style={{ ...yazi, left: X0 - 14, top: Y + 42, fontSize: 30, color: RENK.mercan, opacity: aH }}>A FEW WEEKS</div>
      <Ikon t={t} bas={tYok} ad="carpi" x={1240} y={Y + 62} boyut={70} zemin={RENK.mercan} />
      <div style={{ ...yazi, left: 1292, top: Y + 45, fontSize: 28, color: RENK.lacivert, opacity: eout(ilerle(t, tYok, 0.4)) }}>CAN’T ANSWER IT</div>
      <div style={{ ...yazi, left: X1, top: Y + 44, transform: "translateX(-100%)", fontWeight: 700, fontSize: 22, letterSpacing: 3, color: RENK.gri, opacity: aEks }}>ILLUSTRATIVE</div>
    </>
  );
};

export default S09;
