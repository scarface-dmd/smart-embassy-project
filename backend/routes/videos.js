const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const { protect, admin } = require('../middleware/auth');

// Helper to extract YouTube videoId
const getYouTubeId = (url) => {
  if (!url) return '';
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : '';
};

// @desc    Get all videos
// @route   GET /api/videos
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, language } = req.query;
    let query = {};
    
    if (category && category !== 'All') {
      query.category = category;
    }
    
    if (language && language !== 'All') {
      query.language = { $in: [language, 'All'] };
    }

    const videos = await Video.find(query).sort({ createdAt: -1 });
    
    const formattedVideos = videos.map(vid => {
      const obj = vid.toObject();
      const videoId = getYouTubeId(obj.youtubeUrl) || obj._id;
      return {
        ...obj,
        videoId: videoId,
        thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      };
    });

    res.json(formattedVideos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Add a video (Admin only)
// @route   POST /api/videos
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  const { title, description, youtubeUrl, thumbnail, category, language, keywords, priorityScore } = req.body;

  if (!title || !youtubeUrl || !thumbnail || !category) {
    return res.status(400).json({ message: 'Please provide title, youtubeUrl, thumbnail, and category' });
  }

  if (!youtubeUrl.includes('youtube.com') && !youtubeUrl.includes('youtu.be')) {
    return res.status(400).json({ message: 'Only valid YouTube URLs are accepted' });
  }

  try {
    const viewsCount = `${Math.floor(Math.random() * 40) + 1}.${Math.floor(Math.random() * 9)}K`;

    const video = await Video.create({
      title,
      description: description || '',
      youtubeUrl,
      thumbnail,
      category,
      language: language || 'English',
      views: viewsCount,
      keywords: keywords ? (Array.isArray(keywords) ? keywords : keywords.split(',').map(k => k.trim()).filter(k => k)) : [],
      priorityScore: Number(priorityScore) || 0
    });

    res.status(201).json(video);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update a video (Admin only)
// @route   PUT /api/videos/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  const { title, description, youtubeUrl, thumbnail, category, language, keywords, priorityScore } = req.body;

  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    if (title) video.title = title;
    if (description !== undefined) video.description = description;
    if (youtubeUrl) {
      if (!youtubeUrl.includes('youtube.com') && !youtubeUrl.includes('youtu.be')) {
        return res.status(400).json({ message: 'Only valid YouTube URLs are accepted' });
      }
      video.youtubeUrl = youtubeUrl;
    }
    if (thumbnail) video.thumbnail = thumbnail;
    if (category) video.category = category;
    if (language) video.language = language;
    if (keywords !== undefined) {
      video.keywords = Array.isArray(keywords) 
        ? keywords 
        : keywords.split(',').map(k => k.trim()).filter(k => k);
    }
    if (priorityScore !== undefined) video.priorityScore = Number(priorityScore) || 0;

    await video.save();
    res.json(video);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a video (Admin only)
// @route   DELETE /api/videos/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    await video.deleteOne();
    res.json({ message: 'Video removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
