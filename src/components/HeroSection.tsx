import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>
          Hayallerinizi <span className={styles.gradient}>Dijital</span> Gerçekliğe Dönüştürüyoruz.
        </h1>
        <p className={styles.subtitle}>
          Anywhere App Studio olarak modern web ve mobil çözümleriyle işinizi geleceğe taşıyoruz.
        </p>
        <div className={styles.actions}>
          <Link href="/projects" className={styles.primary}>Projeleri Gör</Link>
          <a href="#contact" className={styles.secondary}>Bizimle Tanışın</a>
        </div>
      </div>
    </section>
  );
}
