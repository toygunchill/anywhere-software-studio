import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <Link href="/" className={styles.logo}>
          Anywhere App Studio
        </Link>
        <nav className={styles.links}>
          <Link href="/projects">Projeler</Link>
          <Link href="/#about">Hakkımızda</Link>
          <Link href="/#contact" className={styles.cta}>İletişim</Link>
        </nav>
      </div>
    </header>
  );
}
