// Sahne 37 — uzun yol: ~200.000 sağlık çalışanı, 26 yıla dek, 31.000+ kanser.
import React from "react";
import { Etiket, Hap, IkonYol, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// yol üzerindeki "tekrar soruldu" işaretleri (görsel koordinatı)
const YOL: [number, number][] = [[935, 815], [945, 715], [865, 610], [840, 500], [975, 415]];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSor = K(2, "asked about diet");
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [20, 10, 1800], [90, 40, 1710])}>
        {/* alttaki sahte yazıyı kâğıt yamasıyla kapat */}
        <div style={{ position: "absolute", left: 830, top: 1005, width: 270, height: 75, background: "#F2F0E8", filter: "blur(6px)" }} />
        <Etiket t={t} bas={K(0, "real people")} capa={[1400, 560]} konum={[1640, 440]} metin="RICE" renk={RENK.altin} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {YOL.map(([x, y], i) => {
            const [sc, al] = pop(t, tSor + i * 0.4, 0.4);
            return (
              <g key={i} opacity={al} transform={`translate(${x} ${y}) scale(${sc})`}>
                <circle r={26} fill={RENK.yesil} stroke="#fff" strokeWidth={5} />
                <g transform="translate(-17 -17)"><IkonYol ad="onay" boyut={34} renk="#fff" kalinlik={7} /></g>
              </g>
            );
          })}
        </svg>
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(1, "200,000")} vurgu="≈200,000" not="American health professionals" x={420} y={125} boyut={92} genislik={440} />
      <VurguRozet t={t} bas={K(1, "26 years") - 0.3} vurgu="UP TO 26" not="years of follow-up" x={960} y={125} boyut={92} genislik={420} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "31,000")} vurgu="31,000+" not="cancers recorded" x={1500} y={125} boyut={92} genislik={420} renk={RENK.lacivert} />
      {(() => {
        const [sc, al] = pop(t, tSor, 0.5);
        return (
          <div style={{ position: "absolute", left: 360, top: 850, opacity: al, transform: `translate(-50%, 0) scale(${sc})` }}>
            <Hap metin="DIET ASKED REPEATEDLY" renk={RENK.yesil} />
          </div>
        );
      })()}
    </>
  );
};

export default S37;
