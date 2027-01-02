// Sahne 30 — Japonya'dan tek bir yayımlanmış vaka: ~10 saat gaz alevinde kalan tava.
import React from "react";
import { Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Not, SP, VurguRozet, Baslik, RENK, kameraYolu, kelimeZamani, pop, eout, ilerle } from "../kutuphane";

// zamanlı hap (x,y = merkez)
const ZamanliHap = ({ t, bas, metin, x, y }: { t: number; bas: number; metin: string; x: number; y: number }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIyi = K(1, "recovered");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [110, 70, 1700])}>
        <Etiket t={t} bas={K(0, "coated pan")} capa={[620, 640]} konum={[300, 600]} metin="COATED PAN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "gas flame")} capa={[800, 750]} konum={[370, 860]} metin="GAS FLAME" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "published case")} metin="ONE CASE" x={90} y={200} boyut={96} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "Japan")} metin="Japan · man, 35" x={94} y={262} boyut={36} agirlik={800} />
      <ZamanliHap t={t} bas={K(0, "severe breathing problems")} metin="SEVERE BREATHING PROBLEMS" x={390} y={365} />
      <VurguRozet t={t} bas={K(0, "ten hours") - 0.2} vurgu="~10 HOURS" not="on a gas flame" x={1620} y={580} boyut={80} genislik={400} />
      <div style={{ position: "absolute", left: 1405, top: 786, width: 465, height: 138, borderRadius: 26, background: "#FCF8EC",
        border: `4px solid ${RENK.yesil}`, opacity: eout(ilerle(t, tIyi, 0.4)) }} />
      <Ikon t={t} bas={tIyi} ad="onay" x={1465} y={862} boyut={80} />
      <Baslik t={t} bas={tIyi} metin="RECOVERED" x={1520} y={830} boyut={64} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "hospital treatment")} metin="with hospital treatment" x={1520} y={872} boyut={28} agirlik={800} />
    </>
  );
};

export default S30;
