// Sahne 8 — 51 yaş üstü günlük demir: 8 mg; menopoz öncesi kadınlarla karşılaştırma.
import React from "react";
import { ANTON, BaslikBlok, Hap, INTER, Kamera, Not, RENK, SP, VurguRozet, einout, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tKars = s.cumleler[1].bas - 0.15;
  const c1 = eout(ilerle(t, K(1, "less than half"), 0.9));
  const c2 = eout(ilerle(t, K(1, "18"), 0.9));
  const cubuk = (ad: string, deger: string, gen: number, p: number, renk: string, y: number) => (
    <div style={{ position: "absolute", left: 1170, top: y, opacity: Math.min(1, p * 3) }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.lacivert, marginBottom: 12 }}>{ad}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: gen * p, height: 74, borderRadius: 12, background: renk }} />
        <div style={{ fontFamily: ANTON, fontSize: 68, color: renk, whiteSpace: "nowrap" }}>{deger}</div>
      </div>
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])} />
      <BaslikBlok t={t} bas={K(0, "51")} satirlar={b.satirlar} x={1460} y={210} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "8")} bitis={tKars} vurgu={b.vurgu!} not={b.not} x={1460} y={340} genislik={520} boyut={150} />
      <div style={{ opacity: sol(t, tKars) }}>
        {["MEN", "WOMEN"].map((m, i) => {
          const a = eout(ilerle(t, K(0, i ? "women" : "men") - 0.05, 0.4));
          return <div key={m} style={{ opacity: a }}><div style={{ position: "absolute", left: 1340 + i * 250, top: 680, transform: "translate(-50%, -50%)" }}><Hap metin={m} renk={RENK.yesil} /></div></div>;
        })}
      </div>
      <div style={{ opacity: einout(ilerle(t, tKars + 0.3, 0.4)) }}>
        {cubuk("AGE 51+", "8 MG", 230, c1, RENK.yesil, 390)}
        {cubuk("WOMEN BEFORE MENOPAUSE", "18 MG", 500, c2, RENK.altin, 570)}
      </div>
      <Not t={t} bas={K(1, "recommended")} metin="recommended per day" x={1170} y={750} boyut={30} />
    </>
  );
};

export default S08;
