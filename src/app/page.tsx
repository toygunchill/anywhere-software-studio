import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProjectGallery from '@/components/ProjectGallery';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <HeroSection />
        <ProjectGallery />
        
        <section id="about" className={styles.about}>
          <div className="container">
            <div className={styles.aboutGrid}>
              <div className={styles.aboutContent}>
                <h2 className={styles.sectionTitle}>Biz Kimiz?</h2>
                <p>
                  Anywhere App Studio, dijital dünyada sınırları ortadan kaldırmak ve işletmeleri geleceğe taşımak amacıyla kurulmuş bir teknoloji stüdyosudur. 
                  Sadece kod yazmıyor, iş ortaklarımızın vizyonlarını gerçeğe dönüştüren sürdürülebilir dijital ekosistemler inşa ediyoruz.
                </p>
                <p>
                  Modern web teknolojilerinden kapsamlı mobil uygulamalara, bulut tabanlı yönetim panellerinden kullanıcı odaklı deneyim tasarımlarına kadar geniş bir yelpazede butik hizmet sunuyoruz.
                </p>
              </div>
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <h3>%100</h3>
                  <p>Müşteri Odaklılık</p>
                </div>
                <div className={styles.statCard}>
                  <h3>+10</h3>
                  <p>Modern Teknoloji</p>
                </div>
                <div className={styles.statCard}>
                  <h3>7/24</h3>
                  <p>Kesintisiz Destek</p>
                </div>
                <div className={styles.statCard}>
                  <h3>Sınırsız</h3>
                  <p>Yaratıcılık</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className={styles.contact}>
          <div className="container">
            <div className={styles.contactCard}>
              <h2>Bizimle İletişime Geçin</h2>
              <p>Projeniz için ücretsiz danışmanlık alın.</p>
              <a href="mailto:hello@anywhere.studio" className={styles.contactEmail}>hello@anywhere.studio</a>
            </div>
          </div>
        </section>
      </main>
      
      <footer className={styles.footer}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Anywhere App Studio. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  );
}
