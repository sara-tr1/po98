// الوصول للعناصر وقراءة اختيار المجال من الرابط.
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
if ($("search")) {
  const buttons = document.querySelectorAll(".tabs button");
  const cards = document.querySelectorAll(".college");
  let field = ["health","engineering","humanities"].includes(params.get("field"))
    ? params.get("field") : "all";
  function filter() {
    let count = 0;
    buttons.forEach(button => button.setAttribute("aria-pressed", button.dataset.field === field));
    cards.forEach(card => {
      const match = (field === "all" || card.dataset.category === field)
        && card.textContent.includes($("search").value.trim());
      card.hidden = !match;
      if (match) count++;
    });
    $("count").textContent = "عدد الكليات المعروضة: " + count;
    $("empty").hidden = count !== 0;
  }
  buttons.forEach(button => button.addEventListener("click", () => {
    field = button.dataset.field;
    filter();
  }));
  $("search").addEventListener("input", filter);
  filter();
}
// تعبئة موضوع الاستفسار، عد الحروف، والتحقق المحلي.
if ($("contactForm")) {
  const colleges = {dentistry:"طب الأسنان",pharmacy:"الصيدلة",engineering:"الهندسة",law:"القانون"};
  const college = params.get("college");
  if (Object.hasOwn(colleges, college)) $("subject").value = "استفسار عن كلية " + colleges[college];
  $("message").addEventListener("input", () => {
    $("length").textContent = $("message").value.length + " / 400 حرف";
  });
  $("contactForm").addEventListener("input", () => { $("result").hidden = true; });
  $("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    $("result").textContent = "تم التحقق من الاستفسار التجريبي: " + $("subject").value + ". لم تُرسل أي بيانات.";
    $("result").hidden = false;
  });
}
