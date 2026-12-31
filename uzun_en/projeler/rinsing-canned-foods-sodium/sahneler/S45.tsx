// Sahne 45 — adım 2: iyice süz.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Hap, Ikon, INTER, Kamera, Not, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// kelimeyle gelen ortalanmış hap (x,y = merkez)
const HapP: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return al <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} boyut={32} />
    </div>
  );
};

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSalla = K(2, "shake"), tDk = K(2, "couple of minutes"), tCogu = K(2, "most");
  const salla = eout(ilerle(t, tSalla, 0.3)) * (1 - ilerle(t, tSalla + 1.2, 0.4));
  const dx = Math.sin((t - tSalla) * 22) * 14 * salla;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [10, 30, 1780])}>
        <Parcaciklar t={t} bas={K(1, "Drain")} kaynak={[560, 690]} hedef={[560, 930]} adet={60} aralik={0.11} omur={0.9}
          yayilma={300} kavis={40} hedefYayilma={120} renk="#6FA3BD" tohum="suz" />
        {salla > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <g transform={`translate(${dx} 0)`} stroke={RENK.altin} strokeWidth={9} fill="none" strokeLinecap="round" opacity={salla}>
              <path d="M 965 280 q 30 60 0 130" /><path d="M 1005 255 q 45 90 0 185" />
              <path d="M 70 440 q -30 60 0 130" /><path d="M 40 415 q -35 90 0 185" />
            </g>
          </svg>
        )}
        <Etiket t={t} bas={tSalla} capa={[880, 470]} konum={[1050, 650]} metin="GIVE IT A SHAKE" renk={RENK.altin} />
      </Kamera>
      <HapP t={t} bas={0.05} x={1460} y={180} metin="STEP 2" />
      <BaslikBlok t={t} bas={K(1, "Drain")} satirlar={s.meta.baslik!.satirlar} x={1460} y={330} boyut={140} hiza="orta" />
      <Ikon t={t} bas={tDk} ad="saat" x={1260} y={830} boyut={96} zemin={RENK.lacivert} />
      <div style={{ position: "absolute", left: 1330, top: 798, opacity: eout(ilerle(t, tDk, 0.4)), fontFamily: INTER, fontWeight: 800,
        fontSize: 40, color: RENK.lacivert }}>A couple of minutes</div>
      <VurguRozet t={t} bas={tCogu} vurgu="MOST" not="of the saving happened here" x={1570} y={580} genislik={460} boyut={90} />
    </>
  );
};

export default S45;
