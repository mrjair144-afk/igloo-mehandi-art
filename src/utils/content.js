import { CalendarDays, Crown, Flower2, Gem, Home, Leaf, Map, Palette, PartyPopper, Send, Sparkles, Check, Heart } from 'lucide-react';

export const SERVICES = [
  { id: 'bridal', title: 'Bridal Mehndi', icon: Crown, popular: true, art: 'mandala',
    description: 'Detailed designs for hands and feet, planned around your wedding day.',
    details: ['Designs for hands, arms and feet', 'Share reference designs or your own ideas', 'Tell us your wedding date early so it can be planned'] },
  { id: 'non-bridal', title: 'Non-Bridal Mehndi', icon: Sparkles, popular: true, art: 'vine',
    description: 'Lovely designs for family, friends and wedding guests.',
    details: ['Suited to relatives, friends and guests', 'Simple or detailed styles', 'Mention how many people need mehndi'] },
  { id: 'engagement', title: 'Engagement Mehndi', icon: Gem, popular: true, art: 'ring',
    description: 'Elegant patterns that show off your ring and your celebration.',
    details: ['Designs that frame the ring hand', 'Front and back hand options', 'Ask about matching designs for family'] },
  { id: 'festival', title: 'Festival Mehndi', icon: PartyPopper, popular: true, art: 'paisley',
    description: 'Cheerful designs for festival days at home.',
    details: ['For festivals and family gatherings', 'Quick simple patterns or fuller designs', 'Group enquiries welcome'] },
  { id: 'traditional', title: 'Traditional Mehndi', icon: Flower2, popular: true, art: 'lotus',
    description: 'Classic motifs such as paisleys, florals and mandalas.',
    details: ['Paisley, floral and mandala motifs', 'Full or partial hand coverage', 'Good for religious and family functions'] },
  { id: 'occasion', title: 'All Occasion Mehndi', icon: Heart, popular: true, art: 'foot',
    description: 'Functions, baby showers, birthdays and every happy day in between.',
    details: ['For any celebration', 'Designs chosen to suit the occasion', 'Tell us the event when you enquire'] },
];

export const WHY_US = [
  { icon: Leaf, title: '100% Organic Mehndi Cones', text: 'Every design is applied using organic mehndi cones.' },
  { icon: Home, title: 'Home Service Available', text: 'Enjoy your mehndi in the comfort of your own home.' },
  { icon: Palette, title: 'Professional Mehndi Designs', text: 'Bridal, Arabic, traditional, simple, foot and engagement designs.' },
  { icon: Map, title: 'Multiple Locations', text: 'Serving Thuraiyur, Musiri, Trichy and Perambalur.' },
];

export const BOOKING_STEPS = [
  { icon: Sparkles, title: 'Select a Mehndi Service', text: 'Pick the style that suits your occasion.' },
  { icon: CalendarDays, title: 'Choose Your Event Date', text: 'Tell us the date and preferred time.' },
  { icon: Send, title: 'Submit Booking Enquiry', text: 'Send your details to Prassana.' },
  { icon: Check, title: 'Receive Confirmation', text: 'Your booking is confirmed only when Prassana replies.' },
];

// Add ONLY genuine customer reviews, with permission: { id, name, text, rating, service }
export const REVIEWS = [];

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export const FOOTER_LINKS = [...NAV_LINKS, { to: '/booking', label: 'Book Appointment' }];
