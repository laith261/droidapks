// Shared legal pages: ?app=paintra or ?app=verba shows that app's text and name.
// Without JavaScript, or without ?app=, everything stays readable.
(() => {
    const NAMES = { paintra: 'Paintra', verba: 'Verba' };
    const key = (new URLSearchParams(location.search).get('app') || '').trim().toLowerCase();
    const app = Object.hasOwn(NAMES, key) ? key : 'general';
    const parts = [...document.querySelectorAll('[data-app]')];
    const has = (el, name) => el.dataset.app.split(' ').includes(name);

    // Pages with no "general" part (terms, account deletion) show both apps by default
    if (app !== 'general' || parts.some(el => has(el, app))) {
        parts.filter(el => !has(el, app)).forEach(el => el.remove());
    }
    if (app === 'general') return;

    document.querySelectorAll('.app-name').forEach(el => { el.textContent = NAMES[app]; });
    document.querySelectorAll('a[data-keep-app]').forEach(a => { a.search = `?app=${app}`; });
    const h1 = document.querySelector('h1[data-title]');
    h1.textContent = h1.dataset.title.replace('{app}', NAMES[app]);
    document.title = `${h1.textContent} | DroidApks`;
})();
