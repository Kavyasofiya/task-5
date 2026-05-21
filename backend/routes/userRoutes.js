const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/users", (req, res) => {

  const sql = "SELECT * FROM users";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

router.put("/toggle/:id", (req, res) => {

  const userId = req.params.id;

  const getUser =
    "SELECT available FROM users WHERE id = ?";

  db.query(getUser, [userId], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    const currentStatus =
      result[0].available;

    const updateSql =
      "UPDATE users SET available = ? WHERE id = ?";

    db.query(
      updateSql,
      [!currentStatus, userId],
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: "Status Updated",
        });

      }
    );

  });

});

module.exports = router;