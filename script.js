// لتمكين التمرير السلس إلى الأقسام
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // منع السلوك الافتراضي للرابط (قفز سريع)
        e.preventDefault();

        // التمرير السلس إلى العنصر المستهدف
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ملاحظة: للتأثيرات المعقدة مثل تغيير الأقسام أو الرسوم المتحركة،
// ستحتاج إلى إضافة المزيد من كود JavaScript هنا.