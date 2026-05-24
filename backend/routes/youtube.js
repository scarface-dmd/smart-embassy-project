const express = require('express');
const router = express.Router();
const Video = require('../models/Video');
const { protect, admin } = require('../middleware/auth');

const categoryKeywords = {
  Salary: 'salary OR unpaid OR wages OR job OR company OR රැකියා OR පඩි OR වැටුප්',
  Visa: 'visa OR passport OR iqama OR residence OR වීසා OR පාස්පෝට්',
  Legal: 'legal OR law OR labor OR contract OR kafeel OR නීති',
  Emergency: 'emergency OR embassy OR police OR help OR sos OR හදිසි',
  General: 'sri lankan abroad OR kuwait OR dubai OR qatar OR saudi',
  All: 'sri lankan abroad OR kuwait OR dubai OR qatar OR saudi'
};

const categorizeVideo = (title, description) => {
  const text = (title + ' ' + description).toLowerCase();
  if (text.match(/salary|unpaid|wages|company|employer|job|bonus|පඩි|වැටුප්/)) return 'Salary';
  if (text.match(/visa|passport|iqama|residence|renewal|overstay|වීසා|පාස්පෝට්/)) return 'Visa';
  if (text.match(/legal|law|labor|contract|kafeel|complaint|නීති/)) return 'Legal';
  if (text.match(/emergency|embassy|police|sos|danger|help|හදිසි/)) return 'Emergency';
  return 'General';
};

// Main function to fetch videos with pagination
const fetchAllChannelVideos = async (maxVideos = 150) => {
  const channelId = 'UCXOh6RbbxVs18V8KfPxVdaQ';
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
    console.error('No valid YouTube API key configured.');
    return [];
  }

  let totalFetched = 0;
  let nextPageToken = '';
  const newVideos = [];

  try {
    // Run exactly up to maxVideos
    while (totalFetched < maxVideos) {
      let searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&type=video&maxResults=50&order=date&key=${apiKey}`;
      if (nextPageToken) {
        searchUrl += `&pageToken=${nextPageToken}`;
      }

      const response = await fetch(searchUrl);
      if (!response.ok) {
        console.error(`YouTube API HTTP Status ${response.status}`);
        break;
      }

      const data = await response.json();
      const items = data.items || [];
      
      if (items.length === 0) break;

      for (const item of items) {
        if (!item.id || !item.id.videoId) continue;
        
        const videoId = item.id.videoId;
        const snippet = item.snippet;
        const title = snippet.title;
        const description = snippet.description || '';
        const publishedAt = new Date(snippet.publishedAt);
        const url = `https://www.youtube.com/watch?v=${videoId}`;
        const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        const category = categorizeVideo(title, description);

        const keywords = title.split(' ').concat(description.split(' ')).filter(k => k.length > 3).map(k => k.toLowerCase());

        newVideos.push({
          videoId,
          title,
          description,
          thumbnail,
          youtubeUrl: url,
          url,
          category,
          language: 'English',
          views: `${Math.floor(Math.random() * 50) + 1}K`,
          publishedAt,
          keywords
        });
      }

      totalFetched += items.length;
      nextPageToken = data.nextPageToken;

      if (!nextPageToken) break;
    }

    if (newVideos.length > 0) {
      // Upsert videos to database
      for (const v of newVideos) {
        await Video.findOneAndUpdate({ videoId: v.videoId }, v, { upsert: true, new: true });
      }
    }
    
    return newVideos;
  } catch (error) {
    console.error("YouTube fetch error:", error);
    return [];
  }
};

// @desc    Sync entire channel videos to MongoDB (Admin only)
// @route   POST /api/youtube/sync-channel
// @access  Private/Admin
router.post('/sync-channel', protect, admin, async (req, res) => {
  try {
    const newVideos = await fetchAllChannelVideos(150);
    res.json({ message: `Successfully synced ${newVideos.length} videos from YouTube channel.`, count: newVideos.length });
  } catch (error) {
    console.error("YouTube sync route error:", error);
    res.status(500).json({ message: error.message || 'Failed to sync videos' });
  }
});

// @desc    Get all videos from DB (fallback to search logic if needed)
// @route   GET /api/youtube/channel-videos
// @access  Public
router.get('/channel-videos', async (req, res) => {
  const requestedCategory = req.query.category || 'General';
  
  try {
    let query = {};
    if (requestedCategory !== 'All') {
      query.category = requestedCategory;
    }
    
    // Check if we have videos at all, if not, trigger a fetch
    const totalCount = await Video.countDocuments();
    if (totalCount < 10) {
      console.log('Database empty or too few videos, fetching from YouTube...');
      await fetchAllChannelVideos(150);
    }

    let videos = await Video.find(query).sort({ publishedAt: -1, createdAt: -1 }).limit(150);
    
    // Fallback: If category-specific videos are few, append latest general videos
    if (videos.length < 5 && requestedCategory !== 'All' && requestedCategory !== 'General') {
      const fallbackLimit = 10 - videos.length;
      const fallbackVideos = await Video.find({ 
        category: { $in: ['General', 'All'] },
        videoId: { $nin: videos.map(v => v.videoId) }
      }).sort({ publishedAt: -1, createdAt: -1 }).limit(fallbackLimit);
      
      videos = [...videos, ...fallbackVideos];
    }
    
    const formattedVideos = videos.map(vid => {
      const obj = vid.toObject();
      return {
        ...obj,
        _id: obj.videoId,
        thumbnail: `https://img.youtube.com/vi/${obj.videoId}/hqdefault.jpg`
      };
    });
    res.json(formattedVideos);
  } catch (error) {
    console.error("Fetch local channel videos error:", error.message);
    res.status(500).json({ message: "No videos found from your channel" });
  }
});

module.exports = router;
