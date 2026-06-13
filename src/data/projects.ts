export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: string;
  technologies: string[];
  mainImage: string;
  links?: {
    appStore?: string;
    playStore?: string;
    web?: string;
  };
  screenshots: {
    type: 'mobile' | 'web';
    url: string;
    title: string;
    label: string;
  }[];
}

export const projects: Project[] = [
  {
    id: 'nextgoat',
    name: 'NextGoat',
    description: 'Futbol yetenek keşfinin geleceği; genç yeteneklerin scoutlarla bağlantı kurmasını sağlayan oyunlaştırılmış bir platform.',
    longDescription: 'NextGOAT, futbol hayali kuran gençler için güvenli ve eğitici bir alan sunan bir yetenek keşif platformudur. Oyuncular, beceri tabanlı meydan okumaları tamamlayarak puan kazanır, profesyonel kulüpler ve scout ağına doğrudan erişim sağlar. Kendi dijital CV\'lerini oluşturabilir, küresel bir topluluğa katılabilir ve başarıları karşılığında gerçek ödüller kazanabilirler.',
    category: 'Spor Teknolojileri / Yetenek Keşfi',
    technologies: ['Next.js', 'React Native', 'Video Analiz', 'Oyunlaştırma'],
    mainImage: '/projects/nextgoat/landing-page.png',
    links: {
      appStore: 'https://apps.apple.com/app/nextgoat/id6738324431',
      playStore: 'https://play.google.com/store/apps/details?id=com.nextgoat.app',
      web: 'https://www.nextgoat.io/tr'
    },
    screenshots: [
      { type: 'web', url: '/projects/nextgoat/landing-page.png', title: 'Tanıtım Sitesi', label: 'Landing Page' },
      { type: 'mobile', url: 'https://www.nextgoat.io/assets/image-1.png', title: 'Kayıt Ol', label: 'Mobil Uygulama' },
      { type: 'mobile', url: 'https://www.nextgoat.io/assets/image-2.png', title: 'Giriş Ekranı', label: 'Mobil Uygulama' },
      { type: 'mobile', url: 'https://www.nextgoat.io/assets/image-3.png', title: 'Meydan Okuma', label: 'Mobil Uygulama' }
    ]
  },
  {
    id: 'hoop-burada',
    name: 'Hoop Burada',
    description: 'Mahalle esnafı ile kullanıcıyı buluşturan yerel pazar yeri.',
    longDescription: 'Hoop Burada, kullanıcıların çevrelerindeki yerel esnaflardan hızlıca alışveriş yapabilmesini sağlayan bir platformdur. Esnaflar için yönetim paneli, kuryeler için takip uygulaması ve kullanıcılar için alışveriş arayüzü içerir.',
    category: 'E-Ticaret & Pazaryeri',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redux'],
    mainImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
    links: {
      web: 'https://hoopburada.com'
    },
    screenshots: [
      { type: 'web', url: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200', title: 'Esnaf Paneli', label: 'Yönetim Paneli' },
      { type: 'mobile', url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800', title: 'Müşteri Uygulaması', label: 'Mobil Uygulama' }
    ]
  },
  {
    id: 'calhanoglu-futbol',
    name: 'Çalhanoğlu Futbol Akademisi',
    description: 'Profesyonel futbol eğitimi ve yetenek keşfi için dijital altyapı.',
    longDescription: 'Çalhanoğlu Futbol Akademisi, Almanya\'nın disiplinli futbol eğitimini Türkiye ile buluşturan modern bir spor kurumudur. Akademi için geliştirilen dijital ekosistem, öğrenci kayıtlarının yönetimini, şube başvurularını ve uluslararası scouting ağının koordinasyonunu sağlayan kapsamlı bir yönetim paneli ve etkileyici bir tanıtım sitesini içermektedir.',
    category: 'Spor Teknolojileri / Akademi Yönetimi',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'Yönetim Paneli'],
    mainImage: '/projects/calhanoglu-futbol/landing-page.png',
    links: {
      web: 'https://calhanoglufutbol.com/'
    },
    screenshots: [
      { type: 'web', url: '/projects/calhanoglu-futbol/landing-page.png', title: 'Tanıtım Sayfası', label: 'Landing Page' },
      { type: 'web', url: 'https://images.unsplash.com/photo-1504467331350-5975859944c9?auto=format&fit=crop&q=80&w=1200', title: 'Yönetim Paneli', label: 'Admin Dashboard' }
    ]
  },
  {
    id: 'salonplus',
    name: 'SalonPlus',
    description: 'Güzellik merkezleri ve kuaförler için randevu ve yönetim sistemi.',
    longDescription: 'SalonPlus, işletmelerin randevu trafiğini yönettiği, müşteri sadakat programları oluşturduğu ve finansal raporlama alabildiği bir SaaS platformudur. Müşteriler uygulama üzerinden kolayca randevu alabilir.',
    category: 'SaaS / İş Yönetimi',
    technologies: ['Vue.js', 'Laravel', 'MySQL', 'AWS'],
    mainImage: '/projects/salonplus/landing-page.png',
    links: {
      web: 'https://salonarti.com/',
      appStore: 'https://apps.apple.com'
    },
    screenshots: [
      { type: 'web', url: '/projects/salonplus/landing-page.png', title: 'Tanıtım Sayfası', label: 'Landing Page' },
      { type: 'web', url: '/projects/salonplus/admin-panel.png', title: 'İşletme Yönetimi', label: 'Yönetim Paneli' },
      { type: 'mobile', url: '/projects/salonplus/customer-map.jpg', title: 'Salon Keşfi', label: 'Müşteri Ekranı' },
      { type: 'mobile', url: '/projects/salonplus/customer-reservation.jpg', title: 'Randevu Detayı', label: 'Müşteri Ekranı' },
      { type: 'mobile', url: '/projects/salonplus/owner-dashboard.jpg', title: 'Randevu Takvimi', label: 'İşletme Sahibi' },
      { type: 'mobile', url: '/projects/salonplus/owner-earnings.jpg', title: 'Finansal Analiz', label: 'İşletme Sahibi' }
    ]
  },
  {
    id: 'petim-guvende',
    name: 'Petim Güvende',
    description: 'Evcil hayvan takip ve sağlık takip platformu.',
    longDescription: 'Evcil hayvan sahiplerinin aşı takvimi, beslenme düzeni ve sağlık verilerini takip edebildiği bir platformdur. Kayıp ilanı verme ve topluluk ile iletişim kurma özelliklerini içerir.',
    category: 'Evcil Hayvan Teknolojileri',
    technologies: ['Flutter', 'Firebase', 'Go', 'MongoDB'],
    mainImage: '/projects/petim-guvende/admin-panel.png',
    links: {
      appStore: 'https://apps.apple.com',
      playStore: 'https://play.google.com'
    },
    screenshots: [
      { type: 'web', url: '/projects/petim-guvende/admin-panel.png', title: 'Yönetim Paneli', label: 'Admin Paneli' },
      { type: 'mobile', url: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=800', title: 'Pet Profili', label: 'Mobil Uygulama' },
      { type: 'mobile', url: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=800', title: 'Kayıp İlanı', label: 'Mobil Uygulama' }
    ]
  },
  {
    id: 'golcuklu',
    name: 'Gölcüklü',
    description: 'Gölcük bölgesine özel yerel haber ve topluluk platformu.',
    longDescription: 'Bölgesel haberlerin, yerel işletmelerin ve topluluk duyurularının yer aldığı interaktif bir haber portalıdır.',
    category: 'Haber & Topluluk',
    technologies: ['Next.js', 'Strapi', 'PostgreSQL'],
    mainImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800',
    links: {
      web: 'https://golcuklu.com',
      appStore: 'https://apps.apple.com/tr/app/g%C3%B6lc%C3%BCkl%C3%BC/id6738705625?l=tr'
    },
    screenshots: [
      { type: 'mobile', url: '', title: 'Haber Akışı', label: 'Mobil Uygulama' },
      { type: 'mobile', url: '', title: 'Detay Sayfası', label: 'Mobil Uygulama' },
      { type: 'web', url: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&q=80&w=1200', title: 'Haber Portalı', label: 'Tanıtım Sayfası' },
      { type: 'web', url: 'https://images.unsplash.com/photo-1504467331350-5975859944c9?auto=format&fit=crop&q=80&w=1200', title: 'İçerik Editörü', label: 'Admin Paneli' }
    ]
  }
];
