// shows the real source of every practice file next to its running output,
// so the code on the page is always the same as the code that runs
document.querySelectorAll('pre.code[data-src]').forEach(async (pre) => {
    try {
        const res = await fetch(pre.dataset.src);
        pre.textContent = await res.text();
    } catch (e) {
        pre.textContent = 'Could not load ' + pre.dataset.src;
    }
});
