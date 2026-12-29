// Sahne 28 — sınırlılıklar: görsel sağa kaydırılır, solda üç not ve 2025 değerlendirmesi.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Liste, Not, Panel, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t3 = K(2, "A 2025 analysis");
  const cik = t3 - 0.3;
  return (
    <>
      <Kamera gorsel="tam/28" sinirla={false} pencere={kameraYolu(t, s.sure, [-560, -40, 2400], [-530, -20, 2350])}>
        {/* kaydırılan görselin kenarlarını zemine karıştır */}
        {([["right", 0, 0, 260, 1080], ["bottom", 0, 0, 1920, 50], ["top", 0, 1030, 1920, 50]] as const).map(([yon, left, top, width, height]) => (
          <div key={yon} style={{ position: "absolute", left, top, width, height,
            background: `linear-gradient(to ${yon}, ${kagit(1)}, ${kagit(0)})` }} />
        ))}
      </Kamera>
      <Panel a={1} taraf="sol" genislik={840} opak={0.97} />
      <Baslik t={t} bas={K(0, "watched")} bitis={cik} metin="THEY WATCHED DIETS" x={70} y={240} boyut={68} renk={RENK.lacivert} />
      <Liste t={t} x={70} y={360} aralik={110} boyut={36} isaret="carpi" genislik={620} ogeler={[
        { bas: K(1, "cannot prove"), metin: "CANNOT PROVE CAUSE", renk: RENK.mercan, bitis: cik },
      ]} />
      <Liste t={t} x={70} y={470} boyut={36} isaret="nokta" genislik={620} ogeler={[
        { bas: K(1, "differ"), metin: "EATERS MAY DIFFER", renk: RENK.altin, bitis: cik },
      ]} />
      <KaynakEtiketi t={t} bas={t3} metin={s.meta.etiket ?? ""} />
      <Baslik t={t} bas={t3} metin="EVIDENCE RATING" x={70} y={240} boyut={76} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "diabetes")} metin="DIABETES" x={70} y={330} boyut={36} agirlik={800} />
      <Not t={t} bas={K(2, "bowel cancer")} metin="+ BOWEL CANCER" x={280} y={330} boyut={36} agirlik={800} />
      <VurguRozet t={t} bas={K(2, "fairly weak")} vurgu="FAIRLY WEAK" not="or inconsistent" x={370} y={420} genislik={580} boyut={92} />
    </>
  );
};

export default S28;
