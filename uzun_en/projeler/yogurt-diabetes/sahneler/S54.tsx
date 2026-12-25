// Sahne 54 — Diabetes Prevention Program: en güçlü kanıt.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol, staticFile } from "../kutuphane";

// Zamanlı hap (x,y = merkez)
const Pil: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};
// Arkalığa saplanmış fazladan kaşığı örten yama: yanındaki temiz yeşil boşluk aynalanarak döşenir
const Yama: React.FC = () => {
  const src = staticFile("img/tam/54.jpg");
  const x0 = 1497, w = 22, egim = 0.182;
  const ust = (x: number) => 283 + egim * (x - 1490); // arkalığın alt kenarı
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <clipPath id="serit54"><polygon points={`${x0},${ust(x0) + 2} ${x0 + w},${ust(x0 + w) + 2} ${x0 + w},${ust(x0 + w) + 100} ${x0},${ust(x0) + 100}`} /></clipPath>
        <clipPath id="tahta54"><polygon points="1590,268 1632,276 1632,310 1590,302" /></clipPath>
      </defs>
      {[1, 2, 3, 4, 5].map((k) => (
        // tek sayılı şeritler aynalı: dikişler görünmez
        <g key={k} transform={k % 2
          ? `matrix(-1 ${-2 * egim} 0 1 ${2 * x0 + (k + 1) * w} ${egim * (2 * x0 + (k + 1) * w)})`
          : `translate(${k * w} ${egim * k * w})`}>
          <g clipPath="url(#serit54)">
            <image href={src} width={1920} height={1080} preserveAspectRatio="none" />
          </g>
        </g>
      ))}
      <g clipPath="url(#tahta54)">
        <image href={src} x={75} y={14} width={1920} height={1080} preserveAspectRatio="none" />
      </g>
    </svg>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ikinci = K(1, "People");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 28, 1820])}>
        <Yama />
        <Etiket t={t} bas={K(1, "yogurt")} metin="YOGURT: NO SUCH TEST YET" renk={RENK.mercan} capa={[1385, 405]} konum={[900, 190]} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "strongest")} bitis={ikinci} satirlar={["STRONGEST", "PROOF"]} x={60} y={180} boyut={92} />
      <Pil t={t} bas={K(0, "randomized")} bitis={ikinci} metin="LARGE RANDOMIZED TRIAL" x={300} y={410} boyut={28} />
      <VurguRozet t={t} bas={K(0, "3,000")} vurgu="3,000+" not="high-risk adults" x={260} y={470} genislik={360} />
      <Pil t={t} bas={K(1, "by chance")} metin="GROUPS SET BY CHANCE" renk={RENK.yesil} x={300} y={200} boyut={30} />
    </>
  );
};

export default S54;
