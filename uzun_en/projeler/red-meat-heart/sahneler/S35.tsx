import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ekran koordinatında yaylanarak gelen hap (merkez x,y)
const PopHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.yesil, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Sahne 35 — kırmızı et yerine kuruyemiş, fasulye, soya.
const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tUyari = K(1, "mostly");
  const a = eout(ilerle(t, tUyari, 0.5));
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1840])}>
        <Etiket t={t} bas={K(0, "nuts")} capa={[400, 450]} konum={[280, 210]} metin="NUTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "beans")} capa={[830, 400]} konum={[780, 190]} metin="BEANS" renk={RENK.yesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <PopHap t={t} bas={K(0, "red meat")} x={620} y={905} metin="SWAP OUT: 1 SERVING RED MEAT" renk={RENK.mercan} />
      <PopHap t={t} bas={K(0, "soy")} x={1100} y={905} metin="SOY" />
      <BaslikBlok t={t} bas={0.4} satirlar={b.satirlar} x={1540} y={200} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "14") - 0.1} vurgu={b.vurgu!} not={b.not} x={1540} y={410} genislik={560} boyut={140}
        renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1540, top: 700, transform: `translate(-50%, ${(1 - a) * 14}px)`, opacity: a, width: 560,
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 22, padding: "16px 20px", textAlign: "center",
        fontFamily: INTER, color: RENK.lacivert, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
        <div style={{ fontWeight: 800, fontSize: 36 }}>MOSTLY WHITE MEN</div>
        <div style={{ fontWeight: 600, fontSize: 28, marginTop: 6, opacity: eout(ilerle(t, K(1, "may not"), 0.4)) }}>
          may not apply to everyone
        </div>
      </div>
    </>
  );
};

export default S35;
