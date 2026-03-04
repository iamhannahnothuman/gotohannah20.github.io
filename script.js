// フェードイン
document.body.style.opacity = 0;
window.onload = () => {
  document.body.style.transition = "1.5s";
  document.body.style.opacity = 1;
};

const en = document.getElementById("lang-en");
const jp = document.getElementById("lang-jp");

function setLang(lang) {
  // HTMLの lang を切替（CSS用）
  document.documentElement.lang = lang;

  // ボタンの色切替
  en.classList.toggle("active", lang === "en");
  jp.classList.toggle("active", lang === "ja");

  // テキスト切替
  document.querySelectorAll("[data-lang-en]").forEach(el => {
    el.innerHTML = el.getAttribute(`data-lang-${lang}`);
  });

  // 言語を記憶
  localStorage.setItem("lang", lang);
}

// クリック
en.onclick = () => setLang("en");
jp.onclick = () => setLang("ja");

// 初期表示
setLang(localStorage.getItem("lang") || "ja");

