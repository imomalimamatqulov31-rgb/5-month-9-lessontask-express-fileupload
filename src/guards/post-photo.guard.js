const app = require("converter-mb");
const path = require("path");
const { globalError, ClientError } = require("shokhijakhon-error-handler");
const { v4 } = require("uuid");


module.exports = (req, res, next) => {
    const allowedFormats = [".png", ".jpg", ".jpeg"];
    const allowedFileSize = 5
    try {
        let postImage = req.files?.post_image
        let currentImageExt = path.extname(postImage.name);
        if(!allowedFormats.includes(currentImageExt)) throw new ClientError('Invalid image format', 415)
            const currentFileSize = app.bits(postImage.size)  / (8 * 1024 * 1024)
        if(allowedFileSize < currentFileSize) throw new ClientError('Image size is too large. Minimum (5mb)', 413)
            req.filename = v4() + postImage.name
        return next()
    } catch (error) {
        return globalError(error, res)
        
    }

}
