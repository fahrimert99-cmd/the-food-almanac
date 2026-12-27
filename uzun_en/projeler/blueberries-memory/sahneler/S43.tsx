// Sahne 43 — demans için kanıtlanmadı. Sağ panel görselin sert kenarını da örter.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Liste, Not, Panel, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Zamanlı hap (kütüphanedeki Hap statik); x,y = merkez
const ZHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 30, 1840], [20, 70, 1760])}>
        <Etiket t={t} bas={K(0, "Blueberries")} capa={[350, 660]} konum={[270, 420]} metin="BLUEBERRIES" renk={RENK.altin} />
      </Kamera>
      <Panel a={1} taraf="sag" genislik={1150} opak={0.99} />
      <BaslikBlok t={t} bas={K(0, "not proven")} satirlar={s.meta.baslik!.satirlar} x={1840} y={260} boyut={112} hiza="sag"
        renkler={[RENK.mercan, RENK.lacivert]} />
      <Liste t={t} x={1210} y={510} boyut={38} genislik={640} aralik={86} isaret="carpi" ogeler={[
        { bas: K(0, "prevent"), metin: "NOT PROVEN TO PREVENT", renk: RENK.mercan },
        { bas: K(0, "treat"), metin: "NOT PROVEN TO TREAT", renk: RENK.mercan },
      ]} />
      <Not t={t} bas={K(0, "Alzheimer's")} metin="Dementia and Alzheimer's disease" x={1840} y={690} hiza="sag" genislik={700} />
      <ZHap t={t} bas={K(1, "None of the trials")} metin="NO TRIAL HERE SHOWED IT" x={1520} y={830} renk={RENK.lacivert} />
    </>
  );
};

export default S43;
