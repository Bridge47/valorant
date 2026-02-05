const form = document.getElementById("signupForm");
const toast = document.getElementById("toast");
const submitBtn = document.getElementById("submitBtn");

function showToast(msg) {
  if (!toast) return alert(msg);
  toast.textContent = msg;
  toast.style.display = "block";
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => (toast.style.display = "none"), 2400);
}

// 自动把战队输入变成：只允许字母 + 自动大写 + 最多 3 位
const teamInput = document.getElementById("team");
if (teamInput) {
  teamInput.addEventListener("input", () => {
    teamInput.value = teamInput.value
      .toUpperCase()
      .replace(/[^A-Z]/g, "")
      .slice(0, 3);
  });
}

function submitToGoogleForms(data) {
  const FORM_URL =
    "https://docs.google.com/forms/d/e/1FAIpQLSd0X7zjEoQMwbgQKLEnB9ssJrCwvw475QWxD9cFbZ8kpdyYIw/formResponse";

  // ✅ 已经按你的预填充链接填好
  const ENTRY = {
    name: "entry.1445893975",
    age: "entry.1901703913",
    marriage: "entry.112003363",
    team: "entry.632834557",
    email: "entry.1404642642",
    rank: "entry.465666790",
    experience: "entry.1088831979",
  };

  // 隐藏 iframe，避免页面跳转（绕开 CORS）
  let iframe = document.getElementById("hidden_iframe");
  if (!iframe) {
    iframe = document.createElement("iframe");
    iframe.name = "hidden_iframe";
    iframe.id = "hidden_iframe";
    iframe.style.display = "none";
    document.body.appendChild(iframe);
  }

  // 创建临时 form 提交
  const f = document.createElement("form");
  f.action = FORM_URL;
  f.method = "POST";
  f.target = "hidden_iframe";

  const add = (name, value) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value ?? "";
    f.appendChild(input);
  };

  add(ENTRY.name, data.name);
  add(ENTRY.age, data.age);
  add(ENTRY.marriage, data.marriage);
  add(ENTRY.team, data.team);
  add(ENTRY.email, data.email);
  add(ENTRY.rank, data.rank);
  add(ENTRY.experience, data.experience);

  document.body.appendChild(f);
  f.submit();
  f.remove();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    name: form.name.value.trim(),
    age: form.age.value,
    marriage: form.marriage.value,
    team: form.team.value.trim().toUpperCase().slice(0, 3),
    email: form.email.value.trim(),
    rank: form.rank.value,
    experience: form.experience.value,
  };

  if (submitBtn) submitBtn.disabled = true;

  try {
    submitToGoogleForms(data);
  } catch (err) {
    console.error(err);
    showToast("提交失败 ❌ 请稍后再试");
    if (submitBtn) submitBtn.disabled = false;
    return;
  }

  form.reset();
  showToast("您的报名已提交🎉");
  if (submitBtn) submitBtn.disabled = false;
});
