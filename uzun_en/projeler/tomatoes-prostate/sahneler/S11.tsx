// Sahne 11 — 2.481 tanı; en yüksek likopen alımında yaklaşık %16 daha düşük göreli risk.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop,
  sayac, sol } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSayi = K(0, "2,481");
  const tYuksek = K(1, "highest lycopene");
  const aS = eout(ilerle(t, tSayi - 0.05, 0.4)) * sol(t, K(1, "Men") - 0.3);
  const [sc, al] = pop(t, K(2, "not a promise"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [20, 14, 1870], [0, 40, 1760])}>
        <Etiket t={t} bas={tYuksek + 0.4} capa={[540, 430]} konum={[880, 190]} metin="LYCOPENE INTAKE" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 1220, width: 600, top: 270, textAlign: "center", opacity: aS }}>
        <div style={{ fontFamily: ANTON, fontSize: 190, lineHeight: "220px", color: RENK.lacivert }}>
          {Number(sayac(t, tSayi - 0.05, 2481, 1.0)).toLocaleString("en-US")}
        </div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 38, letterSpacing: 3, color: RENK.koyuYesil }}>MEN DIAGNOSED</div>
      </div>
      <BaslikBlok t={t} bas={tYuksek} satirlar={["MOST LYCOPENE"]} x={1520} y={230} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "16 percent")} vurgu="–16%" not="vs the lowest intake" x={1520} y={320} genislik={460} boyut={150} />
      <Not t={t} bas={K(2, "relative difference")} metin="A relative difference between two groups" x={1520} y={630} boyut={36} hiza="orta" genislik={520} />
      <div style={{ position: "absolute", left: 1520, top: 780, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 32px", fontFamily: INTER, fontWeight: 800, fontSize: 30,
        letterSpacing: 2 }}>NOT A PERSONAL PROMISE</div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S11;
