import Image from "next/image";

const socials = [
  { name: "Instagram", url: "#" },
  { name: "TikTok", url: "#" },
  { name: "YouTube", url: "#" },
  { name: "Spotify", url: "#" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top">MEH<span>.</span></a>
        <nav>
          <a href="#about">Hakkımda</a>
          <a href="#podcast">Podcast</a>
          <a href="#social">Sosyal Medya</a>
          <a href="#media-kit">Medya Kiti</a>
          <a href="#contact">İletişim ↗</a>
        </nav>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow">KİŞİSEL MARKA & YARATICI ÜRETİM</p>
          <h1>Sesimle,<br /><em>fikrimle,</em><br />hikâyemle.</h1>
          <p className="hero-intro">
            Ben Muhsin Emre Haliloğlu. Radyo, sahne ve dijital dünyada
            hikâyeler anlatıyor, fikirleri içeriklere dönüştürüyorum.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#about">Beni tanıyın ↗</a>
            <a className="text-link" href="#contact">İş birliği için ulaşın</a>
          </div>
        </div>

        <div className="hero-art">
          <div className="portrait-placeholder portrait-photo">
            <Image
              src="/muhsin-emre.jpg"
              alt="Muhsin Emre Haliloğlu Aşk FM stüdyosunda"
              fill
              priority
              sizes="(max-width: 760px) 78vw, 390px"
            />
          </div>
          <div className="hero-index">ANKARA · TÜRKİYE<br />ON AIR / ON STAGE / ONLINE</div>
        </div>

        <div className="hero-bottom">
          RADYO PROGRAMCISI · DJ · PODCAST YAYINCISI · DİJİTAL İÇERİK ÜRETİCİSİ
        </div>
      </section>

      <section className="intro-strip">
        <div className="section-wrap strip-inner">
          <p>FARKLI MECRALAR.<br /><strong>TEK BİR YARATICI İMZA.</strong></p>
          <p className="strip-description">
            Mikrofondan kameraya, sahneden dijital platformlara.
          </p>
        </div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / HAKKIMDA</p>
          <h2>Merhaba,<br />ben Muhsin Emre.</h2>
        </div>
        <div>
          <p className="large-copy">
            İletişimin farklı alanlarında üretmeyi seviyorum.
            Radyo programcılığı, DJ performansları, podcast
            ve dijital içerik üretimini aynı yaratıcı dünyanın
            parçaları olarak görüyorum.
          </p>
          <p className="body-copy">
            Yayınlardan sahne çalışmalarına, içerik projelerinden
            iş birliklerine kadar çalışmalarımı burada bulabilirsiniz.
          </p>
        </div>
      </section>

      <section className="podcast-section" id="podcast">
        <div className="section-wrap podcast-inner">
          <div>
            <p className="eyebrow">02 / PODCAST</p>
            <h2>Yayın biter.<br /><em>Sohbet devam eder.</em></h2>
            <p className="podcast-copy">
              Keyifli Anlar ve radyo yayınlarından seçilmiş
              özel konuşmalar burada buluşacak.
            </p>
          </div>
          <div className="podcast-card">
            <div className="podcast-card-top">MUHSİN EMRE</div>
            <div className="sound-mark">KEYİFLİ ANLAR</div>
            <div className="podcast-card-bottom">YAKINDA</div>
          </div>
        </div>
      </section>

      <section className="content-section section-wrap" id="social">
        <div className="section-heading">
          <p className="eyebrow">03 / SOSYAL MEDYA</p>
          <h2>Dijitalde<br />buluşalım.</h2>
        </div>
        <div className="social-list">
          {socials.map((item) => (
            <a className="social-item" href={item.url} key={item.name}>
              <strong>{item.name}</strong>
              <b>↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="media-section" id="media-kit">
        <div className="section-wrap media-inner">
          <h2>Birlikte<br /><em>neler yapabiliriz?</em></h2>
          <div className="media-copy">
            <p>
              Deneyimlerim, projelerim ve iş birliği
              çalışmalarım için medya kitim hazırlanıyor.
            </p>
            <span className="coming-soon">YAKINDA</span>
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <p className="eyebrow">05 / İLETİŞİM</p>
        <h2>Güzel bir fikriniz<br />mi var?</h2>
        <p className="contact-copy">
          Projeler ve iş birlikleri için iletişime geçin.
        </p>
        <p className="email-placeholder">E-POSTA ADRESİ EKLENECEK</p>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top">MEH<span>.</span></a>
        <p>© 2026 Muhsin Emre Haliloğlu</p>
        <a href="#top">Yukarı dön ↑</a>
      </footer>
    </main>
  );
}
