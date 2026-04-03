require('dotenv').config();
const ImageKit = require('imagekit'); 

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.URL_END_POINT
});

async function uploadFile(file){
   
    const result = await imagekit.upload({
        file: file,
        fileName: "music_" + Date.now(),
        folder: "yt-complete-backend/music"
    });
    return result;
}

module.exports = { uploadFile };