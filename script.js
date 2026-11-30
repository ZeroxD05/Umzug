(function () {
    document.addEventListener('click', function (e) { var o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); document.getElementById(o.getAttribute('data-open')).showModal(); return } var c = e.target.closest('[data-close]'); if (c) { c.closest('dialog').close(); return } if (e.target.tagName === 'DIALOG') e.target.close() });
    document.getElementById('cbo').onclick = function () { document.getElementById('cb').style.display = 'none' };
    document.getElementById('kf').onsubmit = function (e) {
        e.preventDefault();
        var b = 'Name: ' + document.getElementById('kn').value + '\nTelefon: ' + document.getElementById('kt').value + '\n\n' + document.getElementById('km').value;
        location.href = 'mailto:ata2005hh@gmail.com?subject=' + encodeURIComponent('Anfrage Seniorenumzug') + '&body=' + encodeURIComponent(b)
    };
})();