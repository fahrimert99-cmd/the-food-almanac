// Sahne 7 — karışık beslenme günde 1–2 g verir; kas depoları yaklaşık %60–80 dolu.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// depo göstergesi (ekran koordinatı): dikey tüp
const X = 1290, Y = 340, W = 150, H = 520;

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tDepo = K(1, "muscle stores");
  const aT = eout(ilerle(t, tDepo, 0.5));
  const p60 = eout(ilerle(t, K(1, "60"), 0.8));
  const p80 = eout(ilerle(t, K(1, "80"), 0.6));
  const aGram = sol(t, tDepo - 0.3);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "mixed diet")} bitis={tDepo - 0.3} capa={[1160, 860]} konum={[1430, 790]} metin="MIXED DIET" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "one to two grams")} bitis={tDepo - 0.3} vurgu="1–2 G" not="creatine a day, from a typical mixed diet"
        x={1400} y={330} genislik={560} boyut={170} />
      {aGram < 1 && (
        <>
          <Baslik t={t} bas={tDepo} metin={b.satirlar[0]} x={1520} y={220} boyut={110} hiza="orta" renk={RENK.lacivert} />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g opacity={aT}>
              <rect x={X} y={Y} width={W} height={H} rx={30} fill="#FCF8EC" />
              {/* %60 dolu kısım + %80'e uzanan açık aralık */}
              <rect x={X + 10} y={Y + H - H * 0.8 * p80} width={W - 20} height={H * 0.8 * p80} rx={20} fill={RENK.altin} opacity={0.4} />
              <rect x={X + 10} y={Y + H - H * 0.6 * p60} width={W - 20} height={H * 0.6 * p60} rx={20} fill={RENK.altin} />
              <rect x={X} y={Y} width={W} height={H} rx={30} fill="none" stroke={RENK.lacivert} strokeWidth={6} />
              <text x={X + W / 2} y={Y + 50} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>FULL</text>
            </g>
          </svg>
          <VurguRozet t={t} bas={K(1, "60")} vurgu={b.vurgu!} not={b.not} x={1665} y={500} genislik={440} boyut={120} />
        </>
      )}
      <KaynakEtiketi t={t} metin="ISSN position paper · 2017" bas={K(1, "position paper")} />
    </>
  );
};

export default S07;
