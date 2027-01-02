// Sahne 26 — işlenmiş et: IARC sınıflaması, kanıt gücü ≠ tehlike büyüklüğü.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2015 = K(0, "2015"), tKurum = K(0, "World Health"), tIslenmis = K(0, "processed meat"), tNeden = K(0, "a cause"),
    tHot = K(1, "hot dogs"), tHam = K(1, "ham"), tSos = K(1, "sausages"), tGuc = K(2, "how strong"), tBuyuk = K(2, "how big"),
    tSigara = K(3, "on par with smoking");
  const b1 = K(1, "That includes") - 0.15, b2 = K(2, "That rating") - 0.15, b3 = K(3, "It does") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [10, 10, 1900], [40, 50, 1770])}>
        <Etiket t={t} bas={tHot} bitis={b2} capa={[800, 590]} konum={[960, 760]} metin="HOT DOGS" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={tSos} bitis={b2} capa={[620, 190]} konum={[880, 110]} metin="SAUSAGES" renk={RENK.altin} boyut={30} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      {/* 1) kim, ne zaman */}
      <Baslik t={t} bas={t2015} bitis={tIslenmis - 0.1} metin="2015" x={1460} y={390} boyut={170} renk={RENK.altin} hiza="orta" />
      <Not t={t} bas={tKurum} bitis={tIslenmis - 0.1} metin="WHO cancer agency · IARC" x={1460} y={520} hiza="orta" genislik={700} boyut={38} />
      <Baslik t={t} bas={tIslenmis} bitis={b2} metin="PROCESSED MEAT" x={1460} y={340} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tNeden} bitis={b2} metin="A CAUSE OF" x={1460} y={460} boyut={66} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={tNeden + 0.25} bitis={b2} metin="COLORECTAL CANCER" x={1460} y={545} boyut={66} renk={RENK.mercan} hiza="orta" />
      <Liste t={t} x={1260} y={660} aralik={74} boyut={34} genislik={500} isaret="nokta" ogeler={[
        { bas: tHot, metin: "HOT DOGS", renk: RENK.altin, bitis: b2 },
        { bas: tHam, metin: "HAM", renk: RENK.altin, bitis: b2 },
        { bas: tSos, metin: "SAUSAGES", renk: RENK.altin, bitis: b2 },
      ]} />
      {/* 2) kanıt gücü / tehlike büyüklüğü */}
      <Baslik t={t} bas={b2 + 0.2} bitis={b3} metin="WHAT THE RATING MEANS" x={1460} y={280} boyut={56} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={tGuc} bitis={b3} ad="onay" x={1150} y={440} />
      <Baslik t={t} bas={tGuc} bitis={b3} metin="STRENGTH OF EVIDENCE" x={1230} y={440} boyut={54} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tBuyuk} bitis={b3} ad="carpi" zemin={RENK.mercan} x={1150} y={600} />
      <Baslik t={t} bas={tBuyuk} bitis={b3} metin="SIZE OF THE DANGER" x={1230} y={600} boyut={54} renk={RENK.mercan} />
      {/* 3) sigarayla bir tutulmaz */}
      <Baslik t={t} bas={b3 + 0.3} metin="HOT DOG" x={1460} y={340} boyut={110} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tSigara} metin="NOT ON PAR WITH" x={1460} y={485} boyut={64} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={tSigara + 0.15} metin="SMOKING" x={1460} y={630} boyut={110} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export default S26;
