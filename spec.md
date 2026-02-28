# Build Your Future With Game

## Current State
New project. No existing code or backend.

## Requested Changes (Diff)

### Add
- Tournament registration form (player name, team name, in-game ID, contact info)
- Payment proof submission system with manual admin verification (upload screenshot, status tracking)
- WhatsApp support floating button
- Community tournament information page (rules, prizes, brackets)
- YouTube live streaming embed section
- Weekly tournament schedule display (day, time, mode, slots)
- Member access system with 7-day expiry (registration grants membership, backend tracks expiry)
- Admin panel to verify payment proofs and manage tournament entries

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- Data types: Tournament, Registration, PaymentProof, Member
- Registration submission (store name, team, game ID, contact, timestamp)
- Payment proof upload reference storage (URL/hash + status: pending/approved/rejected)
- Member record with 7-day expiry computed from registration timestamp
- Admin: list all registrations, approve/reject payment proofs
- Member status check by principal or game ID
- Weekly schedule data store (admin can update schedule entries)
- YouTube stream URL store (admin can set active stream URL)
- Community/tournament info store (rules text, prize pool info)

### Frontend
- Landing/hero section with Free Fire Headshot Zone branding
- Navigation bar with links to all sections
- Tournament registration form page
- Payment proof submission page (upload proof image URL or reference)
- Member status checker (enter game ID or use Internet Identity)
- Weekly schedule section with styled table/cards
- YouTube live section with embedded player
- Community info page (rules, prizes, format)
- Admin panel (protected) to verify payments and manage entries
- Floating WhatsApp support button (linked to a WhatsApp number)
- Mobile-responsive layout throughout
- Dark esports theme with high-energy branding
