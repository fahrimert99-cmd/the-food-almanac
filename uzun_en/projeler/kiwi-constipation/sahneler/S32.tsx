// Sahne 32 — terazide iki yeşil kivi: lif miktarı ve süngerimsi davranış.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Parcaciklar, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const CX = 872, CY = 719;

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "what stands out");
  const ibre = -40 + 75 * einout(ilerle(t, K(0, "two fruit"), 1.2));
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 30, 1760])}>
        {/* kadrandaki bozuk rakamlar temiz bir kadranla örtülür */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={CX} cy={CY} r={143} fill="#EFEBDD" stroke="#4A443C" strokeWidth={3} />
          {Array.from({ length: 48 }, (_, i) => (
            <line key={i} x1={CX} y1={CY - 134} x2={CX} y2={CY - (i % 4 ? 122 : 110)} stroke="#2B2722"
              strokeWidth={i % 4 ? 2 : 4} transform={`rotate(${i * 7.5} ${CX} ${CY})`} />
          ))}
          <g transform={`rotate(${ibre} ${CX} ${CY})`}>
            <line x1={CX} y1={CY + 28} x2={CX} y2={CY - 104} stroke="#2B2722" strokeWidth={6} strokeLinecap="round" />
          </g>
          <circle cx={CX} cy={CY} r={15} fill="#55504A" stroke="#2B2722" strokeWidth={4} />
        </svg>
        <Etiket t={t} bas={K(0, "green kiwi")} bitis={b1 - 0.2} capa={[640, 260]} konum={[330, 200]} metin="GREEN KIWI" renk={RENK.yesil} />
        <Parcaciklar t={t} bas={K(1, "water")} kaynak={[1480, 420]} hedef={[900, 270]} adet={30} renk="#6FA8C9" boyut={8} tohum="s32" />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <VurguRozet t={t} bas={K(0, "3 grams")} vurgu="≈ 3 g" not="fiber in every 100 g" x={300} y={480} bitis={b1 - 0.2} />
      <VurguRozet t={t} bas={K(0, "6 grams")} vurgu="≈ 6 g" not="fiber in two fruit" x={1570} y={330} renk={RENK.koyuYesil} bitis={b1 - 0.2} />
      <BaslikBlok t={t} bas={K(1, "fiber behaves")} satirlar={["MEETS WATER"]} x={1530} y={250} hiza="orta" boyut={88} />
      <BaslikBlok t={t} bas={K(1, "small sponge")} satirlar={["LIKE A SPONGE"]} x={1530} y={370} hiza="orta" boyut={72} renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S32;
