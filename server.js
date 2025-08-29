const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));


const FULL_NAME = process.env.FULL_NAME || "Radhika Chopde";
const DOB_DDMMYYYY = process.env.DOB_DDMMYYYY || "04082004";
const EMAIL = process.env.EMAIL || "radhikachopde5@gmail.com.com";
const ROLL_NUMBER = process.env.ROLL_NUMBER || "22BCI0203";

function buildUserId(fullName, dob) {
  const normalized = String(fullName).trim().toLowerCase().replace(/\s+/g, "_");
  return `${normalized}_${dob}`;
}

function isAlphaOnly(str) {
  return /^[A-Za-z]+$/.test(str);
}

function isDigitsOnly(str) {
  return /^\d+$/.test(str);
}

app.get("/", (_req, res) => {
  res.json({ status: "ok", docs: "POST /bfhl with { data: [...] }" });
});

app.post("/bfhl", (req, res) => {
  try {
    const body = req.body || {};
    const arr = body.data;

    if (!Array.isArray(arr)) {
      return res.status(200).json({
        is_success: false,
        user_id: buildUserId(FULL_NAME, DOB_DDMMYYYY),
        email: EMAIL,
        roll_number: ROLL_NUMBER,
        message: "Invalid input: body must be { data: [...] }",
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: "0",
        concat_string: ""
      });
    }

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];
    const alphaCharsForConcat = [];

    let sum = 0;

    for (let raw of arr) {
      const item = String(raw);

      for (const ch of item) {
        if (/[A-Za-z]/.test(ch)) alphaCharsForConcat.push(ch);
      }

      if (isAlphaOnly(item)) {
        alphabets.push(item.toUpperCase());
      } else if (isDigitsOnly(item)) {
        const n = parseInt(item, 10);
        if (n % 2 === 0) even_numbers.push(item);
        else odd_numbers.push(item);
        sum += n;
      } else if (/^[^A-Za-z0-9]$/.test(item)) {
        special_characters.push(item);
      } else {
        special_characters.push(item);
      }
    }
    const reversed = alphaCharsForConcat.reverse();
    const concat_string = reversed
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    return res.status(200).json({
      is_success: true,
      user_id: buildUserId(FULL_NAME, DOB_DDMMYYYY),
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string
    });
  } catch (err) {
    return res.status(200).json({
      is_success: false,
      user_id: buildUserId(FULL_NAME, DOB_DDMMYYYY),
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      message: "Server error",
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: ""
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`BFHL API running on port ${PORT}`);
});
