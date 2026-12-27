// Sahne 51
import React from "react";
import { Kamera, kameraYolu, kelimeZamani, RENK, SP, BaslikBlok, Etiket, Hap, VurguRozet, eout, ilerle, pop, INTER } from "../kutuphane";

const Cip: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number }> = ({
  t, bas, x, y, metin, renk = RENK.altin, boyut = 28,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Sağda başlık ve yatma saatinden geriye sayan zaman çizgisi
const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  const x0 = 1080, x1 = 1760, y = 560;
  const pl = eout(ilerle(t, K(1, "backward"), 0.9));
  const pa = eout(ilerle(t, K(2, "three"), 0.6));
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        <Etiket t={t} bas={K(1, "clock")} bitis={K(2, "Aim")} capa={[560, 400]} konum={[830, 270]} metin="NOT THE WALL CLOCK" renk={RENK.mercan} />
      </Kamera>
      <Hap metin="STEP 1" renk={RENK.altin} boyut={30} style={{ position: "absolute", left: 56, top: 44, opacity: eout(ilerle(t, 0.05, 0.4)) }} />
      <BaslikBlok t={t} bas={K(2, "finish")} satirlar={m.satirlar} x={(x0 + x1) / 2} y={180} boyut={108} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {pl > 0 && <line x1={x1} y1={y} x2={x1 - (x1 - x0) * pl} y2={y} stroke={RENK.lacivert} strokeWidth={8} strokeLinecap="round" strokeDasharray="18 14" />}
        {pa > 0 && <line x1={x0} y1={y} x2={x0 + (x1 - x0) * pa} y2={y} stroke={RENK.altin} strokeWidth={14} strokeLinecap="round" />}
        {pl > 0 && <circle cx={x1} cy={y} r={20} fill={RENK.lacivert} />}
        {t >= K(2, "dinner") && <circle cx={x0} cy={y} r={20} fill={RENK.yesil} />}
      </svg>
      <Cip t={t} bas={K(1, "bedtime")} x={x1 - 50} y={490} metin="YOUR BEDTIME" renk={RENK.lacivert} />
      <Cip t={t} bas={K(2, "dinner")} x={x0 + 30} y={490} metin="DINNER" renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(2, "three")} vurgu={m.vurgu!} not={m.not} x={(x0 + x1) / 2} y={620} boyut={130} genislik={440} />
      <div style={{ position: "absolute", left: x0, width: x1 - x0, top: 850, textAlign: "center", opacity: eout(ilerle(t, K(2, "about"), 0.4)),
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>about three hours</div>
    </>
  );
};

export default S51;
