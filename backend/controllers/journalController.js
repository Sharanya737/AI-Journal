const db = require("../database");
const { analyzeText } = require("../services/llmService");

exports.createJournal = (req, res) => {

  const { userId, ambience, text } = req.body;

  if (!userId || !text) {
    return res.status(400).json({
      error: "userId and text are required"
    });
  }

  db.run(
    "INSERT INTO journals (userId, ambience, text) VALUES (?, ?, ?)",
    [userId, ambience, text],
    function (err) {

      if (err) return res.status(500).json(err);

      res.json({
        message: "Journal saved",
        journalId: this.lastID
      });

    }
  );
};

exports.getJournals = (req, res) => {

  const userId = req.params.userId;

  db.all(
    "SELECT * FROM journals WHERE userId = ?",
    [userId],
    (err, rows) => {

      if (err) return res.status(500).json(err);

      res.json(rows);

    }
  );
};

exports.analyzeJournal = async (req, res) => {

  const { text, journalId } = req.body;

  if (!text) {
    return res.status(400).json({
      error: "text is required"
    });
  }

  try {

    const result = await analyzeText(text);

    if (journalId) {

      db.run(
        "UPDATE journals SET emotion=?, keywords=? WHERE id=?",
        [result.emotion, result.keywords.join(","), journalId]
      );

    }

    res.json(result);

  } catch (error) {

    res.status(500).json({
      error: "LLM analysis failed"
    });

  }

};

exports.getInsights = (req, res) => {

  const userId = req.params.userId;

  db.all(
    "SELECT * FROM journals WHERE userId = ?",
    [userId],
    (err, rows) => {

      if (err) return res.status(500).json(err);

      const totalEntries = rows.length;

      const emotionCount = {};
      const ambienceCount = {};
      let keywords = [];

      rows.forEach((entry) => {

        if (entry.emotion) {

          emotionCount[entry.emotion] =
            (emotionCount[entry.emotion] || 0) + 1;

        }

        ambienceCount[entry.ambience] =
          (ambienceCount[entry.ambience] || 0) + 1;

        if (entry.keywords) {

          keywords = keywords.concat(entry.keywords.split(","));

        }

      });

      const topEmotion = Object.keys(emotionCount)
        .sort((a, b) => emotionCount[b] - emotionCount[a])[0];

      const mostUsedAmbience = Object.keys(ambienceCount)
        .sort((a, b) => ambienceCount[b] - ambienceCount[a])[0];

      res.json({
        totalEntries,
        topEmotion,
        mostUsedAmbience,
        recentKeywords: [...new Set(keywords)].slice(0, 5)
      });

    }
  );
};