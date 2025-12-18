# 🎮 Emoji Arcade: A Memory Matching Game

![Game Screenshot](./Assets/game-screenshot.png)

This softly retro-styled memory matching game inspired by Pair-a-Gone, a mini-game in Super Mario 64 DS. Match emoji pairs in this web game, choose between different difficulties and random themes. Should be accessible and now featuring keyboard-navigations.

## Features

- **Retro Arcade Aesthetic**: Authentic vibrant color palette and pixelated styling
- **Multiple Difficulty Levels**: Easy (6 pairs), Medium (8 pairs), Hard (10 pairs)
- **Random Emoji Themes**: 8 different themes that changes with each game
- **Full Keyboard Support**: Play entirely with keyboard navigation
- **Scoring System**: Points based on speed, moves, and difficulty
- **Responsive Design**: Play on desktop, tablet, and mobile devices

## 🕹️ Game Controls

### Mouse/Touch Controls

- **Click/Tap Cards**: Flip the cards to reveal emojis

### Keyboard Controls

#### Navigation:

- **Arrow Keys** (↑ ↓ ← →): Navigate between cards
- **Tab/Shift+Tab**: Navigate through all interactive elements
- **Home**: Jump to first card
- **End**: Jump to last card
- **Enter/Space**: Flip the currently focused card

#### Game Actions (Doesn't work if a card is focused.):

- **H**: Show hint (flips all cards briefly)
- **P**: Pause/Resume game timer
- **T**: Start new game with random theme
- **Escape**: Start new game (when not in modal)

## 📊 The Scoring System

Your final score is calculated using this formula:

Score = (Time Bonus + Moves Bonus) × The Difficulty Level

### Breakdown:

- **Time Bonus**: `300 - (your time in seconds)`  
  (Maximum 5 minutes)
- **Moves Bonus**: `100 - (your total moves)`
- **The Difficulty Level**:
  - Easy: Multiplies the score with 1
  - Medium: Multiplies the score with 1.5
  - Hard: Multiplies the score with 2.0

## 🎨 Emoji Themes

Each game features one of 8 randomly selected themes:

1. **Animals** 🐱 - Dogs, cats, bears, and more
2. **Fruits** 🍌 - Colorful fruits and berries
3. **Faces** 🥸 - Expressive emoji faces
4. **Objects** 📏 - Office items and tools
5. **Nature** 🌿 - Plants, flowers, and mooshrooms
6. **Food** 🍕 - Delicious meals and snacks
7. **Travel** ✈️ - Different means of transportation
8. **Sports** ⚽ - Athletic equipment

## 📱 Browser Support

| Browser | Version | Status             |
| ------- | ------- | ------------------ |
| Chrome  | 90+     | ✅ Fully supported |
| Firefox | 88+     | ✅ Fully supported |
| Safari  | 14+     | ✅ Fully supported |
| Edge    | 90+     | ✅ Fully supported |

## 🔧 Key Design Decisions:

1. **Retro Color Palette**: Authentic retro colors for that nostalgia feel
2. **Pixel Font**: "Press Start 2P" for retro gaming look \*Used a modified version made by Cody "CodeMan38" Boisclair (cody@zone38.net).
3. **Emoji-based**: No external image dependencies
4. **Progressive Enhancement**: Core functionality should works without JavaScript

## 📄 License

### Copyright & Usage

© 2025 Emoji Arcade: A Memory Matching Game

This project was made for my own educational growth and is only provided for educational and demonstration purposes.

**Emoji Usage:**

- All emojis are native Unicode characters
- There are no copyright claims on emoji designs
- Emojis are used in accordance with Unicode Consortium guidelines

## 👥 Credits & Attribution

### Developed By:

- **Frontend Developer**: [Brage1025]
- **Design Inspiration**: Pair-a-Gone and other pixelated arcade games)
- **Font**: Press Start 2P by Cody "CodeMan38" Boisclair (cody@zone38.net)
- **Color Palette**: Arcade Green with blue and purple contrasts.

### Special Thanks:

- To Camilla Vikne for all the support and being an amazing person through and through
- Unicode Consortium for emoji standards

## 🐛 Known Issues & Potential Future Additions

### Current Limitations:

- No persistent high score tracking
- No High-Score
- Only 8 predefined themes
- No sound effects
- Some Keyboard functions dosn't work when a card is focused.

### Potentially planned Features:

- [ ] Local storage for local high scores
- [ ] Custom emoji set creation
- [ ] Minor sound effects toggle
- [ ] Potential additional difficulty levels
- [ ] Online High-Scores

## 🤝 How to contribute:

While this project is primarily the result of an assingment, suggestions and help are still welcome:

1. Fork the repository
2. Create a feature branch
3. Make your improvements
4. Submit a pull request

Please ensure your contributions maintain:

- High Accessibility standards
- A responsive design
- The retro aesthetic consistency

## 📞 Support & Contact

For issues, questions, or suggestions:

- **GitHub Issues**: [https://github.com/Brage1025/Emoji-Arcade---A-Memory-Matching-Game/issues]
- **Email**: [meb102025@gmail.com]
- **Documentation**: This README file

---

<div align="center">

Created by Brage1025

**🃏 Happy matching! 🃏**

</div>
