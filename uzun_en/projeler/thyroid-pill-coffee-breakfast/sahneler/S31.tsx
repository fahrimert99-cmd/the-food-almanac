// Sahne 31 — resmi öneri: demir ve kalsiyumdan en az 4 saat ayrı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tMv = K(1, "multivitamin");
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        {/* kadrandaki hatalı "XI" rakamı XII ile örtülür */}
        <div style={{ position: "absolute", left: 547, top: 283, width: 80, height: 60, borderRadius: "40%", background: "#D9E6DC",
          boxShadow: "0 0 8px 6px #D9E6DC", display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "serif", fontWeight: 700, fontSize: 52, color: "#1d1d1b" }}>XII</div>
        <Etiket t={t} bas={K(0, "levothyroxine")} capa={[390, 530]} konum={[230, 910]} metin="LEVOTHYROXINE" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tMv} capa={[740, 540]} konum={[1000, 130]} metin="MULTIVITAMIN" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "keep")} satirlar={b.satirlar} x={1500} y={220} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "at least 4")} vurgu={b.vurgu!} not="at least" x={1500} y={310} genislik={520} boyut={120} />
      <Not t={t} bas={K(0, "from iron")} metin="from" x={1500} y={535} boyut={30} hiza="orta" genislik={300} />
      <Liste t={t} x={1260} y={595} aralik={84} boyut={36} genislik={600} isaret="nokta" ogeler={[
        { bas: K(0, "iron and"), metin: "Iron", renk: RENK.mercan },
        { bas: K(0, "calcium,"), metin: "Calcium", renk: RENK.mercan },
        { bas: K(0, "calcium antacids"), metin: "Antacids like Tums", renk: RENK.mercan },
        { bas: tMv, metin: "Check multivitamins", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S31;
