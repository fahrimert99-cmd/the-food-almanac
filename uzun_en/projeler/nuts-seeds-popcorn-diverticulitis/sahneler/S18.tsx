// Sahne 18 — açık kitabın boş sol sayfasına yazılır: kanama ve yazarların sonucu.
import React from "react";
import { Baslik, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = K(1, "The authors") - 0.2;
  const tRed = K(1, "refute"), tYay = K(1, "widespread"), tKanit = K(1, "unproven");
  const tOneri = K(1, "suggested"), tKacin = K(1, "avoid"), tYeni = K(1, "reconsidered");
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [90, 50, 1740])} />
      <div style={{ opacity: sol(t, cik) }}>
        <Baslik t={t} bas={K(0, "bleeding")} metin="BLEEDING" x={590} y={290} boyut={120} hiza="orta" renk={RENK.koyuYesil} />
        <Not t={t} bas={K(0, "no link")} metin="NO LINK WITH" x={590} y={390} hiza="orta" genislik={600} boyut={36} agirlik={800} renk={RENK.altin} />
        <Liste t={t} x={420} y={480} aralik={104} boyut={52} isaret="carpi" genislik={500} ogeler={[
          { bas: K(0, "nuts"), metin: "NUTS", renk: RENK.lacivert },
          { bas: K(0, "corn"), metin: "CORN", renk: RENK.lacivert },
          { bas: K(0, "popcorn"), metin: "POPCORN", renk: RENK.lacivert },
        ]} />
      </div>
      <Not t={t} bas={cik + 0.3} metin="THE AUTHORS CONCLUDED" x={590} y={240} hiza="orta" genislik={640} boyut={32} agirlik={800} renk={RENK.altin} />
      <Baslik t={t} bas={tRed} metin="FINDINGS REFUTE" x={590} y={340} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tYay} metin="A WIDESPREAD" x={590} y={445} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tKanit} metin="UNPROVEN BELIEF" x={590} y={550} boyut={76} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={tOneri} metin="AND SUGGESTED" x={590} y={650} hiza="orta" genislik={600} boyut={28} agirlik={800} renk={RENK.altin} />
      <Not t={t} bas={tKacin} metin="Advice to avoid these foods" x={590} y={705} hiza="orta" genislik={640} boyut={36} />
      <Baslik t={t} bas={tYeni} metin="RECONSIDER IT" x={590} y={815} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S18;
