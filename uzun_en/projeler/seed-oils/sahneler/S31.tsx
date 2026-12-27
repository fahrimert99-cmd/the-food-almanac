// Sahne 31 — en çok bitkisel yağ: %16 daha düşük; günde 10 g tereyağı yerine yağ: %17 daha düşük (ilişki).
// Şişedeki bozuk etiket yazısı düz etiketle örtülür.
import React from "react";
import { AdimAkisi, ANTON, Baslik, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t16 = K(0, "16 percent"), t2 = c[1].bas, tGun = K(1, "10 grams"), tKasik = K(1, "under a tablespoon");
  const tYag = K(1, "for oil"), t17 = K(1, "17 percent");
  const fazA = sol(t, t2 - 0.25);
  const aK = eout(ilerle(t, tKasik, 0.5));
  const yaglar = [["OLIVE", K(0, "olive")], ["SOYBEAN", K(0, "soybean")], ["CANOLA", K(0, "canola")]] as const;
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M 738 750 Q 805 757 872 750 L 872 892 Q 805 902 728 892 L 736 815 Z" fill="#EFDFAE" stroke={RENK.murekkep} strokeWidth={2.5} />
          <circle cx={806} cy={822} r={30} fill="#E2B04A" opacity={0.8} />
        </svg>
      </Kamera>
      <Baslik t={t} bas={0.4} metin="MOST PLANT OILS" x={1440} y={190} boyut={100} hiza="orta" renk={RENK.lacivert} bitis={t2 - 0.25} />
      {yaglar.map(([ad, bas], i) => {
        const [sc, al] = pop(t, bas, 0.45);
        return <div key={ad} style={{ position: "absolute", left: 1180 + i * 260, top: 320, transform: `translate(-50%,0) scale(${sc})`,
          opacity: al * fazA, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "10px 24px",
          fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep, whiteSpace: "nowrap" }}>{ad}</div>;
      })}
      <VurguRozet t={t} bas={t16} bitis={t2 - 0.25} vurgu="–16%" not="death rate, an association" x={1440} y={470} genislik={480} renk={RENK.yesil} />
      <Baslik t={t} bas={t2} metin={b.satirlar[0]} x={1440} y={190} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <AdimAkisi t={t} x={1440} y={360} boyut={34} numarali={false}
        adimlar={[{ bas: tGun, metin: "10 g BUTTER / DAY", renk: RENK.altin }, { bas: tYag, metin: "OIL", renk: RENK.yesil }]} />
      <div style={{ position: "absolute", left: 1440, top: 420, transform: "translateX(-50%)", opacity: aK, whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 700, fontSize: 28, color: RENK.gri }}>under a tablespoon</div>
      <VurguRozet t={t} bas={t17} vurgu={b.vurgu!} not={b.not} x={1440} y={520} genislik={480} boyut={150} renk={RENK.yesil} />
      <div style={{ position: "absolute", left: 1440, top: 830, transform: "translateX(-50%)", opacity: eout(ilerle(t, t17 + 0.6, 0.5)),
        fontFamily: ANTON, fontSize: 40, color: RENK.lacivert, whiteSpace: "nowrap" }}>LINKED, NOT PROVEN</div>
    </>
  );
};

export default S31;
