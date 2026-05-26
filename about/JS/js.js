//跳转外部链接提示
document.addEventListener('DOMContentLoaded', function() {
    const externalLinks = document.querySelectorAll('a.external-link, a[target="_blank"]');

    externalLinks.forEach(link => {
        const originalHref = link.href;
        link.addEventListener('click', function(event) {
            const isExternal = this.classList.contains('external-link') || 
                             this.getAttribute('target') === '_blank';
            if (isExternal) {
                event.preventDefault();

                const domain = new URL(originalHref).hostname;
                const confirmationMessage = 
                    '您即将离开本站\n\n' +
                    '您将访问：' + domain + '\n\n' +
                    '请确认以下事项：\n' +
                    '• 注意保护个人信息\n' +
                    '• 谨慎对待未知内容\n\n' +
                    '确定要继续访问吗？';
                if (confirm(confirmationMessage)) {
                    window.open(originalHref, '_blank');
                }
            }
        });
    });
});