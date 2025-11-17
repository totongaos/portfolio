// Dữ liệu cho Navbar
export const navItems = [
    { name: 'Project', href: '/projects', isExternal: false },
    { name: 'About', href: '/about', isExternal: false },
];

// Dữ liệu cho Hero Section
export const heroData = {
    title: "Hi, I'm Hong Dao you can call me Totongaos",
    subtitle: "As a UX/UI Designer, I enjoy making designs that are simple and easy to use.",
    buttonCheckDesigns: { text: "Check My Designs", link: "/projects" },
    buttonCV: { text: "My CV", link: "/cv.pdf", isExternal: true }, // Giả định CV là file PDF
};

// Dữ liệu cho Project Section
export const projectFilters = [
    { id: 'all', name: 'Tất cả (5)' },
    { id: 'web', name: 'Web app (3)' },
    { id: 'mobile', name: 'Mobile app (1)' },
    { id: 'ui', name: 'UI Design (1)' },
];

export const projects = [
    { id: 1, name: 'EzTro', category: 'web', imagePlaceholder: 'https://placehold.co/300x200/967dce/ffffff?text=EzTro', link: '/projects/eztro' },
    { id: 2, name: 'ToTo', category: 'ui', imagePlaceholder: 'https://placehold.co/300x200/55D9A9/ffffff?text=ToTo', link: '/projects/toto' },
    { id: 3, name: 'Driply', category: 'mobile', imagePlaceholder: 'https://placehold.co/300x200/5E96EA/ffffff?text=Driply', link: '/projects/driply' },
    // ... thêm các project khác
];

// Dữ liệu cho About Section (Kỹ năng, Kinh nghiệm)
export const skills = [
    { title: 'UI Design', tags: ['UI Research', 'User Flow & Wireframing', 'Usability Testing'], icon: 'Ai' },
    { title: 'UX Design', tags: ['Figma', 'Sketch', 'Protopie', 'Webflow'], icon: 'Di' },
    { title: 'Front-end Basics', tags: ['HTML', 'CSS', 'SQL', 'Python(Basic)'], icon: 'Fa' },
];

export const experiences = [
    // ... Dữ liệu kinh nghiệm (tương tự như trong ảnh)
];