// Sahne 12 — bir porsiyon ne kadar; haftada iki porsiyon.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tIki = K(1, "So two");
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1820])}>
        {/* ölçü kabındaki bozuk yazılar cam parlamasıyla örtülür */}
        <div style={{ position: "absolute", left: 722, top: 395, width: 190, height: 225,
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(240,238,230,1) 0%, rgba(240,238,230,1) 72%, rgba(240,238,230,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "cooked")} capa={[430, 470]} konum={[330, 240]} metin="COOKED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "portion")} bitis={tIki - 0.1} metin={b.satirlar[0]} x={1400} y={200} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "three quarters")} bitis={tIki - 0.1} vurgu="¾ CUP" not="about, cooked" x={1400} y={300} genislik={500} boyut={130} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "150")} bitis={tIki - 0.1} vurgu={`≈ ${b.vurgu}`} not="roughly" x={1400} y={560} genislik={500} boyut={130} />
      <Baslik t={t} bas={K(1, "two portions")} metin="TWO PORTIONS" x={1400} y={250} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "cup and")} vurgu="≈ 1½ CUPS" not="about a cup and a half" x={1400} y={370} genislik={620} boyut={130} renk={RENK.koyuYesil} />
      <div style={{ opacity: sol(t, 1e9) }}>
        <Baslik t={t} bas={K(1, "week")} metin="A WEEK" x={1400} y={680} boyut={90} hiza="orta" renk={RENK.altin} />
      </div>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S12;
