// Sahne 20 — 2025 kadın çalışması: kaç kişi, nereden, hangi yaşta.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, KaynakEtiketi, Kamera, Not, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sayac } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYil = K(0, "2025"), tDergi = K(0, "Annals"), tSayi = K(0, "29,916"), tKadin = K(0, "women");
  const tAbd = K(0, "United States"), tPr = K(0, "Puerto Rico"), tYas = K(0, "aged"), tKatil = K(0, "when they joined");
  const pYas = eout(ilerle(t, K(0, "35 to 74"), 0.9));
  const sayi = Number(sayac(t, tSayi, 29916, 0.9)).toLocaleString("en-US");
  const aS = eout(ilerle(t, tSayi, 0.3));
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 30, 1850], [10, 90, 1720])}>
        <Etiket t={t} bas={tDergi} capa={[520, 440]} konum={[420, 250]} renk={RENK.altin} metin="MEDICAL JOURNAL" />
      </Kamera>
      {/* görselin sağındaki kâğıt ek yerini yumuşatır */}
      <Panel a={1} taraf="sag" genislik={920} opak={0.97} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={tDergi} metin={s.meta.etiket} />}
      <Baslik t={t} bas={tYil} metin="2025" x={1470} y={190} boyut={84} hiza="orta" renk={RENK.altin} />
      <div style={{ position: "absolute", left: 1470, top: 265, transform: "translateX(-50%)", opacity: aS, fontFamily: ANTON,
        fontSize: 200, lineHeight: "240px", color: RENK.lacivert, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{sayi}</div>
      <Baslik t={t} bas={tKadin} metin="WOMEN" x={1470} y={560} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={tAbd} metin="UNITED STATES" x={1470} y={640} hiza="orta" genislik={700} boyut={34} agirlik={800} />
      <Not t={t} bas={tPr} metin="+ PUERTO RICO" x={1470} y={688} hiza="orta" genislik={700} boyut={34} agirlik={800} />
      <Not t={t} bas={tYas} metin="AGED" x={1470} y={756} hiza="orta" genislik={300} boyut={26} agirlik={800} renk={RENK.altin} />
      {/* yaş aralığı çubuğu */}
      <div style={{ position: "absolute", left: 1310, top: 828, width: 380 * pYas, height: 14, borderRadius: 7, background: RENK.yesil }} />
      {[["35", 1265], ["74", 1735]].map(([y, x], i) => (
        <div key={y} style={{ position: "absolute", left: x as number, top: 835, transform: "translate(-50%,-50%)", fontFamily: ANTON,
          fontSize: 54, color: RENK.lacivert, opacity: eout(ilerle(t, K(0, "35 to 74") + i * 0.55, 0.4)) }}>{y}</div>
      ))}
      <Not t={t} bas={tKatil} metin="when they joined" x={1470} y={870} hiza="orta" genislik={500} boyut={28} />
    </>
  );
};

export default S20;
