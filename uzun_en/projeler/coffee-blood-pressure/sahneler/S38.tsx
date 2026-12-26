import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, sol, Hap, pop } from "../kutuphane";

// Konumlu ve zamanlı hap (x,y = merkez)
const ZamanliHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.lacivert} boyut={30} />
    </div>
  );
};

// Normal tansiyonda bağlantı yok; yeşil çayda da yok
const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYok = K(0, "No such link"), tNormal = K(0, "normal"), tCay = K(1, "green tea"), tKaf = K(1, "caffeine"), tHic = K(1, "no link");
  const gec = tCay - 0.3;
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket renk={RENK.lacivert} t={t} bas={tCay} capa={[680, 520]} konum={[300, 330]} metin="GREEN TEA" />
        <Etiket renk={RENK.lacivert} t={t} bas={tKaf} capa={[1300, 420]} konum={[1650, 700]} metin="ALSO CAFFEINE" />
      </Kamera>
      <Baslik t={t} bas={tYok} bitis={gec} metin="NO SUCH LINK" x={580} y={120} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ opacity: sol(t, gec) }}>
        <ZamanliHap t={t} bas={tNormal} metin="NORMAL OR MILDLY RAISED PRESSURE" x={580} y={220} />
      </div>
      <VurguRozet t={t} bas={tHic} vurgu="NO LINK" not="at any level" x={960} y={40} renk={RENK.yesil} genislik={420} boyut={84} />
    </>
  );
};

export default S38;
