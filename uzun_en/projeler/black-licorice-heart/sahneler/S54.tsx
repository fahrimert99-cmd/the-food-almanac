// Sahne 54 — adım 3: çayını say.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Ikon, Kamera, Not, Panel, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

// Adım numarası rozeti
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
      background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
      letterSpacing: 3, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ width: 58, height: 58, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 36, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const z = ilerle(t, 0, s.sure + 0.7);
  const tSec = c[3].bas;
  return (
    <>
      {/* görsel sola kaydırılır; sağda yazı sütunu açılır */}
      <Kamera gorsel="tam/54" sinirla={false} pencere={[215 + 25 * z, 10 + 15 * z, 1900 - 50 * z]}>
        <Etiket t={t} bas={K(2, "licorice root")} capa={[1330, 1100 - 290]} konum={[1420, 925]} metin="LICORICE ROOT" renk={RENK.mercan} />
      </Kamera>
      <Panel a={eout(ilerle(t, 0.2, 0.6))} genislik={520} opak={0.97} />
      <Adim t={t} no={3} x={56} y={56} />
      <BaslikBlok t={t} bas={K(1, "Count")} satirlar={["COUNT", "YOUR TEA"]} x={1860} y={220} boyut={92} hiza="sag" />
      <Ikon t={t} bas={K(2, "don't drink")} bitis={tSec - 0.2} ad="carpi" x={1700} y={500} zemin={RENK.mercan} />
      <Not t={t} bas={K(2, "cup after cup")} bitis={tSec - 0.2} metin="Not cup after cup, all day" x={1860} y={575} boyut={38} agirlik={800} hiza="sag" genislik={330} />
      <Ikon t={t} bas={tSec} ad="onay" x={1700} y={500} />
      <Not t={t} bas={K(3, "herbal blends")} metin="Herbal blends with no licorice" x={1860} y={575} boyut={38} agirlik={800} hiza="sag" genislik={340} />
    </>
  );
};

export default S54;
