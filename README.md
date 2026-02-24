A small interactive desktop experience built with HTML, CSS, and JavaScript.

Most visual elements were illustrated by me, featuring original assets and personal interpretations of existing characters.

Created to surprise someone I love.  
Yes, this is technically a love letter disguised as code.

## About

This project simulates a 2D interactive room environment featuring mini-games, hidden collectibles, secrets, and a simple achievement system.

It was designed as a deeply personal and emotional experience, while still aiming for clean structure and modular interaction logic.

---

##  Platform

**Optimized for Desktop**

Base resolution:  
1440x750

The layout uses fixed pixel positioning and is proportionally scaled across different desktop sizes using:

- `transform: scale()`  
- `@media` breakpoints  
- A centralized scaling wrapper  

All elements preserve their relative positioning during scaling.

Mobile support?  
Not today. Maybe in another emotional season.

---

##  Features

###  Hidden Star Collection

- Multiple stars distributed across the scene  
- Dynamic HUD counter  
- Achievement unlocked after collecting all of them  

Collect them all. They’re basically asking to be found.

---

###  Cat Timing Mini-Game

- Triggered by hovering over the desk cat  
- The player must remove the cursor within a highlighted timing zone  
- Consecutive perfect interactions unlock small achievements  
- Hard Mode unlocks after consistent performance  

Yes, you can technically fail at petting a virtual cat.  
His name is Apolo.

---

###  Turntable Music Quiz

- Activated via double-click or keyboard shortcut (`Q`)  
- Plays a randomized short audio snippet  
- The player must select the correct album  
- 5 rounds, 1 mistake allowed  

Achievements include:

- Perfect run  
- Fast completion  
- Mild ego boost  

---

###  Achievement System (Simple but Functional)

A lightweight client-side achievement system featuring:

- Unlock conditions tied to interactions  
- Toast-style notifications  
- Basic progress tracking  
- A final “platinum” unlock upon full completion  
- Manual reset option inside the modal  

It’s not massive.  
It’s not overengineered.  
But it works.

---

##  Technologies Used

- **HTML** – semantic structure  
- **CSS**
  - Absolute positioning  
  - Transform scaling  
  - Media queries  
  - Overlay-based modal system  
- **JavaScript**
  - Event listeners  
  - DOM manipulation  
  - Timers & animation loops  
  - Basic state management  
  - MutationObserver hooks  

No frameworks.  
No build tools.  
No external dependencies.  
Just vibes, love, and a few hours of hyperfocus.

---

##  Project Structure

/img       → scene assets  
/audio     → music quiz files  
index.html → structure  
style.css  → layout, scaling, visuals  
script.js  → interactions, mini-games, achievements  
README.md  → this file  

---

##  Why This Exists

This project was created to surprise someone I deeply care about.

part game, part interactive memory, part engineering of the creativity that happens when we’re in love.

If you’re reading this and thinking it’s cute,  
my girlfriend thought so too.

---

## Usage

This project is intentionally personal.

It was created for someone specific, and shared as part of that story...
while also being part of my coding portfolio.

---

## Final Note

Sometimes the best way to say “I love you”
is to build a tiny world,
and invite someone to explore it.