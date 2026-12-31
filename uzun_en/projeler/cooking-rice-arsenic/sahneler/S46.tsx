import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Sahne 46: bazı günler başka tahıllar
const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[2].bas - 0.4;
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        <Etiket t={t} bas={K(1, "other grains")} capa={[420, 560]} konum={[200, 310]} metin="OTHER GRAINS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "some days")} capa={[1500, 565]} konum={[1700, 360]} metin="RICE" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: sol(t, cikis) }}>
        <Baslik t={t} bas={K(1, "Swap")} metin="SWAP ON SOME DAYS" x={960} y={96} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
        {/* seçenekler: aralarında ok yok */}
        {["barley", "bulgur", "farro"].map((m, i) => (
          <AdimAkisi key={m} t={t} x={760 + i * 200} y={178} boyut={28} numarali={false}
            adimlar={[{ bas: K(1, m), metin: m.toUpperCase(), renk: RENK.yesil }]} />
        ))}
      </div>
      {t > cikis && (
        <>
          <Baslik t={t} bas={K(2, "much less")} metin="WHEAT + BARLEY" x={760} y={92} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
          <Baslik t={t} bas={K(2, "arsenic")} metin="LESS ARSENIC FROM SOIL" x={760} y={170} boyut={40} renk={RENK.lacivert} hiza="orta" />
          <VurguRozet t={t} bas={K(2, "pull")} vurgu="10×" not="less readily than rice" x={1400} y={90} genislik={340} boyut={88} />
        </>
      )}
    </>
  );
};

export default S46;
