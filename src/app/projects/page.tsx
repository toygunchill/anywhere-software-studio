import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import { projects } from '@/data/projects';
import styles from './Projects.module.css';

// Triggering rebuild
export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <Header />
      <main className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>Tüm <span className={styles.gradient}>Projelerimiz</span></h1>
          <p className={styles.subtitle}>Geliştirdiğimiz bazı seçkin işlerin detaylı görünümleri.</p>
        </header>

        <div className={styles.projectList}>
          {projects.map((project, index) => (
            <Link href={`/projects/${project.id}`} key={project.id} className={`${styles.projectRow} ${index % 2 === 1 ? styles.reverse : ''}`}>
              <div className={styles.info}>
                <span className={styles.category}>{project.category}</span>
                <h2 className={styles.projectName}>{project.name}</h2>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tags}>
                  {project.technologies.slice(0, 3).map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className={styles.visual}>
                {project.screenshots[0]?.type === 'mobile' ? (
                  /* Phone Mockup */
                  <div className={styles.phoneMockup}>
                    <div className={styles.phoneFrame}>
                      <div className={styles.phoneScreen}>
                        <Image src={project.screenshots[0].url} alt={project.name} fill className={styles.mockupImage} />
                      </div>
                      <div className={styles.phoneNotch}></div>
                    </div>
                  </div>
                ) : (
                  /* Browser Mockup */
                  <div className={styles.browserMockup}>
                    <div className={styles.browserHeader}>
                      <div className={styles.browserDots}>
                        <span></span><span></span><span></span>
                      </div>
                      <div className={styles.browserBar}>anywhere.studio/{project.id}</div>
                    </div>
                    <div className={styles.browserScreen}>
                      <Image src={project.screenshots[0]?.url || project.mainImage} alt={project.name} fill className={styles.mockupImage} />
                    </div>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
