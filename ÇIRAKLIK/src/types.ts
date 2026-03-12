export type CVData = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  education: string;
  experience: string;
  skills: string;
  certifications: string;
  languages: string;
  about: string;
  photoUrl: string | null;
};

export const initialCVData: CVData = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  education: "",
  experience: "",
  skills: "",
  certifications: "",
  languages: "",
  about: "",
  photoUrl: null,
};

export type StepDefinition = {
  id: keyof CVData;
  title: string;
  description: string;
  placeholder: string;
  type: "text" | "textarea" | "photo";
};

export const steps: StepDefinition[] = [
  {
    id: "fullName",
    title: "Ad Soyad",
    description: "Lütfen tam adınızı söyleyin veya yazın.",
    placeholder: "Örn: Ahmet Yılmaz",
    type: "text",
  },
  {
    id: "phone",
    title: "Telefon Numarası",
    description: "Size ulaşabileceğimiz bir telefon numarası.",
    placeholder: "Örn: 0555 123 45 67",
    type: "text",
  },
  {
    id: "email",
    title: "E-posta Adresi",
    description: "Profesyonel bir e-posta adresi girin.",
    placeholder: "Örn: ahmet.yilmaz@email.com",
    type: "text",
  },
  {
    id: "address",
    title: "Adres",
    description: "Şehir ve ülke bilgisi yeterli olabilir.",
    placeholder: "Örn: Kadıköy, İstanbul",
    type: "text",
  },
  {
    id: "about",
    title: "Hakkımda",
    description: "Kendinizi kısaca tanıtın. Kariyer hedefleriniz nelerdir?",
    placeholder: "Örn: 5 yıllık deneyime sahip yazılım geliştiriciyim...",
    type: "textarea",
  },
  {
    id: "education",
    title: "Eğitim Bilgileri",
    description: "Hangi okullardan mezun oldunuz? Bölümünüz nedir?",
    placeholder: "Örn: Boğaziçi Üniversitesi, Bilgisayar Mühendisliği (2015-2019)",
    type: "textarea",
  },
  {
    id: "experience",
    title: "İş Deneyimi",
    description: "Daha önce nerede çalıştınız? Görevleriniz nelerdi?",
    placeholder: "Örn: X Şirketi - Frontend Developer (2020-Günümüz)...",
    type: "textarea",
  },
  {
    id: "skills",
    title: "Yetenekler",
    description: "Hangi konularda uzmansınız?",
    placeholder: "Örn: JavaScript, React, Node.js, İletişim, Takım Çalışması",
    type: "textarea",
  },
  {
    id: "certifications",
    title: "Sertifikalar",
    description: "Sahip olduğunuz sertifikalar veya katıldığınız kurslar?",
    placeholder: "Örn: AWS Certified Developer, Google Cloud Architect",
    type: "textarea",
  },
  {
    id: "languages",
    title: "Diller",
    description: "Hangi dilleri hangi seviyede biliyorsunuz?",
    placeholder: "Örn: İngilizce (İleri Seviye), Almanca (Başlangıç)",
    type: "textarea",
  },
  {
    id: "photoUrl",
    title: "Profil Fotoğrafı",
    description: "CV'niz için profesyonel bir fotoğraf yükleyin.",
    placeholder: "",
    type: "photo",
  },
];
