// Sahne 44: bir bardak vişne suyundaki şeker; etiket kontrolü; günde iki bardak.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Ikon, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const c1 = s.cumleler[1].bas, c2 = s.cumleler[2].bas;
  const aKart = eout(ilerle(t, c1, 0.5)) * sol(t, c2 - 0.35);
  const pSatir = eout(ilerle(t, K(1, "Nutrition Facts"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1780])}>
        <Etiket t={t} bas={K(0, "tart cherry juice")} bitis={c1 - 0.3} capa={[560, 330]} konum={[850, 200]} metin="TART CHERRY JUICE" renk={RENK.altin} boyut={28} />
        <Etiket t={t} bas={K(0, "natural sugar")} bitis={c1 - 0.3} capa={[800, 730]} konum={[1010, 800]} metin="SUGAR" renk={RENK.mercan} boyut={28} />
      </Kamera>
      <Baslik t={t} bas={K(0, "One cup")} bitis={c1 - 0.3} metin={b.satirlar[0]} x={1420} y={300} boyut={130} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "25")} bitis={c1 - 0.3} vurgu={b.vurgu!} not={b.not} x={1420} y={420} genislik={520} boyut={130} />
      {/* etiket kartı: sayı yok, yalnız şeker satırı vurgulanır */}
      {aKart > 0 && (
        <div style={{ position: "absolute", left: 1150, top: 220, width: 560, padding: "28px 36px 36px", opacity: aKart, background: "#FCF8EC",
          border: `4px solid ${RENK.lacivert}`, borderRadius: 18, boxShadow: "0 14px 34px rgba(48,40,34,0.2)", transform: `translateY(${(1 - aKart) * 16}px)` }}>
          <div style={{ fontFamily: ANTON, fontSize: 62, color: RENK.lacivert }}>NUTRITION FACTS</div>
          <div style={{ height: 14, background: RENK.lacivert, margin: "6px 0 26px" }} />
          {[82, 64].map((w) => <div key={w} style={{ height: 16, width: `${w}%`, background: "#D9D3C4", borderRadius: 8, marginBottom: 26 }} />)}
          <div style={{ position: "relative", padding: "10px 16px", fontFamily: INTER, fontWeight: 800, fontSize: 40, color: RENK.lacivert }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pSatir * 100}%`, background: "rgba(184,134,43,0.32)", borderRadius: 10 }} />
            <span style={{ position: "relative" }}>SUGARS</span>
          </div>
          <div style={{ height: 16, width: "72%", background: "#D9D3C4", borderRadius: 8, marginTop: 26 }} />
        </div>
      )}
      <Not t={t} bas={K(1, "your bottle")} bitis={c2 - 0.35} metin="CHECK YOUR BOTTLE" x={1430} y={750} hiza="orta" boyut={40} agirlik={800} />
      {/* iki bardak */}
      <Baslik t={t} bas={K(2, "Two cups")} metin="2 CUPS A DAY" x={1400} y={250} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1].map((i) => {
          const [sc, al] = pop(t, K(2, "Two cups") + 0.2 + i * 0.25, 0.5);
          return (
            <g key={i} opacity={al} transform={`translate(${1300 + i * 200} 460) scale(${sc})`}>
              <path d="M-62 -100 L62 -100 L46 100 L-46 100 Z" fill="#FCF8EC" stroke={RENK.lacivert} strokeWidth={6} strokeLinejoin="round" />
              <path d="M-54 -66 L54 -66 L42 90 L-42 90 Z" fill="#8E1F35" />
            </g>
          );
        })}
      </svg>
      <Not t={t} bas={K(2, "older adult trial")} metin="Amount in the older adult trial" x={1400} y={600} hiza="orta" boyut={34} />
      <Ikon t={t} bas={K(2, "blood sugar")} ad="uyari" x={1400} y={730} zemin={RENK.mercan} />
      <Not t={t} bas={K(2, "blood sugar")} metin="WATCH YOUR BLOOD SUGAR" x={1400} y={800} hiza="orta" genislik={700} boyut={38} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S44;
