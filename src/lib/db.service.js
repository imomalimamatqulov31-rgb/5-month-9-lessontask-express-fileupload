const { default: mongoose } = require("mongoose");

async function DbConnection(){
    try {
        await mongoose.connect(`mongodb://127.0.0.1:27017/fileUpload` );

    } catch (error) {
        console.log(`Db connection error: ${error.message} `);
        throw new ClientError(`Db connection error: ${error.message} `);
        
        
    }
}
module.exports = DbConnection