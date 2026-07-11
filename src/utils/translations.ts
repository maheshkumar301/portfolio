import portfolioData from '../data/portfolio.json';
import portfolioTa from '../data/portfolio.ta.json';
import portfolioEs from '../data/portfolio.es.json';

export type Language = 'en' | 'ta' | 'es';
export type TranslationKey = string;

export const translations = {
  en: {
    portfolio: portfolioData,
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      certifications: "Certifications",
      contact: "Contact",
    },
    hero: {
      welcome: "Welcome to my portfolio",
      hi: "Hi, I'm",
      passionate: "A passionate",
      downloadResume: "Download Resume",
      contactMe: "Contact Me"
    },
    sections: {
      about: { title: "About Me", subtitle: "Get to know me and my background" },
      skills: { title: "My Skills", subtitle: "Technologies and tools I work with" },
      experience: { title: "Experience", subtitle: "My professional journey" },
      projects: { title: "Featured Projects", subtitle: "Some of my recent work" },
      education: { title: "Education", subtitle: "My academic background" },
      certifications: { title: "Certifications", subtitle: "Professional achievements" },
      contact: { 
        title: "Contact Me", 
        subtitle: "Let's build something amazing together",
        messageTitle: "Send me a message"
      }
    },
    contact: {
      name: "Your Name",
      nameLabel: "Your Name",
      email: "Your Email",
      emailLabel: "Your Email",
      subject: "Subject",
      subjectLabel: "Subject",
      message: "Your Message",
      messageLabel: "Message",
      send: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Failed to send message. Please try again."
    }
  },
  ta: {
    portfolio: portfolioTa,
    nav: {
      home: "முகப்பு",
      about: "என்னை பற்றி",
      skills: "திறன்கள்",
      experience: "அனுபவம்",
      projects: "திட்டங்கள்",
      education: "கல்வி",
      certifications: "சான்றிதழ்கள்",
      contact: "தொடர்பு",
    },
    hero: {
      welcome: "என் போர்ட்ஃபோலியோவிற்கு வரவேற்கிறோம்",
      hi: "வணக்கம், நான்",
      passionate: "ஒரு ஆர்வமுள்ள",
      downloadResume: "ரெஸ்யூம் பதிவிறக்க",
      contactMe: "என்னை தொடர்பு கொள்ள"
    },
    sections: {
      about: { title: "என்னை பற்றி", subtitle: "என்னைப் பற்றியும் என் பின்னணியைப் பற்றியும் தெரிந்து கொள்ளுங்கள்" },
      skills: { title: "என் திறன்கள்", subtitle: "நான் பணிபுரியும் தொழில்நுட்பங்கள் மற்றும் கருவிகள்" },
      experience: { title: "அனுபவம்", subtitle: "எனது தொழில் பயணம்" },
      projects: { title: "சிறப்பு திட்டங்கள்", subtitle: "எனது சமீபத்திய சில வேலைகள்" },
      education: { title: "கல்வி", subtitle: "எனது கல்வி பின்னணி" },
      certifications: { title: "சான்றிதழ்கள்", subtitle: "தொழில்முறை சாதனைகள்" },
      contact: { 
        title: "என்னை தொடர்பு கொள்ள", 
        subtitle: "இணைந்து ஒரு அற்புதமானதை உருவாக்குவோம்",
        messageTitle: "எனக்கு ஒரு செய்தி அனுப்புங்கள்"
      }
    },
    contact: {
      name: "உங்கள் பெயர்",
      nameLabel: "உங்கள் பெயர்",
      email: "உங்கள் மின்னஞ்சல்",
      emailLabel: "உங்கள் மின்னஞ்சல்",
      subject: "பொருள்",
      subjectLabel: "பொருள்",
      message: "உங்கள் செய்தி",
      messageLabel: "செய்தி",
      send: "செய்தி அனுப்பு",
      sending: "அனுப்பப்படுகிறது...",
      success: "செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!",
      error: "செய்தி அனுப்புவதில் தோல்வி. மீண்டும் முயற்சிக்கவும்."
    }
  },
  es: {
    portfolio: portfolioEs,
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      skills: "Habilidades",
      experience: "Experiencia",
      projects: "Proyectos",
      education: "Educación",
      certifications: "Certificaciones",
      contact: "Contacto",
    },
    hero: {
      welcome: "Bienvenido a mi portafolio",
      hi: "Hola, soy",
      passionate: "Un apasionado",
      downloadResume: "Descargar CV",
      contactMe: "Contáctame"
    },
    sections: {
      about: { title: "Sobre Mí", subtitle: "Conóceme y mi trayectoria" },
      skills: { title: "Mis Habilidades", subtitle: "Tecnologías y herramientas con las que trabajo" },
      experience: { title: "Experiencia", subtitle: "Mi trayectoria profesional" },
      projects: { title: "Proyectos Destacados", subtitle: "Algunos de mis trabajos recientes" },
      education: { title: "Educación", subtitle: "Mi formación académica" },
      certifications: { title: "Certificaciones", subtitle: "Logros profesionales" },
      contact: { 
        title: "Contáctame", 
        subtitle: "Construyamos algo increíble juntos",
        messageTitle: "Envíame un mensaje"
      }
    },
    contact: {
      name: "Tu Nombre",
      nameLabel: "Tu Nombre",
      email: "Tu Correo",
      emailLabel: "Tu Correo",
      subject: "Asunto",
      subjectLabel: "Asunto",
      message: "Tu Mensaje",
      messageLabel: "Mensaje",
      send: "Enviar Mensaje",
      sending: "Enviando...",
      success: "¡Mensaje enviado con éxito!",
      error: "Error al enviar el mensaje. Por favor, inténtalo de nuevo."
    }
  }
};
