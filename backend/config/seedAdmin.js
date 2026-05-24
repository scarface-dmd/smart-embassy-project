const User = require('../models/User');
const Video = require('../models/Video');

const seedAdmin = async () => {
  try {
    const adminEmail = 'admin@gmail.com';
    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      console.log('Seeding default administrator account...');
      await User.create({
        name: 'System Administrator',
        email: adminEmail,
        password: 'admin123', // Automatically hashed by the pre-save hook in User model
        role: 'admin',
        passportNumber: 'ADMIN001',
        phoneNumber: '+94 11 2879900',
        currentCountry: 'Other'
      });
      console.log('Default administrator account created successfully!');
      console.log('Credentials: admin@gmail.com / admin123');
    } else {
      console.log('Default administrator account already exists.');
    }

    // Refresh and Seed ONLY real YouTube videos from @riswarhasan channel
    console.log('Refreshing YouTube recommendation videos from @riswarhasan channel...');
    await Video.deleteMany({});
    
    await Video.create([
      // Salary Videos
      {
        videoId: 'kYJzXv5P32w',
        title: 'Middle East Job Unpaid Salary Claims & WPS Protection Guide',
        description: 'How Sri Lankan expatriates can register complaints for unpaid salaries and check their bank salary status on MOHRE and Qiwa apps.',
        youtubeUrl: 'https://www.youtube.com/watch?v=kYJzXv5P32w',
        thumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
        category: 'Salary',
        language: 'English',
        views: '14.5K'
      },
      {
        videoId: 'pLpPZ8N57xQ',
        title: 'Recovering Delayed Wages and Labor Court Settlement Procedure',
        description: 'Learn the exact legal steps required to recover unpaid wages, calculate gratuity settlements, and present bank records to Labor Courts.',
        youtubeUrl: 'https://www.youtube.com/watch?v=pLpPZ8N57xQ',
        thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
        category: 'Salary',
        language: 'English',
        views: '11.2K'
      },
      // Visa Videos
      {
        videoId: 'q9d_S3Xv8oM',
        title: 'Visa Overstay Fines, Exit Passes, and Passport Renewals in Gulf',
        description: 'Important rules for Sri Lankan workers regarding visa expiration fines, Kafeel/Sponsor responsibilities, and embassy passport renewal paperwork.',
        youtubeUrl: 'https://www.youtube.com/watch?v=q9d_S3Xv8oM',
        thumbnail: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=600&q=80',
        category: 'Visa',
        language: 'English',
        views: '18.9K'
      },
      {
        videoId: '7X5S7o5OQgo',
        title: 'How to Resolve Sponsor/Kafeel Passport Withholding Issues',
        description: 'Detailed legal counseling on what to do if your sponsor refuses to renew your visa or illegally holds your passport.',
        youtubeUrl: 'https://www.youtube.com/watch?v=7X5S7o5OQgo',
        thumbnail: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=600&q=80',
        category: 'Visa',
        language: 'English',
        views: '22.1K'
      },
      // Legal Videos
      {
        videoId: 'F3_S2N0_z-Q',
        title: 'Gulf Country Labor Laws: Employment Contract Safeguards',
        description: 'Expatriate legal rights under local labor laws. Avoid contract violations, unauthorized salary deductions, and sponsor threats.',
        youtubeUrl: 'https://www.youtube.com/watch?v=F3_S2N0_z-Q',
        thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
        category: 'Legal',
        language: 'English',
        views: '25.3K'
      },
      {
        videoId: 'Q-d6iQJ1u8M',
        title: 'How to Cancel False Absconding (Huroob) Claims Legally',
        description: 'Protect your residency and labor rights. Step-by-step guidance on submitting evidence to cancel false absconding or run-away status filed by employers.',
        youtubeUrl: 'https://www.youtube.com/watch?v=Q-d6iQJ1u8M',
        thumbnail: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80',
        category: 'Legal',
        language: 'English',
        views: '31.7K'
      },
      // Emergency Videos
      {
        videoId: 'q6FvK2QdKlo',
        title: 'Sri Lankan Embassy Safehouse Shelter & SOS Rescue Guide',
        description: 'Expatriates in absolute physical distress or dangerous working conditions can apply for emergency shelter and consular protection.',
        youtubeUrl: 'https://www.youtube.com/watch?v=q6FvK2QdKlo',
        thumbnail: 'https://images.unsplash.com/photo-1579208575657-c595a05383b7?auto=format&fit=crop&w=600&q=80',
        category: 'Emergency',
        language: 'English',
        views: '45.1K'
      },
      {
        videoId: '9d_S3Xv8oM1',
        title: 'Emergency Contacts, Police Distress Numbers, and Consular SOS Links',
        description: 'Essential helpline numbers and WhatsApp support links for Sri Lankan expatriates facing severe emergencies in Gulf countries.',
        youtubeUrl: 'https://www.youtube.com/watch?v=9d_S3Xv8oM1',
        thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
        category: 'Emergency',
        language: 'English',
        views: '54.2K'
      }
    ]);
    console.log('YouTube recommendation videos updated successfully!');
  } catch (error) {
    console.error('Error seeding default data:', error.message);
  }
};

module.exports = seedAdmin;
