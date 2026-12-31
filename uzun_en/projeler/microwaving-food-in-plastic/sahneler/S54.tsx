// Sahne 54 — laboratuvar testleri ve "microwave safe" etiketi.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Liste, Not, Panel, Parcaciklar, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, pop } from "../kutuphane";

// zamanlı hap (kütüphanedeki Hap statiktir)
const ZHap: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, bitis = 1e9, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tEt = c[1].bas;
  const cikis = tEt - 0.2;
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 15, 1840])}>
        <Etiket t={t} bas={K(0, "plastic")} bitis={cikis} capa={[560, 500]} konum={[560, 80]} metin="PLASTIC CONTAINER" renk={RENK.altin} />
        {/* bağlantı çizgisi panel altında iz bırakmasın */}
        <div style={{ position: "absolute", left: 1095, top: 510, width: 135, height: 36, background: "#F7F4ED", opacity: 1 - sol(t, cikis) }} />
        <div style={{ opacity: sol(t, cikis) }}>
          <Parcaciklar t={t} bas={K(0, "release")} kaynak={[740, 500]} hedef={[1500, 520]} adet={40} aralik={0.06} renk="#2E2A26" boyut={5} tohum="zerre" />
        </div>
      </Kamera>
      <ZHap t={t} bas={0.15} bitis={cikis} x={1510} y={210} metin="LABORATORY TESTS" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "tiny particles")} bitis={cikis} metin="TINY PARTICLES" x={1510} y={885} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "tiny particles")} bitis={cikis} metin="ILLUSTRATIVE" x={1510} y={925} boyut={22} hiza="orta" genislik={300} agirlik={800} renk={RENK.gri} />
      <Panel a={eout(ilerle(t, tEt - 0.1, 0.5))} taraf="sag" genislik={1000} opak={1} />
      <Baslik t={t} bas={K(1, "microwave safe")} metin="“MICROWAVE SAFE”" x={1470} y={270} boyut={86} hiza="orta" renk={RENK.lacivert} />
      <Liste t={t} x={1200} y={420} aralik={120} boyut={40} genislik={660} isaret="onay" ogeler={[
        { bas: K(1, "chemical testing"), metin: "CHEMICAL TESTING" },
        { bas: K(1, "normal use"), metin: "NORMAL USE" },
      ]} />
      <Liste t={t} x={1200} y={660} boyut={40} genislik={660} isaret="carpi" ogeler={[
        { bas: K(1, "not to"), metin: "NOT PARTICLE COUNTS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S54;
