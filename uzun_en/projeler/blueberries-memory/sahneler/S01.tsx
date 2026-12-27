// Sahne 1 — açılış: kâse + gözlük solda, sağdaki boş kâğıtta deneme bilgileri.
import React from "react";
import { BaslikBlok, INTER, Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, eout, ilerle, kagit, kameraYolu,
  kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tAdet = K(1, "37 older adults");
  const tGun = K(1, "daily cup");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 130, 1680], [0, 145, 1620])}>
        {/* görselin sağ kenarını ve kâğıda geçişi yumuşat */}
        <div style={{ position: "absolute", left: 930, top: 0, width: 246, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 98%)` }} />
        <div style={{ position: "absolute", left: 1164, top: 0, width: 756, height: 1080, background: kagit(1) }} />
        <Etiket t={t} bas={K(1, "blueberries")} capa={[610, 420]} konum={[200, 340]} metin="BLUEBERRIES" renk={RENK.lacivert} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "In a trial")} />}
      <Baslik t={t} bas={K(0, "over 60")} bitis={tAdet - 0.25} metin="OVER 60?" x={1610} y={430} boyut={130} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tAdet} bitis={tGun - 0.25} metin="37" x={1610} y={370} boyut={220} hiza="orta" renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "older adults")} bitis={tGun - 0.25} metin="OLDER ADULTS" x={1610} y={540} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <BaslikBlok t={t} bas={tGun} satirlar={b.satirlar} x={1610} y={260} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "as powder")} vurgu={b.vurgu!} not={b.not} x={1610} y={350} genislik={480} />
      <div style={{ position: "absolute", left: 1610, top: 650, transform: `translate(-50%, ${(1 - eout(ilerle(t, K(1, "one kind"), 0.5))) * 16}px)`,
        opacity: eout(ilerle(t, K(1, "one kind"), 0.5)), background: RENK.lacivert, color: "#fff", borderRadius: 24, padding: "18px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 32, textAlign: "center", lineHeight: 1.35, whiteSpace: "nowrap" }}>
        FEWER OF ONE KIND<br />OF MEMORY-TEST SLIP
      </div>
    </>
  );
};

export default S01;
