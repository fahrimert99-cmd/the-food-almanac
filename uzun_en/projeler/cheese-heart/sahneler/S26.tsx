// Sahne 26 — hipotez; denemede günde ~4 ons çedar. Terazi kadranındaki bozuk rakamlar boş kadranla örtülür.
import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1780])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform="rotate(-9 640 783)">
            <ellipse cx={640} cy={783} rx={126} ry={103} fill="#F3F1E8" stroke={RENK.murekkep} strokeWidth={5} />
            {Array.from({ length: 24 }, (_, i) => {
              const a = (i / 24) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a);
              return <line key={i} x1={640 + c * 108} y1={783 + n * 88} x2={640 + c * 119} y2={783 + n * 97} stroke={RENK.murekkep} strokeWidth={3} />;
            })}
          </g>
          <line x1={642} y1={784} x2={628} y2={702} stroke="#8E2B20" strokeWidth={6} strokeLinecap="round" />
          <circle cx={642} cy={784} r={13} fill={RENK.murekkep} />
          {/* kadran dışındaki küçük rakam kalıntısı */}
          <ellipse cx={789} cy={794} rx={15} ry={14} fill="#F1EFE7" />
        </svg>
        <Etiket t={t} bas={K(1, "cheddar")} capa={[720, 330]} konum={[1010, 200]} metin="CHEDDAR" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "hypotheses")} bitis={K(1, "this trial") - 0.1} metin="STILL HYPOTHESES" x={1420} y={460} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(1, "this trial")} metin="in this trial" x={1420} y={235} boyut={38} hiza="orta" />
      <BaslikBlok t={t} bas={K(1, "four ounces")} satirlar={["4 OUNCES", "A DAY"]} x={1420} y={370} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "over twenty")} vurgu="20+ g" not="saturated fat in that cheese" x={1420} y={610} genislik={480} renk={RENK.mercan} />
    </>
  );
};

export default S26;
