// Sahne 21 — genç grupta 12 haftalık deneme: öğle–20:00 penceresi.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Görseldeki sahte yazıyı örten yama (görsel koordinatı)
const Yama = ({ x, y, w, h, renk }: { x: number; y: number; w: number; h: number; renk: string }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%",
    background: `radial-gradient(closest-side, ${renk} 72%, ${renk}00 100%)` }} />
);

// Ortalanmış hap: x,y = merkez
const Cip = ({ t, bas, x, y, metin, renk = RENK.altin, boyut = 30 }: { t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNoon = K(1, "noon");
  const p = eout(ilerle(t, tNoon, 0.9));
  const aE = eout(ilerle(t, tNoon - 0.1, 0.4));
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Yama x={485} y={380} w={120} h={46} renk="#f7f6ee" />
      </Kamera>
      <Cip t={t} bas={0.2} x={1440} y={140} metin={s.meta.etiket ?? ""} boyut={26} />
      <BaslikBlok t={t} bas={K(0, "younger")} bitis={tNoon - 0.2} satirlar={["A YOUNGER", "GROUP"]} x={1440} y={420} boyut={104} hiza="orta" />
      <Cip t={t} bas={K(1, "twelve week")} x={1190} y={240} metin="12 WEEKS" />
      <Cip t={t} bas={K(1, "116")} x={1445} y={240} metin="116 ADULTS" />
      <Cip t={t} bas={K(1, "average age")} x={1710} y={240} metin="AGE ≈ 46" />
      <BaslikBlok t={t} bas={tNoon} satirlar={s.meta.baslik?.satirlar ?? []} x={1440} y={380} boyut={110} hiza="orta" />
      {/* yeme penceresi çubuğu */}
      <div style={{ position: "absolute", left: 1140, top: 480, width: 600, height: 34, borderRadius: 17, background: "#E4DECF", opacity: aE }}>
        <div style={{ width: 600 * p, height: 34, borderRadius: 17, background: RENK.altin }} />
      </div>
      {["NOON", "8 PM"].map((m, i) => (
        <div key={m} style={{ position: "absolute", left: i ? 1740 : 1140, top: 526, transform: `translateX(${i ? -100 : 0}%)`,
          opacity: i ? eout(ilerle(t, K(1, "eight"), 0.4)) : aE, fontFamily: ANTON, fontSize: 42, color: RENK.lacivert }}>{m}</div>
      ))}
      <VurguRozet t={t} bas={K(1, "did not beat")} vurgu="NO BETTER" not="for weight loss than three regular meals" x={1440} y={640} genislik={640}
        renk={RENK.mercan} />
    </>
  );
};

export default S21;
