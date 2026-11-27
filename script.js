// حط رقم الواتساب الحقيقي هنا بالصيغة الدولية من غير + (مثال: 20 + الرقم من غير الصفر)
var WHATSAPP_NUMBER = "";

(function () {
  var a = document.getElementById('wa');
  if (!a) return;
  if (!WHATSAPP_NUMBER) {
    a.classList.add('off');
    a.textContent = 'الزرار بيتفعل برقم النشاط الحقيقي';
    a.setAttribute('aria-disabled', 'true');
    a.setAttribute('tabindex', '-1');
    a.addEventListener('click', function (e) { e.preventDefault(); });
    return;
  }
  a.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(a.dataset.text);
})();
