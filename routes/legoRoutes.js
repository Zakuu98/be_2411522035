const express = require("express");
const router = express.Router();

const legoController = require("../controllers/legoController");

// GET /lego
router.get("/", legoController.getAllLego);

// GET /lego/:id
router.get("/:id", legoController.getLegoById);

// POST /lego
router.post("/", legoController.createLego);

// PUT /lego/:id
router.put("/:id", legoController.updateLego);

// DELETE /lego/:id
router.delete("/:id", legoController.deleteLego);

module.exports = router;