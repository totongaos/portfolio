export function scrollToId(targetId: string, offset = 0) {
    // Kiểm tra môi trường browser
    if (typeof window === "undefined") return;

    // Tìm phần tử bằng ID
    const el = document.getElementById(targetId);
    if (!el) {
        console.warn(`Target element with ID: ${targetId} not found.`);
        return;
    }

    // Tính toán vị trí cuộn: vị trí tuyệt đối của phần tử - offset (chiều cao navbar)
    const top = el.getBoundingClientRect().top + window.scrollY - offset;

    // Thực hiện cuộn mượt
    window.scrollTo({ top, behavior: "smooth" });
}

export function getNavbarOffset(navSelector = "[data-sticky-nav]"): number {
    // Kiểm tra môi trường browser
    if (typeof window === "undefined") return 0;
    
    // Tìm thanh navbar dính
    const nav = document.querySelector<HTMLElement>(navSelector);
    
    // Trả về chiều cao của navbar dính (nếu tìm thấy), nếu không thì là 0
    return nav ? nav.offsetHeight : 0;
}