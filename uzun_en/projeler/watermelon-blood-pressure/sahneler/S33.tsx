// Sahne 33 — bir su bardağı karpuzda ~300 mg sitrülin
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, kameraYolu, kelimeZamani, RENK, SP, VurguRozet } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGram = K(1, "1.9"), tCup = K(2, "one-cup"), t300 = K(2, "300");
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 0, 1840])}>
        {/* terazi kadranındaki bozuk rakamlar: temiz kadran çizilir */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={537} cy={798} r={112} fill="#D9DFC6" stroke="#6B5A2E" strokeWidth={3} />
          {Array.from({ length: 40 }, (_, i) => {
            const a = (i / 40) * Math.PI * 2, r = i % 5 ? 99 : 90;
            return <line key={i} x1={537 + Math.cos(a) * r} y1={798 + Math.sin(a) * r} x2={537 + Math.cos(a) * 106}
              y2={798 + Math.sin(a) * 106} stroke="#3A3326" strokeWidth={i % 5 ? 2 : 3.5} />;
          })}
          <line x1={541} y1={815} x2={520} y2={712} stroke="#8A2F24" strokeWidth={5} strokeLinecap="round" />
          <circle cx={537} cy={798} r={14} fill="#8A6B2C" stroke="#3A3326" strokeWidth={3} />
        </svg>
        <Etiket t={t} bas={K(1, "watermelon")} capa={[640, 330]} konum={[1010, 220]} metin="WATERMELON FLESH" renk={RENK.mercan} />
      </Kamera>
      <KaynakEtiketi t={t} bas={K(1, "Department")} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={tGram} bitis={tCup - 0.3} vurgu="1.9 MG" not="citrulline per gram of flesh" x={1390} y={420} genislik={620} boyut={130} />
      <BaslikBlok t={t} bas={tCup} satirlar={s.meta.baslik!.satirlar} x={1390} y={340} boyut={130} hiza="orta" />
      <VurguRozet t={t} bas={t300} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1390} y={460} genislik={620} boyut={150} />
    </>
  );
};
export default S33;
