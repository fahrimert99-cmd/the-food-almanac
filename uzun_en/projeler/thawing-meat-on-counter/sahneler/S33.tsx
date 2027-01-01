// Sahne 33 — Süre: 1 gün; hindi 5 pound başına 1 gün. Takvimlerdeki sahte yazılar temiz takvimle örtülür.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// köşeler: sol üst, sağ üst, sağ alt, sol alt
type P = [number, number];
const Takvim: React.FC<{ k: [P, P, P, P]; zemin: string; yol: string; sutun: number }> = ({ k, zemin, yol, sutun }) => {
  const ara = (a: P, b: P, p: number): P => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
  const nokta = (u: number, v: number) => ara(ara(k[0], k[1], u), ara(k[3], k[2], u), v).join(",");
  return (
    <g>
      <path d={yol} fill={zemin} />
      {Array.from({ length: sutun + 1 }, (_, i) => 0.03 + (0.94 * i) / sutun).map((u) => (
        <polyline key={u} points={`${nokta(u, 0.16)} ${nokta(u, 0.9)}`} stroke="#6f6a60" strokeWidth={1.4} />
      ))}
      {[0.16, 0.345, 0.53, 0.715, 0.9].map((v) => (
        <polyline key={v} points={`${nokta(0.03, v)} ${nokta(0.97, v)}`} stroke="#6f6a60" strokeWidth={1.4} />
      ))}
    </g>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tTurkey = K(2, "A turkey"), t15 = K(3, "15 pound"), tUc = K(3, "three days");
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1850])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <Takvim k={[[148, 185], [425, 226], [425, 378], [150, 381]]} zemin="#ECE9D9" sutun={7}
            yol="M148,183 L425,226 L426,382 L196,397 L186,387 L149,380 Z" />
          <Takvim k={[[645, 212], [873, 206], [872, 381], [645, 378]]} zemin="#EBE7D7" sutun={6}
            yol="M645,211 L873,205 L872,382 L645,379 Z" />
        </svg>
        <Etiket t={t} bas={K(1, "ground meat")} capa={[780, 735]} konum={[900, 885]} metin="GROUND MEAT" renk={RENK.mercan} />
        <Etiket t={t} bas={tTurkey + 0.15} capa={[430, 620]} konum={[230, 880]} metin="TURKEY" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "time") - 0.3} metin={s.meta.baslik!.satirlar[0]} x={1470} y={200} boyut={112} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "full day")} bitis={K(2, "a day") - 0.35} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1470} y={330} genislik={460} boyut={140} />
      <VurguRozet t={t} bas={K(2, "a day")} bitis={t15 - 0.3} vurgu="1 DAY" not="per 5 pounds of turkey" x={1470} y={330} genislik={460} boyut={140} />
      <VurguRozet t={t} bas={t15} vurgu="15 LB" not="turkey" x={1470} y={330} genislik={460} boyut={140} renk={RENK.lacivert} />
      {[0, 1, 2].map((i) => {
        const bas = tUc + i * 0.28;
        const [sc, al] = pop(t, bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", left: 1150 + i * 220, top: 640, width: 200, opacity: al, transform: `scale(${sc})`,
            background: RENK.kagitAcik, border: `4px solid ${RENK.koyuYesil}`, borderRadius: 22, textAlign: "center", padding: "10px 0 16px",
            boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 60, color: RENK.koyuYesil, lineHeight: 1.2 }}>DAY {i + 1}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>5 LB</div>
          </div>
        );
      })}
      {c.length > 3 && (
        <Baslik t={t} bas={K(3, "ahead") - 0.2} metin="AT LEAST 3 DAYS AHEAD" x={1470} y={870} boyut={52} hiza="orta" renk={RENK.mercan} />
      )}
    </>
  );
};

export default S33;
