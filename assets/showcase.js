// Replay the shelf interaction with sample content on either edition of the site.
document.querySelectorAll('[data-shelf-demo]').forEach((demo) => {
    const button = demo.querySelector('[data-shelf-play]');
    const caption = demo.querySelector('[data-shelf-caption]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let expandTimer, pickTimer;

    const show = (scene, description) => {
        demo.dataset.scene = scene;
        caption.textContent = description;
    };
    button.hidden = false;
    button.addEventListener('click', () => {
        clearTimeout(expandTimer);
        clearTimeout(pickTimer);
        button.querySelector('span').textContent = '重播';
        button.setAttribute('aria-label', '重播岛仔取图演示');
        const finish = () => show('picked', '点选历史图片，再次复制');
        if (reducedMotion.matches) {
            finish();
            return;
        }
        show('edge', '移到屏幕边缘');
        expandTimer = setTimeout(() => show('open', '展开置物架，选择剪贴板'), 850);
        pickTimer = setTimeout(finish, 2900);
    });
});
