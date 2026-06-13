import { projects } from '@/data/projects';
import Header from '@/components/Header';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './ProjectDetail.module.css';
import projectListStyles from '../Projects.module.css';

export default async function ProjectDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  const project = projects.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  const webScreens = project.screenshots.filter(s => s.type === 'web');
  const mobileScreens = project.screenshots.filter(s => s.type === 'mobile');

  return (
    <div className={styles.page}>
      <Header />
      <main className="container">
        <Link href="/projects" className={styles.backLink}>
          ← Tüm Projelere Dön
        </Link>

        <header className={styles.header}>
          <div className={styles.headerInfo}>
            <span className={styles.category}>{project.category}</span>
            <h1 className={styles.title}>{project.name}</h1>
            <div className={styles.tags}>
              {project.technologies.map(tech => (
                <span key={tech} className={styles.techTag}>{tech}</span>
              ))}
            </div>
          </div>
          
          {project.links && (
            <div className={styles.projectLinks}>
              {project.links.web && (
                <a href={project.links.web} target="_blank" rel="noopener noreferrer" className={styles.webLink}>
                  Web Sitesini Aç
                </a>
              )}
              <div className={styles.storeButtons}>
                {project.links.appStore && (
                  <a href={project.links.appStore} target="_blank" rel="noopener noreferrer" className={styles.storeBtn}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" />
                  </a>
                )}
                {project.links.playStore && (
                  <a href={project.links.playStore} target="_blank" rel="noopener noreferrer" className={styles.storeBtn}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" />
                  </a>
                )}
              </div>
            </div>
          )}
        </header>

        <section className={styles.mainDescription}>
          <h2>Proje Hakkında</h2>
          <p>{project.longDescription}</p>
        </section>

        {webScreens.length > 0 && (
          <section className={styles.visualSection}>
            <h2 className={styles.sectionTitle}>Web & Yönetim Arayüzleri</h2>
            <div className={styles.webGrid}>
              {webScreens.map((screen, idx) => (
                <div key={idx} className={styles.webWrapper}>
                  <div className={projectListStyles.browserMockup}>
                    <div className={projectListStyles.browserHeader}>
                      <div className={projectListStyles.browserDots}>
                        <span></span><span></span><span></span>
                      </div>
                      <div className={projectListStyles.browserBar}>{screen.label}</div>
                    </div>
                    <div className={projectListStyles.browserScreen}>
                      {screen.url ? (
                        <Image src={screen.url} alt={screen.title} fill className={projectListStyles.mockupImage} />
                      ) : (
                        <div className={styles.placeholder}>Görsel Yok</div>
                      )}
                    </div>
                  </div>
                  <h3 className={styles.screenLabel}>{screen.title}</h3>
                </div>
              ))}
            </div>
          </section>
        )}

        {mobileScreens.length > 0 && (
          <section className={styles.visualSection}>
            <h2 className={styles.sectionTitle}>Mobil Uygulama Ekranları</h2>
            <div className={styles.mobileGrid}>
              {mobileScreens.map((screen, idx) => (
                <div key={idx} className={styles.mobileWrapper}>
                  <div className={projectListStyles.phoneMockup}>
                    <div className={projectListStyles.phoneFrame}>
                      <div className={projectListStyles.phoneScreen}>
                        {screen.url ? (
                          <Image src={screen.url} alt={screen.title} fill className={projectListStyles.mockupImage} />
                        ) : (
                          <div className={styles.placeholder}>Görsel Yok</div>
                        )}
                      </div>
                      <div className={projectListStyles.phoneNotch}></div>
                    </div>
                  </div>
                  <h3 className={styles.screenLabel}>{screen.title}</h3>
                  <p className={styles.screenSubLabel}>{screen.label}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
