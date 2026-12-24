// Sahne 12 — yer fıstığı haftada 2+: –13% kalp-damar, –15% koroner; koroner hastalık tanımı.
import React from "react";
import { BaslikBlok, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, Etiket, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const tDaralma = K(1, "narrowing"), tKalp = K(1, "feed the heart"), tKriz = K(1, "heart attacks");
  const degis = c[1].bas - 0.1;
  const p = eout(ilerle(t, degis + 0.1, 0.5));
  const dar = eout(ilerle(t, tDaralma, 1.6));
  // şematik damar: duvar içe doğru kalınlaşır
  const ic = 70 * dar;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        <Etiket t={t} bas={K(0, "peanuts")} capa={[560, 330]} konum={[930, 190]} metin="PEANUTS" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "two or more")} bitis={degis} satirlar={b?.satirlar ?? []} x={1560} y={190} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "13 percent")} bitis={degis} vurgu="–13%" not="cardiovascular disease" x={1560} y={440} genislik={500} boyut={96} />
      <VurguRozet t={t} bas={K(0, "15 percent")} bitis={degis} vurgu={b?.vurgu ?? "–15%"} not={b?.not} x={1560} y={660} genislik={500}
        boyut={120} renk={RENK.koyuYesil} />
      {p > 0 && (
        <div style={{ opacity: p }}>
          <BaslikBlok t={t} bas={c[1].bas} satirlar={["CORONARY", "DISEASE"]} x={1560} y={190} boyut={100} hiza="orta" />
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <rect x={1270} y={440} width={580} height={230} rx={40} fill="#E9A08F" stroke={RENK.murekkep} strokeWidth={4} />
            <rect x={1270} y={470} width={580} height={170} fill="#B8402F" />
            <path d={`M1360 470 C1470 470 1490 ${470 + ic} 1560 ${470 + ic} C1630 ${470 + ic} 1650 470 1760 470 Z`} fill="#E3C46A" stroke={RENK.altin} strokeWidth={4} />
            <path d={`M1360 640 C1470 640 1490 ${640 - ic * 0.7} 1560 ${640 - ic * 0.7} C1630 ${640 - ic * 0.7} 1650 640 1760 640 Z`} fill="#E3C46A" stroke={RENK.altin} strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 1270, width: 580, top: 405, textAlign: "right", fontFamily: INTER, fontWeight: 700,
            fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
          {[
            { bas: tDaralma, y: 700, metin: "NARROWED ARTERIES", renk: RENK.altin },
            { bas: tKalp, y: 775, metin: "THAT FEED THE HEART", renk: RENK.koyuYesil },
            { bas: tKriz, y: 850, metin: "USUAL CAUSE OF HEART ATTACKS", renk: RENK.mercan },
          ].map((o) => (
            <div key={o.metin} style={{ position: "absolute", left: 1210, width: 700, top: o.y, textAlign: "center",
              opacity: eout(ilerle(t, o.bas, 0.5)), fontFamily: INTER, fontWeight: 800, fontSize: 32, color: o.renk }}>{o.metin}</div>
          ))}
        </div>
      )}
    </>
  );
};

export default S12;
