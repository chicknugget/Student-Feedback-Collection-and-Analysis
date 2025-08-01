from flask import Flask, render_template, request, jsonify, url_for
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import re

app = Flask(__name__)
analyzer = SentimentIntensityAnalyzer()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/analytics")
def analytics():
    return render_template("analytics.html")


# ---------- API ENDPOINTS ----------

@app.route("/api/analyze_sentiment", methods=["POST"])
def analyze_sentiment():
    data = request.get_json(force=True)
    comment = data.get("comment", "").strip()
    if not comment:
        return jsonify({"error": "No comment provided"}), 400

    scores = analyzer.polarity_scores(comment)
    compound = scores["compound"]
    sentiment = (
        "positive" if compound >= 0.05 else
        "negative" if compound <= -0.05 else
        "neutral"
    )

    # quick keyword extraction
    words = re.findall(r"\b\w+\b", comment.lower())
    stop_words = {
        "the", "a", "an", "and", "or", "but", "in", "on", "at", "to",
        "for", "of", "with", "by", "is", "are", "was", "were", "be",
        "been", "being", "have", "has", "had", "do", "does", "did",
        "will", "would", "could", "should", "may", "might", "must",
        "can", "this", "that", "these", "those"
    }
    keywords = [w for w in words if len(w) > 3 and w not in stop_words][:5]

    return jsonify({
        "sentiment": sentiment,
        "scores": scores,
        "keywords": keywords
    })


@app.route("/api/process_feedback", methods=["POST"])
def process_feedback():
    data = request.get_json(force=True)
    comment = data.get("comment", "").strip()
    if comment:
        scores = analyzer.polarity_scores(comment)
        compound = scores["compound"]
        data["sentiment"] = (
            "positive" if compound >= 0.05 else
            "negative" if compound <= -0.05 else
            "neutral"
        )
        data["sentiment_scores"] = scores
    return jsonify({"status": "success", "data": data})


if __name__ == "__main__":
    app.run(debug=True)
