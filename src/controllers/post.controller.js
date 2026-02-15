const path  = require("path");
const { globalError } = require("shokhijakhon-error-handler");
const postValidator = require("../utils/validators/post.validator");
const postModel = require("../models/post.model");

module.exports = {
  async CREATEPOST (req, res){
    try {
        let newPost = req.body;
        await postValidator.validateAsync(newPost, {abortEarly: false});
      if(req.filename){
        await req.files.post_image.mv( path.join( process.cwd(), "uploads", "postPhotos", req.filename))
      }
      await postModel.create({...newPost, post_image: req.filename});

      return res.json({message: "Post successfully created !", status: 201})

    } catch (error) {
        return globalError(error, res)
        
    }
  }
}