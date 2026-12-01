import Game from '../models/Game.js';

export const initialGamesCatalog = [
  {
    gameName: 'Chaturanga',
    gameSlug: 'chaturanga',
    gameType: 'Strategy & War',
    description: 'The ancient Indian game that inspired modern chess. Command Raja, Mantri, War Elephants and Chariotry across the Ashtapada.',
    image: '/assets/game-chaturanga.jpg',
    iconName: 'Crown',
    order: 1,
    isActive: true,
    history: {
      origin: 'India (Gupta Empire)',
      period: '6th Century CE',
      type: 'Strategy & War',
      fullHistory:
        'Chaturanga is an ancient Indian strategy board game that developed during the Gupta Empire around the 6th century CE. The name "Chaturanga" derives from Sanskrit, meaning "having four limbs" or "quadripartite", symbolizing the four divisions of the ancient Indian military: Infantry (Padati), Cavalry (Ashva), War Elephants (Gaja), and Chariotry (Ratha), commanded by the King (Raja) and his Counselor/Minister (Mantri). It is widely regarded by historians and ludologists as the common ancestor of modern Chess, Xiangqi (Chinese Chess), Shogi (Japanese Chess), and Makruk (Thai Chess). In the 7th century, the game spread to Sassanid Persia where it became known as Shatranj, and later arrived in Europe via Moorish Spain and the Byzantine Empire.',
      culturalSignificance:
        'Chaturanga was deeply intertwined with ancient Indian treatises on statecraft, including Kautilya\'s Arthashastra. It was used as a pedagogical tool for princes and generals to study battlefield formations (Vyuha), logistical flanking, and risk containment. Unlike pure chance games of the era, Chaturanga elevated strategic intellect and contemplative foresight.',
      piecesDescription: [
        {
          name: 'Raja',
          sanskritName: 'राजा (King)',
          role: 'Supreme Sovereign',
          chessEquivalent: 'King',
          movementDescription: 'Moves 1 step in any direction (orthogonal or diagonal). Must be protected at all costs.',
          icon: 'Crown',
        },
        {
          name: 'Mantri',
          sanskritName: 'मन्त्री (Counselor/Minister)',
          role: 'Chief Advisor / Senapati',
          chessEquivalent: 'Queen (ancestor)',
          movementDescription: 'Moves exactly 1 square diagonally. In ancient times, the Counselor was a defensive tactical advisor before evolving into the modern Queen.',
          icon: 'Shield',
        },
        {
          name: 'Ratha',
          sanskritName: 'रथ (War Chariot)',
          role: 'Heavy Shock Cavalry',
          chessEquivalent: 'Rook',
          movementDescription: 'Moves any distance in straight orthogonal horizontal and vertical lines.',
          icon: 'Castle',
        },
        {
          name: 'Gaja',
          sanskritName: 'गज (Armored Elephant)',
          role: 'Battlefield Breaker',
          chessEquivalent: 'Bishop (ancestor)',
          movementDescription: 'Jumps exactly 2 squares diagonally, leaping over any intervening piece.',
          icon: 'Landmark',
        },
        {
          name: 'Ashva',
          sanskritName: 'अश्व / तुरङ्ग (Warhorse)',
          role: 'Agile Mounted Cavalry',
          chessEquivalent: 'Knight',
          movementDescription: 'Moves in an L-shape: 2 squares in one orthogonal direction and 1 perpendicular. Leaps over pieces.',
          icon: 'Sparkles',
        },
        {
          name: 'Padati',
          sanskritName: 'पदाति (Foot Soldier)',
          role: 'Vanguard Infantry',
          chessEquivalent: 'Pawn',
          movementDescription: 'Marches 1 square straight forward and captures 1 square diagonally forward. Upon reaching the 8th rank, promotes to Mantri.',
          icon: 'Swords',
        },
      ],
    },
    rules: [
      'The board is an 8x8 grid (Ashtapada) with 64 uncheckered squares.',
      'White army occupies rows 7 and 8; Black army occupies rows 0 and 1.',
      'Raja (King) moves 1 square in any direction. There is no castling in historical Chaturanga.',
      'Mantri (Counselor) moves 1 square diagonally in any direction.',
      'Ratha (Chariot) moves any distance along orthogonal open lines.',
      'Gaja (Elephant) jumps exactly 2 squares diagonally, leaping over any intervening piece.',
      'Ashva (Horse) moves in an L-shape (2 squares in one direction, 1 perpendicular), leaping over pieces.',
      'Padati (Foot Soldier) moves 1 square straight forward without capturing, and captures 1 square diagonally forward.',
      'There is no 2-square initial double-step and no en-passant for Padati.',
      'When a Padati reaches the opponent back rank, it is promoted to a Mantri.',
      'Victory is achieved by capturing the opponent\'s Raja, checkmating the Raja, or baring the enemy King (Kakakashtha).',
    ],
    tutorialSteps: [
      {
        stepNumber: 1,
        title: 'The Ashtapada Battlefield',
        content:
          'Chaturanga is played on an uncheckered 8×8 grid known as the Ashtapada. Both monarchs arrange their forces across the back ranks: Chariots on the flanks, Horses and Elephants in support, and the Sovereign Raja accompanied by his loyal Mantri in the center.',
        pieceFocus: 'Board',
        tip: 'Controlling the four central squares gives your cavalry and ministers maximum tactical mobility.',
      },
      {
        stepNumber: 2,
        title: 'The Vanguard: Padati (Foot Soldiers)',
        content:
          'Your eight infantrymen form a defensive shield. Each Padati marches forward one step at a time and strikes diagonally. If a humble Padati reaches the enemy’s back rank, it promotes into an influential Mantri!',
        pieceFocus: 'Padati',
        tip: 'Keep your infantry connected in diagonal pawn chains to protect each other.',
      },
      {
        stepNumber: 3,
        title: 'War Elephants & Steeds: Gaja & Ashva',
        content:
          'Ancient Indian armies relied on armored elephants (Gaja) to shatter enemy ranks. In traditional Chaturanga, the Gaja leaps exactly two squares diagonally! The Ashva (Warhorse) bounds in an agile L-shape leap.',
        pieceFocus: 'Gaja & Ashva',
        tip: 'Because the Gaja jumps two squares, it can never change the color parity of its diagonal grid.',
      },
      {
        stepNumber: 4,
        title: 'The Sovereign & Minister: Raja & Mantri',
        content:
          'The Mantri acts as your frontline lieutenant, stepping one square diagonally. The Raja commands all eight directions. Coordinate your forces to trap and capture the enemy Raja while keeping yours secure!',
        pieceFocus: 'Raja & Mantri',
        tip: 'Never leave your Raja undefended when enemy Chariots control an open file.',
      },
    ],
  },
  {
    gameName: 'Pachisi',
    gameSlug: 'pachisi',
    gameType: 'Race & Tactics',
    description: 'A classic Indian board game of strategy and chance. Cast cowrie shells, navigate the cross-shaped board, and guide your pawns home.',
    image: '/assets/game-pachisi.jpg',
    iconName: 'Dices',
    order: 2,
    isActive: true,
    history: {
      origin: 'India',
      period: 'Ancient Antiquity (Popularized during Medieval Era)',
      type: 'Race Game',
      fullHistory:
        'Pachisi is often celebrated as the national board game of India. Played on a distinctive cloth board in the shape of a symmetric cross, it dates back millennia with depictions found in the 6th-century paintings of the Ajanta Caves and mentions in the ancient epics. During the Mughal Empire, Emperor Akbar was famously documented playing live Pachisi on a giant red-and-white marble courtyard at Fatehpur Sikri, using sixteen young court maidens as living pawns. In the late 19th century, adapted variants of Pachisi spread across the globe as Ludo and Parcheesi.',
      culturalSignificance:
        'Pachisi represents life’s journey: passing through uncertain paths, taking calculated risks, utilizing safe havens (castle squares), and striving to guide all your wanderers home to the central Charkoni.',
      piecesDescription: [
        {
          name: 'Char Koni (Center)',
          sanskritName: 'चार कोणी (Home)',
          role: 'Sanctuary Destination',
          chessEquivalent: 'Goal',
          movementDescription: 'The central square from which tokens begin and to which they must return after circling the board.',
          icon: 'Home',
        },
        {
          name: 'Goti (Pawns)',
          sanskritName: 'गोटी (Tokens)',
          role: 'Wanderers',
          chessEquivalent: 'Pawns',
          movementDescription: 'Four tokens per player that travel around the outer track of the cruciform arms.',
          icon: 'Coins',
        },
      ],
    },
    rules: [
      'Each player starts with four pawns inside the central Char Koni base.',
      'Players take turns rolling cowrie shells (or dice 1 to 6).',
      'A grace roll of 6 or 1 allows a pawn to exit the center base and enter the starting square of its arm.',
      'Pawns navigate counterclockwise around the 68 squares of the outer cruciform track.',
      'Squares marked with an "X" are safe castle squares where pawns cannot be captured.',
      'Landing on an opponent\'s pawn on a non-safe square captures it, banishing it back to base.',
      'After completing a full circuit of the perimeter, pawns enter their designated colored home path.',
      'The first player to bring all four pawns home to the central Charkoni wins!',
    ],
    tutorialSteps: [
      {
        stepNumber: 1,
        title: 'The Cruciform Board',
        content:
          'Pachisi is played on a cross-shaped board with four arms of 8×3 squares. Your four tokens start at the central Char Koni and aim to journey around the entire perimeter before returning home.',
        pieceFocus: 'Board',
        tip: 'Observe the castle squares (marked with an X); these are safe havens against captures.',
      },
      {
        stepNumber: 2,
        title: 'Cowrie Rolling & Grace Entry',
        content:
          'Roll the cowrie shells on your turn. A roll of 1 or 6 gives you a "grace roll", allowing you to deploy a fresh token from your base onto the starting track.',
        pieceFocus: 'Cowrie Shells',
        tip: 'Deploying multiple tokens early gives you tactical options on which piece to move.',
      },
      {
        stepNumber: 3,
        title: 'Captures & Strategic Flanking',
        content:
          'When your token lands on an enemy token on an unsafe square, the enemy token is captured and sent back to base! This sets back the opponent and grants you an extra tactical advantage.',
        pieceFocus: 'Capturing',
        tip: 'Seek refuge on castle squares whenever an opponent token is within 1 to 6 squares behind you.',
      },
      {
        stepNumber: 4,
        title: 'The Home Column Victory',
        content:
          'After traversing all four arms, your token enters its colored middle column leading straight into the center Char Koni. Safely escort all four tokens home to achieve victory!',
        pieceFocus: 'Home Path',
        tip: 'Time your final moves so your tokens enter the home column without lingering on the outer track.',
      },
    ],
  },
  {
    gameName: 'Moksha Patam',
    gameSlug: 'moksha-patam',
    gameType: 'Philosophical Race',
    description: 'The authentic Vedic predecessor to Snakes and Ladders. Climb virtues (Bhakti, Vidya, Dana) and avoid vices (Moha, Krodha, Maya) to attain Moksha.',
    image: '/assets/game-traditional-games.jpg',
    iconName: 'Sparkles',
    order: 3,
    isActive: true,
    history: {
      origin: 'Ancient India (Attributed to Saint Dnyaneshwar)',
      period: '13th Century CE (With Vedic Antiquity Roots)',
      type: 'Philosophical Moral Journey',
      fullHistory:
        'Moksha Patam (also known as Gyan Chauper or "The Game of Wisdom") is the authentic Indian board game that was appropriated during British colonial rule into "Snakes and Ladders". Originally designed as a moral pedagogical tool, it maps the soul’s journey through Samsara. The 100 squares correspond to planes of consciousness. Ladders represent Daivi Sampat (divine virtues such as Devotion, Charity, Compassion, and Austerity) that uplift the human spirit, while Snakes represent Asuri Sampat (vices such as Anger, Lust, Greed, and Attachment) that cast the seeker back into worldly bondage. The 100th square represents Moksha—spiritual liberation from the cycle of rebirth.',
      culturalSignificance:
        'Moksha Patam embodied the Hindu, Jain, and Sufi concepts of Karma and reincarnation. It taught that good deeds inevitably hasten spiritual ascent while unethical actions incur karmic retribution, turning gameplay into contemplative moral reflection.',
      piecesDescription: [
        {
          name: 'Ladders of Virtue (Punya)',
          sanskritName: 'पुण्य सोपान (Virtues)',
          role: 'Spiritual Ascents',
          movementDescription: 'Landing on squares with Bhakti (12), Vidya (28), Dana (36), Daya (51), Tapas (71), or Moksha (80) elevates the player instantly.',
          icon: 'Sparkles',
        },
        {
          name: 'Snakes of Vice (Papa)',
          sanskritName: 'पाप सर्प (Vices)',
          role: 'Karmic Retribution',
          movementDescription: 'Landing on the head of Moha (47), Lobha (56), Mada (62), Krodha (87), Ahankara (95), or Maya (98) drops the player down.',
          icon: 'AlertTriangle',
        },
      ],
    },
    rules: [
      'The board is a 10x10 grid with 100 numbered squares progressing in boustrophedon zigzag order.',
      'Both players begin at position 0 outside the first square.',
      'Players take turns rolling a six-sided die to advance their seeker.',
      'Landing on the bottom of a Ladder (Virtue) immediately advances you upward to its summit.',
      'Landing on the head of a Snake (Vice) swallows your seeker and drops you down to its tail.',
      'If a roll overshoots square 100, the piece bounces back by the surplus steps.',
      'The first seeker to land exactly on square 100 attains Moksha and wins the game!',
    ],
    tutorialSteps: [
      {
        stepNumber: 1,
        title: 'The Journey of Karma',
        content: 'Moksha Patam represents human destiny. You progress across 100 planes of existence from basic instincts at the bottom to supreme liberation at square 100.',
        pieceFocus: 'Board',
        tip: 'Each roll is a manifestation of karma—adapt your mindset to both ascents and descents.',
      },
      {
        stepNumber: 2,
        title: 'Virtue Ladders (Daivi Sampat)',
        content: 'Ladders are stationed on divine qualities: square 12 (Bhakti / Devotion -> 31), 28 (Vidya / Wisdom -> 84), and 80 (Moksha Ascent -> 100).',
        pieceFocus: 'Ladders',
        tip: 'Square 28 (Vidya) is one of the most powerful virtues, skipping over half the board!',
      },
      {
        stepNumber: 3,
        title: 'Vice Snakes (Asuri Sampat)',
        content: 'Beware the deadly snakes near the summit: Ahankara (Ego at 95) drops to 75, and Maya (Illusion at 98) drops to 78.',
        pieceFocus: 'Snakes',
        tip: 'Near square 100, stay humble—ego and illusion lurk right before liberation.',
      },
      {
        stepNumber: 4,
        title: 'Attaining Moksha',
        content: 'Land on square 100 to escape the cycle of rebirth and achieve victory.',
        pieceFocus: 'Square 100',
        tip: 'If your roll exceeds 100, you will bounce backwards until you land precisely on Moksha.',
      },
    ],
  },
  {
    gameName: 'Chaupar',
    gameSlug: 'chaupar',
    gameType: 'Royal Cross Game',
    description: 'The ancient royal board game played in the Mahabharata using three long dice and paired pieces.',
    image: '/assets/game-traditional-games.jpg',
    iconName: 'Gamepad2',
    order: 4,
    isActive: false, // Coming Soon
    history: {
      origin: 'Ancient India (Vedic Period)',
      period: 'Mentioned in Rigveda and Mahabharata (c. 1000 BCE)',
      type: 'Royal Cross Race',
      fullHistory:
        'Chaupar is the historic noble variant of the cross-and-circle game, revered across ancient and medieval Indian royalty. Most famously, a pivotal game of Chaupar depicted in the epic Mahabharata led to the exile of the Pandavas. Unlike Pachisi which is traditionally played with six cowrie shells, Chaupar is played with three four-sided long wooden dice (pasas) marked with 1, 2, 5, and 6. In Chaupar, players can unite two or three pawns into a single formidable "super-pawn" that cannot be captured except by an opposing piece of equal or greater strength.',
      culturalSignificance:
        'Chaupar symbolized royal prestige, strategic negotiation, and the capricious turns of fate in ancient Indian court life.',
      piecesDescription: [],
    },
    rules: [
      'Coming soon in BharatVerse Version 2.0 (Active archaeological curation in progress).',
      'Uses three 4-sided long pasas and allows forming pawn pairs.',
    ],
    tutorialSteps: [],
  },
  {
    gameName: 'Alquerque',
    gameSlug: 'alquerque',
    gameType: 'Ancient Strategy',
    description: 'The historical strategy board game from 1400 BCE that laid the tactical foundations for Checkers and Draughts.',
    image: '/assets/game-traditional-games.jpg',
    iconName: 'Crown',
    order: 5,
    isActive: false, // Coming Soon
    history: {
      origin: 'Ancient Near East & India',
      period: 'c. 1400 BCE (Carved into the roof slabs of Kurna temple)',
      type: 'Pure Strategy & Jumping Captures',
      fullHistory:
        'Alquerque (from the Arabic "al-qirq") is one of the oldest pure strategy board games known to archaeology, with game boards carved into the roof slabs of the temple at Kurna, Egypt dating to 1400 BCE, and widespread across ancient Indian, Persian, and Mediterranean trade routes. Played on a 5×5 grid with diagonal intersections and 12 pieces per player, it is the direct tactical ancestor of modern Draughts/Checkers. The 13th-century Spanish treatise Libro de los juegos documented its deep strategic value.',
      culturalSignificance:
        'Alquerque demonstrated how simple geometric grids and jumping mechanics can generate vast combinatorial complexity without dice or chance.',
      piecesDescription: [],
    },
    rules: [
      'Coming soon in BharatVerse Version 2.0 (Active archaeological curation in progress).',
      'Features a 5x5 grid with jumping captures in all directions.',
    ],
    tutorialSteps: [],
  },
  {
    gameName: 'Pallanguzhi',
    gameSlug: 'pallanguzhi',
    gameType: 'Traditional Mancala',
    description: 'The celebrated South Indian 14-pit mancala game played with tamarind seeds and cowries to enhance mental arithmetic.',
    image: '/assets/game-traditional-games.jpg',
    iconName: 'Coins',
    order: 6,
    isActive: false, // Coming Soon
    history: {
      origin: 'Tamil Nadu & Kerala (South India)',
      period: 'Sangam Period (c. 3rd Century BCE – 3rd Century CE)',
      type: 'Sowing & Mancala Arithmetic',
      fullHistory:
        'Pallanguzhi (or Pallankuzhi, meaning "fourteen pits") is a traditional mancala game popular in Tamil Nadu, Kerala, Karnataka (as Aliguli Mane), and Andhra Pradesh (as Vamana Guntalu). Played on a wooden board with two rows of seven hemispherical pits using tamarind seeds or cowrie shells, it was traditionally played by women and children to develop lightning-fast mental arithmetic, hand-eye coordination, and resource distribution foresight.',
      culturalSignificance:
        'Pallanguzhi represents rural agrarian economy—sowing seeds across fertile pits, reaping yields, and storing harvests in personal granaries (kasu).',
      piecesDescription: [],
    },
    rules: [
      'Coming soon in BharatVerse Version 2.0 (Active archaeological curation in progress).',
      'Features counter-clockwise sowing, pasu (cow) pits, and four-seed captures.',
    ],
    tutorialSteps: [],
  },
];

export const seedGamesMasterData = async () => {
  try {
    for (const gameData of initialGamesCatalog) {
      await Game.findOneAndUpdate(
        { gameSlug: gameData.gameSlug },
        { $set: gameData },
        { upsert: true, new: true }
      );
    }
    console.log('[Games Seed] Master catalog for traditional games verified successfully.');
  } catch (error) {
    console.warn('[Games Seed Warning]:', error.message);
  }
};
