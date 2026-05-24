const mongoose = require('mongoose');

const VideoSchema = new mongoose.Schema({
  videoId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  youtubeUrl: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return v.includes('youtube.com') || v.includes('youtu.be');
      },
      message: props => `${props.value} is not a valid YouTube URL!`
    }
  },
  url: {
    type: String
  },
  thumbnail: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Salary', 'Visa', 'Legal', 'Emergency', 'General'],
    required: true,
  },
  language: {
    type: String,
    enum: ['English', 'Sinhala', 'Tamil', 'All'],
    default: 'English',
  },
  views: {
    type: String,
    default: '0',
  },
  publishedAt: {
    type: Date,
  },
  keywords: {
    type: [String],
    default: [],
  },
  priorityScore: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

VideoSchema.index({ title: 'text', description: 'text', keywords: 'text' });

module.exports = mongoose.model('Video', VideoSchema);
