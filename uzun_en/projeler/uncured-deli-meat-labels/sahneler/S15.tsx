// Sahne 15 — USDA'nın Aralık 2020 yanıtı: planlanan değişiklik.
import React from "react";
import { BaslikBlok, Hap, INTER, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const [sk, ak] = pop(t, K(1, "propose"), 0.5);
  const sozler = [
    { metin: "“UNCURED”", bas: K(1, "uncured") },
    { metin: "“NO NITRATE ADDED”", bas: K(1, "no nitrate") },
  ];
  const [sc, al] = pop(t, K(1, "celery"), 0.5);
  return (
    <>
      {/* pencere sağ alttaki imzayı dışarıda bırakır */}
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1800], [10, 10, 1730])}>
        {/* frizdeki sahte harfler: taş rengi yama + silme çizgileri */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polygon points="301,505 453,440 456,471 311,541" fill="#BAB6AE" opacity={0.93} />
          {/* gravür taraması: düz yama gibi durmasın */}
          {Array.from({ length: 50 }, (_, k) => {
            const u = k / 50, x0 = 302 + 151 * u, y0 = 506 - 65 * u;
            return <line key={k} x1={x0} y1={y0 + 2} x2={x0 + 8} y2={y0 + 32} stroke="#4A4640" strokeWidth={0.9} opacity={0.4} />;
          })}
          <path d="M301 505 L453 440 M305 515 L454 450 M309 532 L455 463 M311 541 L456 471" stroke="#4A4640" strokeWidth={1.3} opacity={0.8} fill="none" />
        </svg>
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(1, "planned")} satirlar={b.satirlar} x={1485} y={175} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "December")} vurgu={b.vurgu!} not={b.not} x={1485} y={365} genislik={380} />
      <div style={{ position: "absolute", left: 1485, top: 610, width: 640, padding: "22px 0 28px", textAlign: "center", opacity: ak,
        transform: `translate(-50%, 0) scale(${sk})`, background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26 }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.altin }}>PROPOSE ENDING</div>
        {sozler.map((o) => {
          const a = eout(ilerle(t, o.bas, 0.4)), ciz = eout(ilerle(t, o.bas + 0.6, 0.5));
          return (
            <div key={o.metin} style={{ marginTop: 14, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 42, color: RENK.lacivert }}>
              <span style={{ position: "relative" }}>
                {o.metin}
                <span style={{ position: "absolute", left: 0, top: "52%", height: 6, width: `${ciz * 100}%`, background: RENK.mercan }} />
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 1485, top: 900, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="ANY NITRITE SOURCE, CELERY INCLUDED" renk={RENK.yesil} boyut={25} />
      </div>
    </>
  );
};

export default S15;
