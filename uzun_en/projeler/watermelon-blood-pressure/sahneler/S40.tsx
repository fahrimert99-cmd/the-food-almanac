// Sahne 40 — böbrek hastalığı: bir kâsenin potasyumu ve listelenen sınır (sağ sayfa boş).
import React from "react";
import { ANTON, Baslik, Etiket, Hap, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, eout, ilerle, kameraYolu,
  kelimeZamani, pop } from "../kutuphane";

const X = 1400; // sağ sayfanın ortası

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tMg = K(1, "180"), tDv = K(1, "under"), tDusuk = K(1, "lower in potassium");
  const aMg = eout(ilerle(t, tMg, 0.5)), aDv = eout(ilerle(t, tDv, 0.5));
  const [sc, al] = pop(t, tDusuk, 0.5);
  const satir = (top: number, a: number): React.CSSProperties => ({ position: "absolute", left: X - 300, width: 600, top,
    textAlign: "center", opacity: a, transform: `translateY(${(1 - a) * 14}px)`, fontFamily: INTER, fontWeight: 800, color: RENK.lacivert });
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "kidney")} capa={[830, 420]} konum={[760, 220]} metin="KIDNEYS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "One cup")} capa={[480, 730]} konum={[470, 900]} metin="ONE CUP" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "kidney")} metin="KIDNEY" x={X} y={225} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "disease")} metin="DISEASE" x={X} y={325} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      <div style={satir(392, aMg)}>
        <div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 88, lineHeight: 1.15, color: RENK.altin }}>≈ 180 MG</div>
        <div style={{ fontSize: 26, letterSpacing: 4 }}>POTASSIUM</div>
      </div>
      <div style={{ ...satir(550, aDv), fontSize: 30 }}>UNDER 5% OF DAILY VALUE</div>
      <div style={{ position: "absolute", left: X, top: 626, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="LOWER IN POTASSIUM" renk={RENK.yesil} boyut={28} />
      </div>
      <VurguRozet t={t} bas={K(1, "limit of")} vurgu={s.meta.baslik?.vurgu ?? ""} not={s.meta.baslik?.not} x={X} y={722} boyut={88} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={K(1, "National Kidney")} metin={s.meta.etiket} />}
    </>
  );
};

export default S40;
