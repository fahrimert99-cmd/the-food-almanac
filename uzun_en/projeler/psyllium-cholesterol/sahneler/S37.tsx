// Sahne 37 — ilaç kıyası: orta doz statinde beklenen LDL düşüşü, psyllium bunun küçük bir kısmı.
import React from "react";
import { BaslikBlok, Etiket, Hap, INTER, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// x,y = merkez
const PopHap: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})`, whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tK = K(1, "Cholesterol guidelines");
  const aK = eout(ilerle(t, tK, 0.5));
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1830])}>
        <Etiket t={t} bas={K(0, "medicine")} capa={[300, 560]} konum={[220, 190]} metin="MEDICINE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "Psyllium's")} capa={[880, 600]} konum={[980, 190]} metin="PSYLLIUM" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "gentler")} satirlar={b.satirlar} x={1530} y={220} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "30 to 49")} vurgu="30–49%" not="expected LDL drop, moderate-dose statin" x={1530} y={450} genislik={620} boyut={120} />
      <PopHap t={t} bas={K(2, "fraction")} metin="PSYLLIUM: A FRACTION OF THAT" renk={RENK.altin} x={1530} y={750} boyut={30} />
      {/* kaynak: sol üstte terazi tepesiyle çakışmasın diye sağ altta */}
      <div style={{ position: "absolute", left: 1530, top: 860, transform: "translateX(-50%)", opacity: aK, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "12px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 24 }}>
        {s.meta.etiket}
      </div>
    </>
  );
};

export default S37;
