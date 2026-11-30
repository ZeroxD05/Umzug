(function () {
    document.addEventListener('click', function (e) { var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); document.getElementById(o.getAttribute('data-open')).showModal(); return } var c = e.target.closest('[data-close]'); if (c) { c.closest('dialog').close(); return } if (e.target.tagName === 'DIALOG') e.target.close() });
    var cookieNotice = document.getElementById('cb');
    var backToTop = document.getElementById('back-to-top');
    function updateBackToTop() {
        backToTop.hidden = window.scrollY < 400;
        var noticeVisible = getComputedStyle(cookieNotice).display !== 'none';
        var noticeOffset = noticeVisible ? cookieNotice.getBoundingClientRect().height + 24 : 18;
        backToTop.style.setProperty('--back-to-top-bottom', noticeOffset + 'px');
    }
    document.getElementById('cbo').onclick = function () {
        cookieNotice.style.display = 'none';
        updateBackToTop();
    };
    backToTop.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }) };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    window.addEventListener('resize', updateBackToTop);
    updateBackToTop();
    document.getElementById('kf').onsubmit = function (e) {
        e.preventDefault();
        var b = 'Name: ' + document.getElementById('kn').value + '\nTelefon: ' + document.getElementById('kt').value + '\n\n' + document.getElementById('km').value;
        location.href = 'mailto:ata2005hh@gmail.com?subject=' + encodeURIComponent('Anfrage Seniorenumzug') + '&body=' + encodeURIComponent(b)
    };
})();