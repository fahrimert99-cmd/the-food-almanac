// Sahne 24 — PROVIDE denemesi: 380 kişi, iki içecek.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, Panel, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop, sol } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t13 = K(1, "13 weeks");
  const kartlar = [
    { bas: K(1, "whey drink"), renk: RENK.yesil, ad: "WHEY DRINK", y: 430,
      ekler: [{ m: "+ VITAMIN D", bas: K(1, "vitamin") }, { m: "+ LEUCINE", bas: K(1, "leucine") }] },
    { bas: K(1, "drink with equal"), renk: RENK.gri, ad: "CONTROL DRINK", y: 690,
      ekler: [{ m: "EQUAL CALORIES", bas: K(1, "equal calories") }] },
  ];
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [40, 60, 1780])}>
        <Etiket renk={RENK.koyuYesil} t={t} bas={K(1, "whey drink")} metin="WHEY DRINK" capa={[360, 330]} konum={[680, 210]} />
        <Etiket renk={RENK.koyuYesil} t={t} bas={K(1, "vitamin")} metin="VITAMIN D" capa={[950, 840]} konum={[640, 930]} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} taraf="sag" genislik={1040} opak={0.97} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "PROVIDE")} metin="PROVIDE TRIAL" x={1480} y={220} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "380")} vurgu="380" not="older adults with sarcopenia" x={1480} y={340} genislik={520}
        boyut={170} bitis={t13 - 0.2} />
      <Baslik t={t} bas={t13} metin="13 WEEKS" x={1480} y={340} boyut={64} renk={RENK.altin} hiza="orta" />
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        return (
          <div key={k.ad} style={{ position: "absolute", left: 1180, top: k.y, width: 600, height: 220, boxSizing: "border-box",
            opacity: al * sol(t, 1e9), transform: `scale(${sc})`, background: RENK.kagitAcik, border: `4px solid ${k.renk}`,
            borderRadius: 26, padding: "22px 32px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 58, color: k.renk === RENK.gri ? RENK.lacivert : RENK.koyuYesil }}>{k.ad}</div>
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {k.ekler.map((e) => (
                <span key={e.m} style={{ opacity: eout(ilerle(t, e.bas, 0.4)), background: k.renk, color: "#fff", borderRadius: 999,
                  padding: "8px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 28, whiteSpace: "nowrap" }}>{e.m}</span>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default S24;
