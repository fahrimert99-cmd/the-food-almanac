// Sahne 26 — tek öğün: ekmeğe katılan chia; sonunda temsili (sayısız) eğriler.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, KaynakEtiketi, Kamera, Ortu, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, egriDeger } from "../kutuphane";

const EGRI: { ad: string; renk: string; p: [number, number][] }[] = [
  { ad: "WHITE BREAD", renk: RENK.mercan, p: [[0, 0], [30, 90], [60, 62], [90, 30], [120, 14]] },
  { ad: "+ CHIA", renk: RENK.altin, p: [[0, 0], [30, 66], [60, 48], [90, 27], [120, 14]] },
  { ad: "+ MORE CHIA", renk: RENK.koyuYesil, p: [[0, 0], [30, 44], [60, 36], [90, 23], [120, 14]] },
];
const X0 = 420, X1 = 1500, YB = 820;
const yol = (p: [number, number][], son: number) =>
  Array.from({ length: 121 }, (_, i) => Math.min(son, i)).map((m) => `${X0 + (m / 120) * (X1 - X0)},${YB - egriDeger(p, m) * 5}`).join(" ");

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGraf = K(1, "blunted");
  const bas = [tGraf, K(1, "the rise"), K(1, "more chia did")];
  const aO = eout(ilerle(t, tGraf - 0.2, 0.6));
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [80, 60, 1740])}>
        <Etiket t={t} bas={K(1, "chia baked")} bitis={tGraf - 0.3} capa={[780, 560]} konum={[330, 290]} metin="CHIA IN WHITE BREAD" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "single meal")} bitis={K(1, "In eleven")} metin="ONE MEAL:" x={76} y={190} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "signal")} bitis={K(1, "In eleven")} metin="A SIGNAL" x={76} y={290} boyut={84} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "eleven")} bitis={tGraf - 0.3} metin="11 HEALTHY ADULTS" x={76} y={180} boyut={60} renk={RENK.lacivert} />
      <Ortu a={aO * 0.95} />
      <Baslik t={t} bas={tGraf} metin="BLOOD SUGAR AFTER THE MEAL" x={960} y={180} boyut={68} hiza="orta" renk={RENK.lacivert} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: aO }}>
        <polyline points={`${X0},260 ${X0},${YB} ${X1 + 20},${YB}`} fill="none" stroke={RENK.murekkep} strokeWidth={4} />
        {EGRI.map((e, i) => {
          const p = eout(ilerle(t, bas[i], 1.0));
          return p > 0 ? <polyline key={e.ad} points={yol(e.p, 120 * p)} fill="none" stroke={e.renk} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /> : null;
        })}
      </svg>
      {EGRI.map((e, i) => (
        <div key={e.ad} style={{ position: "absolute", left: 1090, top: 300 + i * 62, opacity: eout(ilerle(t, bas[i], 0.4)), display: "flex",
          alignItems: "center", gap: 14, fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>
          <span style={{ width: 54, height: 12, borderRadius: 6, background: e.renk }} />{e.ad}
        </div>
      ))}
      <div style={{ position: "absolute", left: X0, top: YB + 20, width: X1 - X0, textAlign: "center", opacity: aO, fontFamily: INTER, fontWeight: 700, fontSize: 28, color: RENK.lacivert }}>time after eating</div>
      <div style={{ position: "absolute", right: 80, top: 880, opacity: aO * sol(t, 1e9), fontFamily: ANTON, fontSize: 28, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S26;
