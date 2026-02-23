document.getElementById("surveyForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("تم إرسال الاستبيان بنجاح ✅");
  this.reset();
});