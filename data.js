// Built by @frenkiofficial — https://github.com/frenkiofficial

// Sample data for the AI Testimonial Collector.
// Collects customer reviews, shows the average rating and the star
// distribution, and turns happy customers into website-ready proof:
// a request message, an approval workflow and an embed snippet.
var TESTIMONIAL_DATA = {
  services: [
    "Website redesign",
    "Social media management",
    "SEO articles",
    "WhatsApp automation",
    "Online store admin",
    "Presentation design",
    "Data cleanup"
  ],
  requestTemplate: "Hi {name},\n\nThank you for working with us on {service} for {business}. " +
    "We're glad it went well — and we'd love to share your experience with future customers.\n\n" +
    "Would you write 2–3 sentences about the result? You can simply reply to this message. " +
    "With your permission, we'll show it on our website with your name and business.\n\n" +
    "Thank you so much!\n— The Saber Soft team",
  testimonials: [
    {
      id: "t1", name: "Maya Chen", business: "Luna Boutique", service: "Website redesign",
      rating: 5, status: "published", date: "Dec 2, 2026",
      quote: "Aqua rebuilt our website in a week and sales went up 30% the next month. The whole process felt easy — we just answered a few questions and it was done."
    },
    {
      id: "t2", name: "Daniel Kim", business: "Harbor & Bean", service: "Social media management",
      rating: 5, status: "published", date: "Nov 28, 2026",
      quote: "Our Instagram finally looks like a real brand. Bookings from social doubled in six weeks."
    },
    {
      id: "t3", name: "Sofia Ramirez", business: "Bloom Studio", service: "SEO articles",
      rating: 4, status: "published", date: "Nov 25, 2026",
      quote: "The articles bring us steady traffic every week. A couple of pieces needed small edits, but overall very happy."
    },
    {
      id: "t4", name: "Jordan Lee", business: "Northwind Fitness", service: "WhatsApp automation",
      rating: 5, status: "published", date: "Nov 20, 2026",
      quote: "Members get answers in seconds now, even at midnight. Support tickets dropped by half."
    },
    {
      id: "t5", name: "Amara Okafor", business: "Petals & Co", service: "Online store admin",
      rating: 3, status: "published", date: "Nov 15, 2026",
      quote: "Orders are tidier and stock counts are finally right. Communication was slow in the first week, then it improved."
    },
    {
      id: "t6", name: "Zoe Patel", business: "Bright Legal", service: "Presentation design",
      rating: 4, status: "pending", date: "Dec 4, 2026",
      quote: "The pitch deck looked sharp and won us the client. Turnaround was faster than promised."
    },
    {
      id: "t7", name: "Elena Ruiz", business: "Casa Verde", service: "Website redesign",
      rating: 5, status: "pending", date: "Dec 5, 2026",
      quote: "Beautiful site, and it loads fast on phones. Our guests keep complimenting the booking page."
    },
    {
      id: "t8", name: "Tom Becker", business: "Becker Plumbing", service: "Data cleanup",
      rating: 2, status: "published", date: "Nov 10, 2026",
      quote: "The spreadsheet work was correct, but the first draft arrived two days late. The final version is good."
    }
  ]
};
