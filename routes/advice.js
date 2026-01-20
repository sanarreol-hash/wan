var express = require('express');
var router = express.Router();
const request = require('request');

router.get('/', (req, res) => {
  request('https://api.adviceslip.com/advice', (error, response, body) => {
    if (error) {
      return res.status(500).json({ error: "API request failed" });
    }
    if (response.statusCode !== 200) {
      return res.status(500).json({ error: "API returned non-200" });
    }

    const data = JSON.parse(body);
    res.json(data);
  });
});

module.exports = router;
