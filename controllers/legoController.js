const db = require("../config/db");

exports.getAllLego = (req, res) => {

    const sql = "SELECT * FROM lego";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json(results);
    });
};

exports.getLegoById = (req, res) => {

    const { id } = req.params;

    const sql = "SELECT * FROM lego WHERE id = ?";

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Data LEGO tidak ditemukan"
            });
        }

        res.json(results[0]);
    });
};

exports.createLego = (req, res) => {

    const {
        nomor_set,
        nama_set,
        jumlah_pieces,
        tahun_rilis,
        harga
    } = req.body;

    const sql = `
        INSERT INTO lego
        (nomor_set, nama_set, jumlah_pieces, tahun_rilis, harga)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            nomor_set,
            nama_set,
            jumlah_pieces,
            tahun_rilis,
            harga
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.status(201).json({
                message: "Data LEGO berhasil ditambahkan",
                id: result.insertId
            });
        }
    );
};

exports.updateLego = (req, res) => {

    const { id } = req.params;

    const {
        nomor_set,
        nama_set,
        jumlah_pieces,
        tahun_rilis,
        harga
    } = req.body;

    const sql = `
        UPDATE lego
        SET
            nomor_set = ?,
            nama_set = ?,
            jumlah_pieces = ?,
            tahun_rilis = ?,
            harga = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            nomor_set,
            nama_set,
            jumlah_pieces,
            tahun_rilis,
            harga,
            id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Data LEGO tidak ditemukan"
                });
            }

            res.json({
                message: "Data LEGO berhasil diperbarui"
            });
        }
    );
};

exports.deleteLego = (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM lego WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Data LEGO tidak ditemukan"
            });
        }

        res.json({
            message: "Data LEGO berhasil dihapus"
        });
    });
};