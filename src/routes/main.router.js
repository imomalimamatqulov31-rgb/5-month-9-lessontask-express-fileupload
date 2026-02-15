const { Router } = require("express");
const postRouter = require("./post.router");

const mainRouter = Router();

mainRouter.use("/posts", postRouter);


module.exports = mainRouter;