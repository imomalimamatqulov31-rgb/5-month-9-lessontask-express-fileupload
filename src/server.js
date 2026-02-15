require("dotenv").config();
const path = require("path");
const express = require("express");
const DbConnection = require("./lib/db.service");
const mainRouter = require("./routes/main.router");
const fileUpload = require("express-fileupload");

DbConnection().catch(() => process.exit(1))
const app = express();
app.use(express.json());
app.use(fileUpload());
app.use( "/photos", express.static( path.join( process.cwd(), "uploads", "postPhotos" ) ) );

app.use("/api", mainRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});





