const axios = require("axios");

exports.analyzeText = async (text) => {
  try {

    const response = await axios.post(
      "https://api-inference.huggingface.co/models/cardiffnlp/twitter-roberta-base-sentiment-latest",
      { inputs: text },
      {
        headers: {
          Authorization: "Bearer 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"
        }
      }
    );

    const emotion = response.data[0][0].label;

    return {
      emotion: emotion,
      keywords: text.split(" ").slice(0,3),
      summary: "User expressed " + emotion + " emotion"
    };

  } catch (error) {

    console.log("API ERROR:", error.response?.data || error.message);

    return {
      emotion: "neutral",
      keywords: text.split(" ").slice(0,3),
      summary: "Analysis temporarily unavailable"
    };

  }
};