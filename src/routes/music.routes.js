const express = require("express");
const musicController = require("../controllers/music.controller");
const multer=require('multer');
const albumController = require('../controllers/music.controller');
const authController = require('../middlewares/auth.middleware');


const upload=multer({
    storage:multer.memoryStorage()
})


const router=express.Router();

router.post('/upload',authController.authArtist,upload.single("music"),musicController.createMusic);
router.post('/album',authController.authArtist,albumController.createAlbum);
router.get('/',authController.authUser,musicController.getAllMusic);
router.get('/albums',authController.authUser,musicController.getAllAlbums);
router.get('/albums/:albumId',authController.authUser,musicController.getAlbumById);

module.exports=router;