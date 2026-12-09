export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const profileData = {
  name: 'Shailendran M',
  initials: 'SM',
  greeting: "Hi, I'm",
  headline:
    'Electronics and Communication Engineering Student | Python Developer | Aspiring Software Developer',
  tagline:
    "I'm passionate about programming, building practical applications, and learning new technologies.",
  photo: './profile.jpg',
  resumeUrl: './Shailendran_M_Resume.pdf',
  resumeFilename: 'Shailendran_M_Resume.pdf',
  availability: 'Open to IT Internships',
};

export const aboutData = {
  summary:
    'I am a third-year Electronics and Communication Engineering student at SRM Institute of Science and Technology. I have knowledge of Python programming, Oracle SQL, and Tkinter GUI development. I enjoy building practical applications and improving my problem-solving skills. I am currently looking for an IT internship where I can apply my knowledge and gain real-world industry experience.',
  highlights: [
    { label: 'Academic Year', value: '3rd Year B.Tech (ECE)' },
    { label: 'University', value: 'SRMIST, Chennai' },
    { label: 'Core Focus', value: 'Python, Tkinter & Oracle SQL' },
    { label: 'Goal', value: 'IT Internship Opportunity' },
  ],
};

export const educationData = {
  degree: 'B.Tech Electronics and Communication Engineering',
  institution: 'SRM Institute of Science and Technology',
  location: 'Chennai, India',
  duration: '2024 – 2028',
  cgpa: '7.28/10',
  cgpaNumeric: 7.28,
};

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    skills: [
      {
        name: 'Python',
        level: 'Intermediate',
        percentage: 75,
      },
      {
        name: 'Oracle SQL',
        level: 'Intermediate',
        percentage: 72,
      },
    ],
  },
  {
    id: 'gui',
    title: 'GUI Development',
    icon: 'Layout',
    skills: [
      {
        name: 'Tkinter',
        level: 'Practical Application',
        percentage: 75,
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    skills: [
      {
        name: 'Oracle SQL',
        level: 'Intermediate',
        percentage: 72,
      },
    ],
  },
];

export const projectsData = [
  {
    id: 'gui-calculator',
    title: 'GUI-Based Calculator',
    technologies: ['Python', 'Tkinter'],
    icon: 'Calculator',
    placeholderLabel: 'Application Screenshot Placeholder — GUI-Based Calculator',
    placeholderHint: 'Python & Tkinter desktop interface preview',
    summary:
      'A desktop calculator application built with Python and Tkinter featuring responsive button input, live expression display, and reliable error handling.',
    highlights: [
      'Developed a desktop calculator with a graphical interface.',
      'Implemented addition, subtraction, multiplication, and division.',
      'Added button-based input and live display.',
      'Implemented input validation and error handling for division by zero and invalid expressions.',
    ],
    githubUrl: 'https://github.com/mshailendran-sys',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    technologies: ['Python', 'Tkinter'],
    icon: 'Users',
    placeholderLabel: 'Application Screenshot Placeholder — Student Management System',
    placeholderHint: 'Python & Tkinter CRUD record interface preview',
    summary:
      'A desktop GUI application designed to organize student records with intuitive forms, navigation, and structured CRUD operations.',
    highlights: [
      'Developed a GUI application to manage student records.',
      'Implemented adding, viewing, updating, and deleting student records.',
      'Built forms and navigation using Tkinter widgets.',
      'Applied functions, data structures, and event handling.',
    ],
    githubUrl: 'https://github.com/mshailendran-sys',
  },
];

export const contactData = {
  email: 'm.shailendran@gmail.com',
  phone: '7708817211',
  location: 'Tamil Nadu, India',
  github: 'https://github.com/mshailendran-sys',
  linkedin: 'https://linkedin.com/in/shailendran-m-undefined-30425430a',
};
