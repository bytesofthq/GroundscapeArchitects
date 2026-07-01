/**
 * Database Seed Script
 * 
 * Initializes the database with:
 * - Super admin user
 * - Default settings
 * - Default home sections
 * - Default hero
 * - Default menus
 * - Sample project categories
 * - Default pages (Privacy Policy, Terms)
 * 
 * Run: node seed.js
 */

import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import User from './models/User.js';
import Settings from './models/Settings.js';
import Hero from './models/Hero.js';
import HomeSection from './models/HomeSection.js';
import About from './models/About.js';
import Menu from './models/Menu.js';
import ProjectCategory from './models/ProjectCategory.js';
import Page from './models/Page.js';
import Statistic from './models/Statistic.js';
import CTA from './models/CTA.js';
import { generateSlug } from './utils/helpers.js';

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // 1. Create Super Admin
    const existingAdmin = await User.findOne({ role: 'superadmin' });
    if (!existingAdmin) {
      await User.create({
        name: 'Super Admin',
        email: 'admin@groundscape.com',
        password: 'Admin@123456',
        role: 'superadmin',
      });
      console.log('✅ Super Admin created (admin@groundscape.com / Admin@123456)');
    } else {
      console.log('ℹ️  Super Admin already exists');
    }

    // 2. Create Default Settings
    await Settings.deleteMany({});
    await Settings.create({
      siteName: 'Groundscape Design Studio',
      tagline: 'Architectural Planning • Interior Design • Construction',
      primaryColor: '#2C322E',
      secondaryColor: '#8C9688',
      accentColor: '#ECEFEA',
      defaultTheme: 'dark',
      contactInfo: {
        email: 'groundscapedesignstudio@gmail.com',
        phone: '+91 8172861786',
        address: 'Delhi | Lucknow | Gorakhpur',
        city: 'Delhi',
        state: 'Delhi',
        country: 'India',
        whatsapp: '+918172861786',
      },
      businessHours: [
        { day: 'Monday', open: '09:00', close: '18:00' },
        { day: 'Tuesday', open: '09:00', close: '18:00' },
        { day: 'Wednesday', open: '09:00', close: '18:00' },
        { day: 'Thursday', open: '09:00', close: '18:00' },
        { day: 'Friday', open: '09:00', close: '18:00' },
        { day: 'Saturday', open: '10:00', close: '14:00' },
        { day: 'Sunday', open: '00:00', close: '00:00', isClosed: true },
      ],
      seo: {
        defaultTitle: 'Groundscape Design Studio | Arif Kamal | Principal Architect',
        defaultDescription: 'Groundscape Design Studio led by Founder & Principal Architect Arif Kamal. Specialized in Architectural planning, Interior Design, Turnkey Projects, and Structure Consultation across Delhi, Lucknow, Gorakhpur.',
        keywords: 'architecture, architects, Groundscape Design Studio, Arif Kamal, interior design, turnkey project, Gorakhpur, Lucknow, Delhi, healthcare architect',
      },
      footerText: '© 2026 Groundscape Design Studio. All rights reserved.',
      footerDescription: 'Groundscape Design Studio led by Founder & Principal Architect Arif Kamal. Specialized in Architectural planning, Interior Design, Turnkey Projects, Structure Consultation, and Landscape Design.',
    });
    console.log('✅ Default settings created');

    // 3. Create Default Hero
    await Hero.deleteMany({ page: 'home' });
    await Hero.create({
      page: 'home',
      heading: 'Groundscape Design Studio',
      subHeading: 'Where Vision Meets Structure',
      ctaButton: { text: 'Explore Portfolio', link: '/projects' },
      secondaryButton: { text: 'Start Consultation', link: '/contact' },
      overlayOpacity: 0.6,
      textAlignment: 'center',
      isActive: true,
    });
    console.log('✅ Default hero created');

    // 4. Create Home Sections
    const homeSections = [
      { sectionKey: 'featured_projects', title: 'Featured Projects', subtitle: 'Our Finest Work', order: 1 },
      { sectionKey: 'latest_projects', title: 'Latest Projects', subtitle: 'Recent Completions', order: 2 },
      { sectionKey: 'project_categories', title: 'Explore Categories', subtitle: 'Browse by Type', order: 3 },
      { sectionKey: 'why_choose_us', title: 'Why Choose Us', subtitle: 'Our Advantages', order: 4 },
      { sectionKey: 'statistics', title: 'Our Numbers', subtitle: 'Achievements in Figures', order: 5 },
      { sectionKey: 'services', title: 'Our Services', subtitle: 'What We Offer', order: 6 },
      { sectionKey: 'working_process', title: 'Our Process', subtitle: 'How We Work', order: 7 },
      { sectionKey: 'team', title: 'Our Team', subtitle: 'Meet the Experts', order: 8 },
      { sectionKey: 'testimonials', title: 'Testimonials', subtitle: 'What Our Clients Say', order: 9 },
      { sectionKey: 'awards', title: 'Awards & Recognition', subtitle: 'Our Achievements', order: 10 },
      { sectionKey: 'latest_blogs', title: 'Latest Insights', subtitle: 'From Our Blog', order: 11 },
      { sectionKey: 'instagram_gallery', title: 'Gallery', subtitle: 'Follow Our Journey', order: 12 },
      { sectionKey: 'client_logos', title: 'Trusted By', subtitle: 'Our Valued Clients', order: 13 },
      { sectionKey: 'cta', title: 'Start Your Project', subtitle: "Let's Build Something Amazing", order: 14 },
    ];

    for (const section of homeSections) {
      await HomeSection.findOneAndUpdate(
        { sectionKey: section.sectionKey },
        { $setOnInsert: section },
        { upsert: true }
      );
    }
    console.log('✅ Home sections initialized');

    // 5. Create Default About
    await About.deleteMany({});
    await About.create({
      mission: 'To create innovative architectural solutions that harmonize with the environment while meeting the evolving needs of our clients and communities.',
      vision: 'To be recognized as a leading architecture and design studio that transforms spaces into inspiring experiences.',
      history: 'Founded in 2010, Groundscape Design Studio has grown from a small studio to a premier architecture firm, delivering over 250 projects across residential, commercial, and landscape design.',
      companyStory: 'Groundscape Design Studio was born from a passion for creating spaces that tell stories. Led by Founder & Principal Architect Arif Kamal, our journey began with a simple belief: great architecture should not just shelter but inspire.',
      founderMessage: 'Architecture is not just about buildings. It is about creating environments that enhance human experience. At Groundscape, every line we draw, every space we design, carries the weight of this responsibility.',
      founderName: 'Arif Kamal',
      founderDesignation: 'Founder & Principal Architect',
      values: [
        { title: 'Innovation', description: 'Pushing boundaries with creative design solutions', icon: 'FaLightbulb' },
        { title: 'Sustainability', description: 'Building responsibly for future generations', icon: 'FaLeaf' },
        { title: 'Excellence', description: 'Delivering exceptional quality in every project', icon: 'FaStar' },
        { title: 'Integrity', description: 'Transparent and honest in all our dealings', icon: 'FaHandshake' },
      ],
      achievements: [
        { number: '250', label: 'Projects Completed', icon: 'FaBuilding' },
        { number: '15', label: 'Years Experience', icon: 'FaClock' },
        { number: '7', label: 'Design Specialties', icon: 'FaCheckCircle' },
        { number: '3', label: 'Design Offices', icon: 'FaMapMarkerAlt' },
      ],
    });
    console.log('✅ Default about page created');

    // 6. Create Default Menus
    const headerMenu = await Menu.findOne({ name: 'header' });
    if (!headerMenu) {
      await Menu.create({
        name: 'header',
        items: [
          { label: 'Home', url: '/', order: 0 },
          { label: 'About', url: '/about', order: 1 },
          { label: 'Projects', url: '/projects', order: 2 },
          { label: 'Services', url: '/services', order: 3 },
          { label: 'Blog', url: '/blog', order: 4 },
          { label: 'Gallery', url: '/gallery', order: 5 },
          { label: 'Contact', url: '/contact', order: 6 },
        ],
      });
      console.log('✅ Header menu created');
    }

    const footerMenu = await Menu.findOne({ name: 'footer' });
    if (!footerMenu) {
      await Menu.create({
        name: 'footer',
        items: [
          { label: 'Privacy Policy', url: '/privacy-policy', order: 0 },
          { label: 'Terms & Conditions', url: '/terms', order: 1 },
          { label: 'FAQ', url: '/faq', order: 2 },
          { label: 'Careers', url: '/careers', order: 3 },
          { label: 'Awards', url: '/awards', order: 4 },
          { label: 'Team', url: '/team', order: 5 },
        ],
      });
      console.log('✅ Footer menu created');
    }

    // 7. Create Project Categories
    const categories = [
      'Residential', 'Commercial', 'Interior', 'Landscape',
      'Hospital', 'Educational', 'Industrial', 'Luxury Villa',
      'Apartment', 'Hotels', 'Public Spaces',
    ];

    for (const name of categories) {
      await ProjectCategory.findOneAndUpdate(
        { name },
        { $setOnInsert: { name, slug: generateSlug(name), isActive: true } },
        { upsert: true }
      );
    }
    console.log('✅ Project categories created');

    // 8. Create Default Statistics
    const existingStats = await Statistic.countDocuments();
    if (existingStats === 0) {
      await Statistic.insertMany([
        { label: 'Projects Completed', value: '200', suffix: '+', icon: 'FaBuilding', order: 1 },
        { label: 'Years of Experience', value: '15', suffix: '+', icon: 'FaClock', order: 2 },
        { label: 'Team Members', value: '50', suffix: '+', icon: 'FaUsers', order: 3 },
        { label: 'Awards Won', value: '25', suffix: '+', icon: 'FaTrophy', order: 4 },
      ]);
      console.log('✅ Default statistics created');
    }

    // 9. Create Default CTA
    await CTA.deleteMany({});
    await CTA.create({
      title: 'Ready to Build Your Vision?',
      subtitle: "Let's Create Something Extraordinary Together",
      description: 'Connect with Principal Architect Arif Kamal for a customized structure blueprint, interior layout, or full turnkey project execution.',
      buttonText: 'Book Consultation',
      buttonLink: '/contact',
      secondaryButtonText: 'Message WhatsApp',
      secondaryButtonLink: 'https://wa.me/918172861786',
      isActive: true,
      page: 'home',
    });
    console.log('✅ Default CTA created');

    // 10. Create Default Pages
    const defaultPages = [
      {
        title: 'Privacy Policy',
        slug: 'privacy-policy',
        content: '<h2>Privacy Policy</h2><p>This privacy policy describes how Groundscape Architects collects, uses, and protects your personal information. We are committed to protecting your privacy and ensuring your personal data is handled in compliance with applicable data protection laws.</p><h3>Information We Collect</h3><p>We may collect personal information including your name, email address, phone number, and any other information you provide through our contact forms or services.</p><h3>How We Use Your Information</h3><p>We use the information we collect to provide and improve our services, communicate with you, and comply with legal obligations.</p><h3>Contact Us</h3><p>If you have any questions about this Privacy Policy, please contact us at info@groundscapearchitects.com.</p>',
      },
      {
        title: 'Terms & Conditions',
        slug: 'terms',
        content: '<h2>Terms & Conditions</h2><p>Welcome to Groundscape Architects. By accessing and using this website, you agree to the following terms and conditions.</p><h3>Use of Website</h3><p>This website is provided for informational purposes only. The content on this site is subject to change without notice.</p><h3>Intellectual Property</h3><p>All content, including text, images, and designs, are the intellectual property of Groundscape Architects and may not be reproduced without written permission.</p><h3>Limitation of Liability</h3><p>Groundscape Architects shall not be liable for any damages arising from the use of this website.</p>',
      },
    ];

    for (const page of defaultPages) {
      await Page.findOneAndUpdate(
        { slug: page.slug },
        { $setOnInsert: page },
        { upsert: true }
      );
    }
    console.log('✅ Default pages created');

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('📧 Admin Login:');
    console.log('   Email: admin@groundscape.com');
    console.log('   Password: Admin@123456\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedDB();
