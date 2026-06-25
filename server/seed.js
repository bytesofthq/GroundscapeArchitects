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
    const existingSettings = await Settings.findOne();
    if (!existingSettings) {
      await Settings.create({
        siteName: 'Groundscape Architects',
        tagline: 'Crafting Spaces, Building Dreams',
        primaryColor: '#2C3E2D',
        secondaryColor: '#8B7E66',
        accentColor: '#A69578',
        defaultTheme: 'light',
        contactInfo: {
          email: 'info@groundscapearchitects.com',
          phone: '+91 9876543210',
          address: '123 Architecture Lane',
          city: 'Mumbai',
          state: 'Maharashtra',
          country: 'India',
          whatsapp: '+919876543210',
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
          defaultTitle: 'Groundscape Architects | Architecture & Design',
          defaultDescription: 'Premier architecture firm specializing in innovative residential, commercial, and landscape design solutions. Crafting spaces that inspire.',
          keywords: 'architecture, architects, design, construction, interior design, landscape, residential, commercial, Mumbai',
        },
        footerText: '© 2024 Groundscape Architects. All rights reserved.',
        footerDescription: 'Creating innovative architectural solutions that blend aesthetics with functionality. Our designs reflect a commitment to sustainability and excellence.',
      });
      console.log('✅ Default settings created');
    }

    // 3. Create Default Hero
    const existingHero = await Hero.findOne({ page: 'home' });
    if (!existingHero) {
      await Hero.create({
        page: 'home',
        heading: 'Crafting Architectural Excellence',
        subHeading: 'Where Vision Meets Structure — Creating Spaces That Inspire and Endure',
        ctaButton: { text: 'View Our Projects', link: '/projects' },
        secondaryButton: { text: 'Get In Touch', link: '/contact' },
        overlayOpacity: 0.5,
        textAlignment: 'center',
        isActive: true,
      });
      console.log('✅ Default hero created');
    }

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
    const existingAbout = await About.findOne();
    if (!existingAbout) {
      await About.create({
        mission: 'To create innovative architectural solutions that harmonize with the environment while meeting the evolving needs of our clients and communities.',
        vision: 'To be recognized as a leading architecture firm that transforms spaces into inspiring experiences through sustainable design and creative excellence.',
        history: 'Founded in 2010, Groundscape Architects has grown from a small studio to a premier architecture firm, delivering over 200 projects across residential, commercial, and landscape design.',
        companyStory: 'Groundscape Architects was born from a passion for creating spaces that tell stories. Our journey began with a simple belief: great architecture should not just shelter but inspire. Over the years, we have assembled a team of visionary architects and designers who share this philosophy.',
        founderMessage: 'Architecture is not just about buildings. It is about creating environments that enhance human experience. At Groundscape, every line we draw, every space we design, carries the weight of this responsibility.',
        founderName: 'Ar. Founder Name',
        founderDesignation: 'Founder & Principal Architect',
        values: [
          { title: 'Innovation', description: 'Pushing boundaries with creative design solutions', icon: 'FaLightbulb' },
          { title: 'Sustainability', description: 'Building responsibly for future generations', icon: 'FaLeaf' },
          { title: 'Excellence', description: 'Delivering exceptional quality in every project', icon: 'FaStar' },
          { title: 'Integrity', description: 'Transparent and honest in all our dealings', icon: 'FaHandshake' },
        ],
        achievements: [
          { number: '200', label: 'Projects Completed', icon: 'FaBuilding' },
          { number: '15', label: 'Years Experience', icon: 'FaClock' },
          { number: '50', label: 'Team Members', icon: 'FaUsers' },
          { number: '25', label: 'Awards Won', icon: 'FaTrophy' },
        ],
      });
      console.log('✅ Default about page created');
    }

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
    const existingCTA = await CTA.findOne();
    if (!existingCTA) {
      await CTA.create({
        title: 'Ready to Build Your Dream?',
        subtitle: "Let's Create Something Extraordinary Together",
        description: 'Contact us today to discuss your next architectural project. Our team of experts is ready to bring your vision to life.',
        buttonText: 'Start Your Project',
        buttonLink: '/contact',
        secondaryButtonText: 'View Portfolio',
        secondaryButtonLink: '/projects',
        isActive: true,
        page: 'home',
      });
      console.log('✅ Default CTA created');
    }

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
