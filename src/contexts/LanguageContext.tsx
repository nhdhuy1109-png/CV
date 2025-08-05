import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'vi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Header
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.greeting': 'Hi, I\'m',
    'hero.title': 'Student at Dalat University - GPA 3.0',
    'hero.description': 'I am a final-year Information Technology student at Dalat University with a GPA of 3.0. Passionate about web development and creating beautiful, functional digital experiences. Always learning and applying modern web technologies.',
    'hero.viewWork': 'View My Work',
    'hero.getInTouch': 'Get In Touch',
    
    // About
    'about.title': 'About Me',
    'about.subtitle': 'Passionate developer with a keen eye for design and a love for creating exceptional digital experiences.',
    'about.description1': 'As a final-year Information Technology student at Dalat University with a GPA of 3.0, I specialize in developing modern, responsive web applications using cutting-edge technologies. My journey began with a passion for programming and design.',
    'about.description2': 'I believe in the power of collaboration and clean, maintainable code. Whether working on a small website or a complex web application, I bring the same level of dedication and attention to detail.',
    'about.downloadCV': 'Download CV',
    'about.availableInternship': 'Available for internship',
    'about.cleanCode': 'Clean Code',
    'about.cleanCodeDesc': 'Writing maintainable, scalable, and efficient code is my priority.',
    'about.uiux': 'UI/UX Design',
    'about.uiuxDesc': 'Creating intuitive and beautiful user interfaces that users love.',
    'about.performance': 'Performance',
    'about.performanceDesc': 'Optimizing applications for speed and exceptional user experience.',
    'about.learning': 'Learning',
    'about.learningDesc': 'Continuously exploring new technologies and best practices.',
    
    // Skills
    'skills.title': 'Skills & Expertise',
    'skills.subtitle': 'A comprehensive toolkit for building modern web applications and delivering exceptional user experiences.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Tools & Others',
    
    // Projects
    'projects.title': 'Featured Projects',
    'projects.subtitle': 'A showcase of my recent work, demonstrating my skills in full-stack development and modern web technologies.',
    'projects.liveDemo': 'Live Demo',
    'projects.code': 'Code',
    'projects.ecommerce.title': 'E-Commerce Platform',
    'projects.ecommerce.desc': 'A full-stack e-commerce solution built with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and admin dashboard.',
    'projects.taskmanager.title': 'Task Management App',
    'projects.taskmanager.desc': 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
    'projects.weather.title': 'Weather Dashboard',
    'projects.weather.desc': 'A responsive weather dashboard that displays current conditions and forecasts for multiple cities with beautiful data visualizations.',
    'projects.portfolio.title': 'Portfolio Website',
    'projects.portfolio.desc': 'A modern, responsive portfolio website with dark mode, smooth animations, and optimized performance. Built with React and Tailwind CSS.',
    
    // Contact
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Ready to start your next project? Let\'s discuss how we can work together to bring your ideas to life.',
    'contact.connect': 'Let\'s Connect',
    'contact.description': 'I\'m always interested in hearing about new opportunities and projects. Whether you have a question or just want to say hi, feel free to reach out!',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.name': 'Name',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.namePlaceholder': 'Your Name',
    'contact.emailPlaceholder': 'your@email.com',
    'contact.subjectPlaceholder': 'What\'s this about?',
    'contact.messagePlaceholder': 'Tell me about your project...',
    'contact.sendMessage': 'Send Message',
    
    // Footer
    'footer.description': 'Creating beautiful, functional, and user-centered digital experiences with modern web technologies.',
    'footer.quickLinks': 'Quick Links',
    'footer.connect': 'Connect',
    'footer.availableInternship': 'Available for internship',
    'footer.madeWith': 'Made with',
    'footer.rights': 'All rights reserved.',
  },
  vi: {
    // Header
    'nav.about': 'Giới thiệu',
    'nav.skills': 'Kỹ năng',
    'nav.projects': 'Dự án',
    'nav.contact': 'Liên hệ',
    
    // Hero
    'hero.greeting': 'Xin chào, tôi là',
    'hero.title': 'Sinh viên Đại học Đà Lạt - GPA 3.0',
    'hero.description': 'Tôi là sinh viên năm cuối ngành Công nghệ Thông tin tại Đại học Đà Lạt với GPA 3.0. Đam mê phát triển web và tạo ra những trải nghiệm số đẹp mắt, chức năng. Luôn học hỏi và áp dụng các công nghệ web hiện đại.',
    'hero.viewWork': 'Xem Dự Án',
    'hero.getInTouch': 'Liên Hệ',
    
    // About
    'about.title': 'Giới Thiệu',
    'about.subtitle': 'Lập trình viên đam mê với con mắt thiết kế tinh tế và tình yêu tạo ra những trải nghiệm số đặc biệt.',
    'about.description1': 'Là sinh viên năm cuối ngành Công nghệ Thông tin tại Đại học Đà Lạt với GPA 3.0, tôi chuyên về phát triển ứng dụng web hiện đại và responsive sử dụng các công nghệ tiên tiến. Hành trình của tôi bắt đầu từ niềm đam mê với lập trình và thiết kế.',
    'about.description2': 'Tôi tin vào sức mạnh của sự hợp tác và code sạch, dễ bảo trì. Dù làm việc trên một website nhỏ hay ứng dụng web phức tạp, tôi luôn mang đến cùng mức độ tận tâm và chú ý đến từng chi tiết.',
    'about.downloadCV': 'Tải CV',
    'about.availableInternship': 'Sẵn sàng cho cơ hội thực tập',
    'about.cleanCode': 'Code Sạch',
    'about.cleanCodeDesc': 'Viết code dễ bảo trì, có thể mở rộng và hiệu quả là ưu tiên của tôi.',
    'about.uiux': 'Thiết Kế UI/UX',
    'about.uiuxDesc': 'Tạo ra giao diện người dùng trực quan và đẹp mắt mà người dùng yêu thích.',
    'about.performance': 'Hiệu Suất',
    'about.performanceDesc': 'Tối ưu hóa ứng dụng cho tốc độ và trải nghiệm người dùng đặc biệt.',
    'about.learning': 'Học Hỏi',
    'about.learningDesc': 'Liên tục khám phá các công nghệ mới và thực hành tốt nhất.',
    
    // Skills
    'skills.title': 'Kỹ Năng & Chuyên Môn',
    'skills.subtitle': 'Bộ công cụ toàn diện để xây dựng ứng dụng web hiện đại và mang lại trải nghiệm người dùng đặc biệt.',
    'skills.frontend': 'Frontend',
    'skills.backend': 'Backend',
    'skills.tools': 'Công Cụ & Khác',
    
    // Projects
    'projects.title': 'Dự Án Nổi Bật',
    'projects.subtitle': 'Giới thiệu các công việc gần đây của tôi, thể hiện kỹ năng phát triển full-stack và công nghệ web hiện đại.',
    'projects.liveDemo': 'Demo Trực Tiếp',
    'projects.code': 'Mã Nguồn',
    'projects.ecommerce.title': 'Nền Tảng Thương Mại Điện Tử',
    'projects.ecommerce.desc': 'Giải pháp thương mại điện tử full-stack được xây dựng với React, Node.js và PostgreSQL. Các tính năng bao gồm xác thực người dùng, xử lý thanh toán và bảng điều khiển quản trị.',
    'projects.taskmanager.title': 'Ứng Dụng Quản Lý Công Việc',
    'projects.taskmanager.desc': 'Ứng dụng quản lý công việc cộng tác với cập nhật thời gian thực, chức năng kéo thả và tính năng cộng tác nhóm.',
    'projects.weather.title': 'Bảng Điều Khiển Thời Tiết',
    'projects.weather.desc': 'Bảng điều khiển thời tiết responsive hiển thị điều kiện hiện tại và dự báo cho nhiều thành phố với trực quan hóa dữ liệu đẹp mắt.',
    'projects.portfolio.title': 'Website Portfolio',
    'projects.portfolio.desc': 'Website portfolio hiện đại, responsive với chế độ tối, hoạt ảnh mượt mà và hiệu suất được tối ưu hóa. Được xây dựng với React và Tailwind CSS.',
    
    // Contact
    'contact.title': 'Liên Hệ',
    'contact.subtitle': 'Sẵn sàng bắt đầu dự án tiếp theo của bạn? Hãy thảo luận về cách chúng ta có thể làm việc cùng nhau để biến ý tưởng của bạn thành hiện thực.',
    'contact.connect': 'Kết Nối',
    'contact.description': 'Tôi luôn quan tâm đến việc nghe về các cơ hội và dự án mới. Dù bạn có câu hỏi hay chỉ muốn chào hỏi, hãy thoải mái liên hệ!',
    'contact.email': 'Email',
    'contact.phone': 'Điện thoại',
    'contact.location': 'Địa điểm',
    'contact.name': 'Tên',
    'contact.subject': 'Chủ đề',
    'contact.message': 'Tin nhắn',
    'contact.namePlaceholder': 'Tên của bạn',
    'contact.emailPlaceholder': 'email@cua-ban.com',
    'contact.subjectPlaceholder': 'Về vấn đề gì?',
    'contact.messagePlaceholder': 'Hãy kể cho tôi về dự án của bạn...',
    'contact.sendMessage': 'Gửi Tin Nhắn',
    
    // Footer
    'footer.description': 'Tạo ra những trải nghiệm số đẹp mắt, chức năng và lấy người dùng làm trung tâm với các công nghệ web hiện đại.',
    'footer.quickLinks': 'Liên Kết Nhanh',
    'footer.connect': 'Kết Nối',
    'footer.availableInternship': 'Sẵn sàng cho cơ hội thực tập',
    'footer.madeWith': 'Được tạo với',
    'footer.rights': 'Tất cả quyền được bảo lưu.',
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('vi');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};