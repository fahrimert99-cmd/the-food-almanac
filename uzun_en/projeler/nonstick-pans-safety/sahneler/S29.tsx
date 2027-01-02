// Sahne 29 — belirtiler 1–2 günde geçer; risk grupları; doktora tavadan söz et.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, Baslik, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZamanliHap = ({ t, bas, metin, x, y }: { t: number; bas: number; metin: string; x: number; y: number }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPan = K(3, "mention the pan");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={tPan} capa={[1000, 815]} konum={[960, 930]} metin="THE PAN" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "day or two")} vurgu="1–2 DAYS" not="symptoms usually pass" x={240} y={230} boyut={82} genislik={390} />
      <ZamanliHap t={t} bas={K(1, "asthma")} metin="ASTHMA" x={1680} y={250} />
      <ZamanliHap t={t} bas={K(1, "lung disease") - 0.1} metin="LUNG DISEASE" x={1680} y={340} />
      <Not t={t} bas={K(1, "breathing trouble")} metin="breathing trouble more likely" x={1680} y={390} hiza="orta" genislik={380} boyut={30} />
      <Baslik t={t} bas={K(2, "Rarely")} metin="RARELY:" x={1680} y={590} boyut={70} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(2, "serious lung injury")} metin="serious lung injury" x={1680} y={640} hiza="orta" genislik={380} boyut={34} agirlik={800} />
      <Not t={t} bas={K(3, "cold or the flu")} metin="Can feel like a cold or the flu" x={240} y={500} hiza="orta" genislik={300} boyut={34} />
      <Baslik t={t} bas={tPan} metin="TELL YOUR" x={240} y={680} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(3, "doctor") - 0.2} metin="DOCTOR" x={240} y={765} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S29;
