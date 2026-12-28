// Sahne 46 — adım 2: bekle. Sağda 0–60 dk çizelgesi ve 60 MIN rozeti.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const X0 = 1270, X1 = 1810, Y = 520;

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const degis = c[3].bas - 0.1;
  const tAral = K(2, "30 to 60");
  const aE = eout(ilerle(t, c[2].bas, 0.5)) * sol(t, degis);
  const p = eout(ilerle(t, tAral, 0.9));
  const orta = (X0 + X1) / 2;
  const a = eout(ilerle(t, 0, 0.4));
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 34, 1810])}>
        {/* görselin sağ kenar çizgisini yumuşat */}
        <div style={{ position: "absolute", left: 1140, top: 0, width: 260, height: 1080,
          background: "linear-gradient(to right, rgba(248,246,236,0) 0px, rgb(248,246,236) 46px, rgb(248,246,236) 66px, rgba(248,246,236,0) 260px)" }} />
        <Etiket t={t} bas={K(1, "breakfast")} capa={[440, 760]} konum={[300, 910]} metin="BREAKFAST" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "coffee")} capa={[470, 420]} konum={[330, 170]} metin="COFFEE" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 1540, top: 130, transform: "translateX(-50%)", opacity: a, background: RENK.altin, color: "#fff",
        borderRadius: 999, padding: "8px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 4, whiteSpace: "nowrap" }}>STEP 2</div>
      {b && <BaslikBlok t={t} bas={K(1, "Wait")} satirlar={b.satirlar} x={1540} y={270} boyut={110} hiza="orta" />}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aE}>
          <line x1={X0} x2={X1} y1={Y} y2={Y} stroke={RENK.lacivert} strokeWidth={6} strokeLinecap="round" />
          <line x1={orta} x2={orta + (X1 - orta) * p} y1={Y} y2={Y} stroke={RENK.yesil} strokeWidth={24} strokeLinecap="round" />
          {[[X0, "0"], [orta, "30"], [X1, "60 min"]].map(([x, m]) => (
            <text key={m} x={x} y={Y + 62} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.lacivert }}>{m}</text>
          ))}
        </g>
      </svg>
      <Not t={t} bas={K(2, "label allows")} bitis={degis} metin="The label allows 30 to 60 minutes" x={1540} y={640} hiza="orta" genislik={640} boyut={32} />
      {b?.vurgu && <VurguRozet t={t} bas={K(3, "60")} vurgu={b.vurgu} not={b.not} x={1540} y={470} genislik={440} boyut={130} />}
      <Not t={t} bas={K(3, "gap the coffee study")} metin="The gap the coffee study tested" x={1540} y={750} hiza="orta" genislik={640} boyut={34} agirlik={800} />
    </>
  );
};

export default S46;
