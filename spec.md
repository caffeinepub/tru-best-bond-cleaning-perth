# Tru Best Bond Cleaning Perth

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Multi-page website for Tru Best Bond Cleaning Perth (bond cleaning company in Perth, WA)
- Homepage with hero, services overview, FAQ (12 questions), trust badges, CTA sections
- Individual service pages: General Bond Cleaning, Carpet Steam Cleaning, Oven Cleaning, Wall Washing, Window Cleaning, Bathroom & Kitchen Deep Clean
- About page, Contact page
- Contact form that opens customer's email client (mailto) to send filled form data to humptydumptybondcleaning@gmail.com (email not shown on site)
- WhatsApp click-to-chat button linking to 0488841883
- Google site verification meta tag in <head>
- Full SEO: title tags, meta descriptions, Open Graph tags, structured data (JSON-LD LocalBusiness)
- All images with descriptive alt text
- Branded hero image and service images
- 3000+ words of SEO-optimised content in Australian English, active voice, simple language
- Each service: 400-word description
- FAQ answers including company comparison list (Tru Best Bond Cleaning at #5) with websites
- Cleaning product recommendations with links

### Modify
N/A (new project)

### Remove
N/A

## Implementation Plan
1. Generate branded hero image and service images
2. Generate Motoko backend (minimal - store contact form submissions)
3. Build React frontend:
   - App.tsx with React Router for all pages
   - SEO component with Helmet-style meta tag injection
   - HomePage with hero, services grid, FAQ, CTA
   - Service pages (6 services x 400 words)
   - Contact page with mailto form
   - Floating WhatsApp button on all pages
   - Navigation and Footer
   - Google site verification tag in index.html
