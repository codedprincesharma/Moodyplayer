const express = require('express')
const multer = require('multer')
const uploadFile = require('../service/stroage.service')
const songModal = require('../modals/songs.modal')
const router = express.Router()

const upload = multer({ storage: multer.memoryStorage() })

router.post('/song', upload.single("audio"), async (req, res) => {
  console.log(req.body)
  console.log(req.file)
  const fileData = await uploadFile(req.file)

  const song = await songModal.create({
    title: req.body.title,
    artist: req.body.artist,
    audio: fileData.url,
    mood: req.body.mood
  })

  res.status(201).json({
    message: "song created succesfully",
    song: song
  })
})

router.get('/song', async(req, res) => {
  const { mood } = req.query;
  const songs = await songModal.find({
    mood: mood
  })
  res.status(200).json({
    message:"songs featch succesfulluy",
    songs
  })
})


module.exports = router