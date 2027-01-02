// Sahne 18 — terazi: bir kefede bağ bulan, diğerinde bulmayan çalışmalar.
import React from "react";
import { BaslikBlok, Etiket, Ikon, INTER, Kamera, kameraYolu, KaynakEtiketi, kelimeZamani, Liste, RENK, SP, eout, ilerle, sol } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBas = K(0, "Some studies"), tDiger = K(1, "Others"), tIyi = K(2, "When good studies"), tKanit = K(2, "proven");
  const a = eout(ilerle(t, tBas, 0.5)) * sol(t, tIyi);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "barbecued meat")} capa={[560, 520]} konum={[560, 900]} metin="LINK FOUND" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={tDiger} capa={[1360, 520]} konum={[1360, 900]} metin="NO LINK FOUND" renk={RENK.lacivert} boyut={30} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <div style={{ position: "absolute", left: 60, top: 150, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.altin, letterSpacing: 3 }}>
        TIED TO CANCER OF
      </div>
      <Liste t={t} x={60} y={205} aralik={76} boyut={30} isaret="nokta" genislik={420}
        ogeler={[
          { bas: K(0, "colorectal"), metin: "COLORECTAL", renk: RENK.mercan, bitis: tIyi },
          { bas: K(0, "pancreatic"), metin: "PANCREATIC", renk: RENK.mercan, bitis: tIyi },
          { bas: K(0, "prostate"), metin: "PROSTATE", renk: RENK.mercan, bitis: tIyi },
        ]} />
      <BaslikBlok t={t} bas={K(2, "scientists")} satirlar={["NOT YET", "PROVEN"]} x={1860} y={830} boyut={92} hiza="sag" />
      <Ikon t={t} bas={tKanit} ad="soru" x={1750} y={700} zemin={RENK.altin} boyut={110} />
    </>
  );
};

export default S18;
