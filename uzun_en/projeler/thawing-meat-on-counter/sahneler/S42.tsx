// Sahne 42
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const pk = eout(ilerle(t, K(1, "start to cook"), 0.8));
  const pb = eout(ilerle(t, K(1, "middle is icy"), 0.8));
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 40, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {/* pişen kenar: turuncu halka; buzlu orta: mavi leke */}
          <path d="M 300 520 C 330 440, 500 420, 640 330 C 780 300, 930 360, 945 440 L 940 590 C 900 660, 800 670, 770 700 C 700 790, 480 790, 340 660 C 310 620, 295 560, 300 520 Z"
            fill="none" stroke="#E0782F" strokeWidth={16} strokeLinejoin="round" opacity={0.85 * pk} />
          <ellipse cx={610} cy={505} rx={150} ry={85} fill="#5B9BD5" opacity={0.55 * pb} />
          <ellipse cx={610} cy={505} rx={150} ry={85} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 10" opacity={pb} />
        </svg>
        <Etiket t={t} bas={K(1, "Edges")} capa={[320, 540]} konum={[300, 200]} metin="EDGES COOK" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(1, "middle is icy")} capa={[610, 505]} konum={[900, 180]} metin="ICY MIDDLE" renk={RENK.lacivert} boyut={34} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Microwaves")} satirlar={b.satirlar} x={1560} y={320} boyut={136} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "danger zone")} vurgu="DANGER ZONE" not="parts of the meat" x={1560} y={640} boyut={68} genislik={460} renk={RENK.mercan} />
      <div style={{ position: "absolute", right: 60, bottom: 140, opacity: pk, fontFamily: INTER, fontWeight: 700,
        fontSize: 22, letterSpacing: 3, color: RENK.gri }}>ILLUSTRATIVE</div>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S42;
