const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const app = express();
const legoRoutes = require("./routes/legoRoutes");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "API terhubung dengan sukses!"
    });
});

app.get("/api", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "API terhubung dengan sukses!"
    });
});

app.get("/health", (req, res) => {

    db.query("SELECT 1", (err) => {

        if (err) {
            return res.status(500).json({
                status: "ERROR",
                message: "Backend is running, but database is not connected",
                database: "disconnected",
                student: {
                    name: "Muhammad Zada Aufa Ningrat",
                    nim: "2411522035"
                    }
            });
        }

        res.status(200).json({
            status: "OK",
            message: "Backend is running",
            database: "connected",
            student: {
                    name: "Muhammad Zada Aufa Ningrat",
                    nim: "2411522035"
                    }
        });

    });

});

app.get("/schema", (req, res) => {
    res.json({
        student: {
            name: "Muhammad Zada Aufa Ningrat",
            nim: "2411522035"
        },
        resource: {
            name: "lego",
            label: "Data LEGO",
            description: "Aplikasi untuk mengelola koleksi LEGO"
        },
        fields: [
            {
                name: "nomor_set",
                label: "Nomor Set",
                type: "text",
                required: true,
                showInTable: true
            },
            {
                name: "nama_set",
                label: "Nama Set",
                type: "text",
                required: true,
                showInTable: true
            },
            {
                name: "jumlah_pieces",
                label: "Jumlah Pieces",
                type: "number",
                required: true,
                showInTable: true
            },
            {
                name: "tahun_rilis",
                label: "Tahun Rilis",
                type: "number",
                required: true,
                showInTable: true
            },
            {
                name: "harga",
                label: "Harga",
                type: "number",
                required: true,
                showInTable: true
            }
        ],
        endpoints: {
            list: "/lego",
            detail: "/lego/{id}",
            create: "/lego",
            update: "/lego/{id}",
            delete: "/lego/{id}"
        }
    });
});

app.use("/lego", legoRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});