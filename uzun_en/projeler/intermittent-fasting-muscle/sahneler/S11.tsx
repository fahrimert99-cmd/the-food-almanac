// Sahne 11 — 6 haftalık deneme: iki grup.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, INTER, kagit, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gruplar = [
    { bas: K(0, "two groups"), ad: "GROUP 1", metinBas: K(1, "sixteen hours"), metin: "16 HOURS WITHOUT FOOD", renk: RENK.yesil },
    { bas: K(0, "two groups") + 0.2, ad: "GROUP 2", metinBas: K(2, "ate as usual"), metin: "ATE AS USUAL", renk: RENK.lacivert },
  ];
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* masanın sağdaki keskin kenarı kâğıda yumuşatılır */}
        <div style={{ position: "absolute", left: 940, top: 0, width: 980, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 115px, ${kagit(1)} 100%)` }} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "study")} y={36} />}
      <VurguRozet t={t} bas={K(0, "46")} vurgu="46" not="overweight men" x={1500} y={130} genislik={420} boyut={130} />
      <Not t={t} bas={K(0, "aged")} metin="aged 65 to 74" x={1500} y={385} hiza="orta" genislik={600} boyut={40} agirlik={800} />
      {gruplar.map((g, i) => {
        const [sc, al] = pop(t, g.bas, 0.5);
        const [sm, am] = pop(t, g.metinBas, 0.5);
        return (
          <div key={g.ad} style={{ position: "absolute", left: 1180, top: 480 + i * 160, width: 640, height: 130, opacity: al,
            transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${g.renk}`, borderRadius: 24, textAlign: "center",
            fontFamily: INTER, fontWeight: 800, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ marginTop: 16, fontSize: 24, letterSpacing: 5, color: RENK.gri }}>{g.ad}</div>
            <div style={{ marginTop: 8, fontSize: 38, color: g.renk, opacity: am, transform: `scale(${sm})` }}>{g.metin}</div>
          </div>
        );
      })}
      <Baslik t={t} bas={K(1, "six weeks")} metin="SIX WEEKS" x={1500} y={855} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S11;
