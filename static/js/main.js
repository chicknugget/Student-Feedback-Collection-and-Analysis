/* Main client-side logic */
document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll(".star");
  const ratingInput = document.getElementById("rating");
  const form = document.getElementById("feedbackForm");
  const commentInput = document.getElementById("comment");
  const sentimentBox = document.getElementById("sentimentDisplay");
  const sentimentText = document.getElementById("sentimentText");
  const sentimentIcon = document.getElementById("sentimentIcon");

  // Initialise storage
  if (!localStorage.getItem("feedbackData"))
    localStorage.setItem("feedbackData", "[]");

  // Star selection
  if (stars && ratingInput) {
    stars.forEach((star, idx) => star.addEventListener("click", () => {
      stars.forEach(s => s.classList.remove("active"));
      for (let i = 0; i <= idx; i++) stars[i].classList.add("active");
      ratingInput.value = idx + 1;
    }));
  }

  // Live sentiment
  if (commentInput && sentimentBox && sentimentText && sentimentIcon) {
    commentInput.addEventListener("input", debounce(async e => {
      const txt = e.target.value.trim();
      if (!txt) {
        sentimentBox.style.display = "none";
        return;
      }

      const res = await fetch("/api/analyze_sentiment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment: txt }),
      });
      const { sentiment, scores } = await res.json();
      showSentiment(sentiment, scores.compound);
    }, 500));
  }

  // Form submit
  if (form && stars && sentimentBox) {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (!data.rating || !data.comment)
        return alert("Please provide rating and comment.");

      const res = await fetch("/api/process_feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const { data: stored } = await res.json();

      const arr = JSON.parse(localStorage.getItem("feedbackData"));
      arr.push(stored);
      localStorage.setItem("feedbackData", JSON.stringify(arr));
      form.reset(); stars.forEach(s => s.classList.remove("active"));
      sentimentBox.style.display = "none";
      alert("Feedback submitted!");
    });
  }

  // Analytics page
  if (location.pathname.startsWith("/analytics")) renderAnalytics();

  // --- UTILITIES / FUNCTIONS ---

  function renderAnalytics() {
    const list = JSON.parse(localStorage.getItem("feedbackData"));
    document.getElementById("statsTotal").textContent = list.length;
    const avg = list.reduce((s, f) => s + (+f.rating || 0), 0) / (list.length || 1);
    document.getElementById("statsAverage").textContent = avg.toFixed(1);

    const sentiments = { positive: 0, negative: 0, neutral: 0 };
    list.forEach(f => sentiments[f.sentiment] = (sentiments[f.sentiment] || 0) + 1);
    document.getElementById("statsPositive").textContent = sentiments.positive;
    document.getElementById("statsNegative").textContent = sentiments.negative;
    document.getElementById("statsNeutral").textContent = sentiments.neutral;

    // table
    const tbody = document.getElementById("feedbackTableBody");
    tbody.innerHTML = "";
    list.forEach((f, i) => {
      tbody.insertAdjacentHTML("beforeend", `
        <tr>
          <th>${i + 1}</th><td>${f.name || "Anonymous"}</td>
          <td>${f.category}</td><td>${f.rating}</td>
          <td>${f.sentiment}</td><td>${f.comment}</td>
        </tr>`);
    });

    // charts
    const ratings = [1,2,3,4,5].map(r => list.filter(f => +f.rating === r).length);
    new Chart(document.getElementById("ratingChart"), {
      type: "bar",
      data: {
        labels: ["1★","2★","3★","4★","5★"],
        datasets: [{ data: ratings, backgroundColor: "#007bff" }]
      },
      options: {
        plugins: { legend: { display: false }, title: { display: true, text: "Rating Distribution" } }
      }
    });
    new Chart(document.getElementById("sentimentChart"), {
      type: "pie",
      data: {
        labels: ["Positive","Negative","Neutral"],
        datasets: [{
          data: [sentiments.positive, sentiments.negative, sentiments.neutral],
          backgroundColor: ["#28a745","#dc3545","#ffc107"]
        }]
      },
      options: {
        plugins: {
          legend: { position: "bottom" },
          title: { display: true, text: "Sentiment Breakdown" }
        }
      }
    });
  }

  function showSentiment(type, score) {
    sentimentBox.style.display = "block";
    sentimentBox.className = `sentiment-display sentiment-${type}`;
    sentimentText.textContent = `${type.toUpperCase()} (${score.toFixed(2)})`;
    sentimentIcon.className = {
      positive: "fas fa-smile-beam",
      negative: "fas fa-frown",
      neutral: "fas fa-meh"
    }[type];
  }

  function debounce(fn, ms) {
    let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn.apply(this, a), ms); };
  }
});
