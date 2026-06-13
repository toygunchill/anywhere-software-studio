import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import styles from './ProjectGallery.module.css';

export default function ProjectGallery() {
  // Sadece ilk 3 projeyi ana sayfada gösterelim
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="projects" className={styles.gallery}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.titleArea}>
            <h2 className={styles.title}>Neler Yapıyoruz?</h2>
            <p className={styles.subtitle}>En son projelerimizden bazılarına göz atın.</p>
          </div>
        </div>
        
        <div className={styles.grid}>
          {featuredProjects.map((project) => (
            <Link href={`/projects/${project.id}`} key={project.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                {project.mainImage ? (
                  <Image 
                    src={project.mainImage} 
                    alt={project.name} 
                    fill
                    className={styles.image}
                  />
                ) : (
                  <div className={styles.placeholder}>Görsel Yok</div>
                )}
              </div>
              <div className={styles.content}>
                <span className={styles.category}>{project.category}</span>
                <h3 className={styles.projectName}>{project.name}</h3>
                <p className={styles.description}>{project.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.footerActions}>
          <Link href="/projects" className={styles.viewAllBtn}>
            Tüm Projeleri Keşfet
          </Link>
        </div>
      </div>
    </section>
  );
}
