// Content governance (Section 3.6 & 13):
// No client names, company logos, star ratings, or fabricated endorsements are used.
// Cards demonstrate the approved layout and typography using clearly labeled sample previews
// until client-approved testimonials are supplied.

export const testimonialsPageContent = {
  eyebrow: 'Client Reviews',
  headline: 'What Florida Employers Value Most',
  subheadline:
    'Dedicated space for client-approved feedback from HR leaders and executives across Florida.',
  governanceNotice:
    'Prototype Preview: Sample testimonial cards below demonstrate the layout and visual hierarchy. Verified client quotes, names, and organizations will be added upon client approval.',
};

export const testimonialPlaceholders = [
  {
    id: 'featured-review',
    featured: true,
    statusLabel: 'Sample Layout • Pending Client Quote',
    sector: 'Multi-Location Florida Employer',
    quote:
      'Having an independent advisor who explains every renewal option in plain English—without pushing a carrier quota—completely changed how our leadership team approaches benefits.',
    attributionName: 'HR & Operations Leadership',
    attributionRole: 'Florida Employer (10–1,000 Employees) • Sample Attribution',
  },
  {
    id: 'review-healthcare',
    featured: false,
    statusLabel: 'Sample Layout • Pending Client Quote',
    sector: 'Healthcare & Clinics',
    quote:
      'Clear open-enrollment guides and one-on-one employee support took hours of repetitive benefits questions off our HR team’s plate.',
    attributionName: 'People & Culture Lead',
    attributionRole: 'Healthcare Organization • Sample Attribution',
  },
  {
    id: 'review-trades',
    featured: false,
    statusLabel: 'Sample Layout • Pending Client Quote',
    sector: 'Construction & Skilled Trades',
    quote:
      'From ERISA and ACA documentation to year-round claims advocacy, we finally have a benefits partner who stays engaged after enrollment closes.',
    attributionName: 'Finance & HR Director',
    attributionRole: 'Skilled Trades Employer • Sample Attribution',
  },
  {
    id: 'review-professional',
    featured: false,
    statusLabel: 'Sample Layout • Pending Client Quote',
    sector: 'Professional Services',
    quote:
      'Instead of simply shifting higher costs onto our staff, we got a practical plan-design strategy that protected both our team and our budget.',
    attributionName: 'Managing Partner',
    attributionRole: 'Professional Services Firm • Sample Attribution',
  },
];
