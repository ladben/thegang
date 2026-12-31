export const tutorial = {
  'en-EN': {
    handRankingStep: {
      0: [
        {
          type: 'description',
          align: 'center',
          content: ["The game is based on Texas Hold'em poker."],
        },
      ],
      1: [
        {
          type: 'description',
          content: [
            'Each player is dealt <b>2 hole cards.</b> (Visible only to them)',
          ],
        },
      ],
      2: [
        {
          type: 'description',
          content: [
            'A total of <b>5 community cards</b> are placed in the center of the table.',
          ],
        },
      ],
      3: [
        {
          type: 'description',
          content: [
            'From these <b>7 cards in total</b> (their 2 hole cards and the 5 community cards), players make their <b>best possible 5-card hand.</b> The remaining 2 cards do not count. (Hand rankings will be covered in more detail on the next page)',
          ],
        },
      ],
      4: [
        {
          type: 'description',
          content: [
            'Here are the hand rankings from <b>strongest to weakest:</b>',
          ],
        },
        {
          type: 'combination',
          content: [
            {
              number: '10',
              title: 'Royal Flush',
              text: '10, Jack, Queen, King, and Ace of the same suit.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '10', suit: 'h' },
                          { id: 't1-2', rank: 'J', suit: 'h' },
                          { id: 't1-3', rank: 'Q', suit: 'h' },
                          { id: 't1-4', rank: 'K', suit: 'h' },
                          { id: 't1-5', rank: 'A', suit: 'h' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '9',
              title: 'Straight Flush',
              text: 'Five cards in sequential order, all of the same suit.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '7', suit: 's' },
                          { id: 't1-2', rank: '8', suit: 's' },
                          { id: 't1-3', rank: '9', suit: 's' },
                          { id: 't1-4', rank: '10', suit: 's' },
                          { id: 't1-5', rank: 'J', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '8',
              title: 'Four of a Kind',
              text: 'Four cards of the same rank, plus the highest-ranked card from the remaining three.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '6', suit: 'c' },
                          { id: 't1-2', rank: '6', suit: 'd' },
                          { id: 't1-3', rank: '6', suit: 'h' },
                          { id: 't1-4', rank: '6', suit: 's' },
                          { id: 't1-5', rank: 'K', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '7',
              title: 'Full House',
              text: 'Three cards of the same rank, plus a pair.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '2', suit: 's' },
                          { id: 't1-2', rank: '2', suit: 'h' },
                          { id: 't1-3', rank: '2', suit: 'c' },
                          { id: 't1-4', rank: '10', suit: 'c' },
                          { id: 't1-5', rank: '10', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '6',
              title: 'Flush',
              text: 'Five cards of the same suit, in any rank order.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: 'A', suit: 's' },
                          { id: 't1-2', rank: 'K', suit: 's' },
                          { id: 't1-3', rank: 'J', suit: 's' },
                          { id: 't1-4', rank: '9', suit: 's' },
                          { id: 't1-5', rank: '5', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '5',
              title: 'Straight',
              text: 'Five cards in sequential order, of mixed suits. An Ace can be low (A-2-3-4-5) or high (10-J-Q-K-A), but it cannot wrap around (e.g., Q-K-A-2-3 is invalid).',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '7', suit: 's' },
                          { id: 't1-2', rank: '8', suit: 'd' },
                          { id: 't1-3', rank: '9', suit: 'c' },
                          { id: 't1-4', rank: '10', suit: 'h' },
                          { id: 't1-5', rank: 'J', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '4',
              title: 'Three of a Kind',
              text: 'Three cards of the same rank, plus the two highest-ranked cards from the remaining four.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '2', suit: 'h' },
                          { id: 't1-2', rank: '2', suit: 'c' },
                          { id: 't1-3', rank: '2', suit: 'd' },
                          { id: 't1-4', rank: 'A', suit: 'h', faded: true },
                          { id: 't1-5', rank: '6', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '3',
              title: 'Two Pair',
              text: 'Two different pairs, plus the highest-ranked card from the remaining three.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '8', suit: 'c' },
                          { id: 't1-2', rank: '8', suit: 'd' },
                          { id: 't1-3', rank: '3', suit: 'c' },
                          { id: 't1-4', rank: '3', suit: 's' },
                          { id: 't1-5', rank: 'Q', suit: 'c', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '2',
              title: 'One Pair',
              text: 'Two cards of the same rank, plus the three highest-ranked cards from the remaining five.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '5', suit: 's' },
                          { id: 't1-2', rank: '5', suit: 'd' },
                          { id: 't1-3', rank: 'J', suit: 's', faded: true },
                          { id: 't1-4', rank: '10', suit: 'h', faded: true },
                          { id: 't1-5', rank: '3', suit: 'c', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '1',
              title: 'High Card',
              text: 'If you do not have any of the hands above, your hand consists of your 5 highest-ranked cards.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '10', suit: 'h' },
                          { id: 't1-2', rank: '9', suit: 'd' },
                          { id: 't1-3', rank: '8', suit: 'c' },
                          { id: 't1-4', rank: '6', suit: 'h' },
                          { id: 't1-5', rank: '4', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
    },
    orderStep: {
      0: [
        {
          type: 'description',
          align: 'center',
          content: [
            'Since you need to make the <b>best 5-card hand</b> out of 7 cards, multiple players will often have the <b>same type of hand.</b>',
            'In that case, the following rules determine who has the stronger hand.',
          ],
        },
      ],
      1: [
        {
          type: 'description',
          content: ['<b>1)</b> The main cards of the hand decide'],
        },
        {
          type: 'combination',
          content: [
            {
              title: 'Pair, Three / Four of a Kind',
              text: 'The higher-ranked combination wins.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '2', suit: 's' },
                          { id: 't1-2', rank: '5', suit: 'd', faded: true },
                          { id: 't1-3', rank: 'J', suit: 'c', faded: true },
                          { id: 't1-4', rank: '10', suit: 'h' },
                          { id: 't1-5', rank: '8', suit: 'c', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '2', suit: 'h' },
                          { id: 'h1-2', rank: 'A', suit: 's', faded: true },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: '4', suit: 'h' },
                          { id: 'h2-2', rank: '4', suit: 'c' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: '10', suit: 'd' },
                          { id: 'h3-2', rank: 'Q', suit: 'd', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Two Pair',
              text: 'First, the higher pair is compared. If tied, the second pair decides.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: 'K', suit: 's' },
                          { id: 't1-2', rank: '8', suit: 'd' },
                          { id: 't1-3', rank: '4', suit: 'c' },
                          { id: 't1-4', rank: '2', suit: 'h', faded: true },
                          { id: 't1-5', rank: '7', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '8', suit: 'c' },
                          { id: 'h1-2', rank: '4', suit: 'h' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: 'K', suit: 'h' },
                          { id: 'h2-2', rank: '4', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: 'K', suit: 'd' },
                          { id: 'h3-2', rank: '8', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Full House',
              text: 'First, the rank of the three of a kind matters. If tied, the pair decides.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '7', suit: 's' },
                          { id: 't1-2', rank: '7', suit: 'd' },
                          { id: 't1-3', rank: 'K', suit: 'c' },
                          { id: 't1-4', rank: '9', suit: 'h' },
                          { id: 't1-5', rank: '3', suit: 's' },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '7', suit: 'h' },
                          { id: 'h1-2', rank: '3', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: '7', suit: 'c' },
                          { id: 'h2-2', rank: '9', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: 'K', suit: 'h' },
                          { id: 'h3-2', rank: 'K', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Straight / Straight Flush',
              text: 'The highest card decides.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '6', suit: 's' },
                          { id: 't1-2', rank: '7', suit: 'd' },
                          { id: 't1-3', rank: '8', suit: 'c' },
                          { id: 't1-4', rank: '2', suit: 'h', faded: true },
                          { id: 't1-5', rank: 'K', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '4', suit: 'h' },
                          { id: 'h1-2', rank: '5', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: '5', suit: 'c' },
                          { id: 'h2-2', rank: '9', suit: 's' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: '9', suit: 'h' },
                          { id: 'h3-2', rank: '10', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Flush',
              text: 'The highest card matters. If tied, the second-highest decides, and so on down to the 5th card.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: 'Q', suit: 'h' },
                          { id: 't1-2', rank: '9', suit: 'h' },
                          { id: 't1-3', rank: '5', suit: 'h' },
                          { id: 't1-4', rank: '2', suit: 'c', faded: true },
                          { id: 't1-5', rank: '7', suit: 'd', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '10', suit: 'h' },
                          { id: 'h1-2', rank: '4', suit: 'h' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: 'J', suit: 'h' },
                          { id: 'h2-2', rank: '3', suit: 'h' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: 'A', suit: 'h' },
                          { id: 'h3-2', rank: '6', suit: 'h' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
      2: [
        {
          type: 'description',
          content: ['<b>2)</b> The role of kickers'],
        },
        {
          type: 'description',
          content: [
            "If players' <b>main combinations are completely identical,</b> the kickers decide.",
            'Players compare their highest kicker. If tied, the next highest, all the way down to the last card.',
            'At the first difference, the player with the higher card wins.',
          ],
        },
      ],
      3: [
        {
          type: 'description',
          content: ['<b>3)</b> Tie'],
        },
        {
          type: 'description',
          content: [
            'If both best 5-card hands match exactly, the two hands are equal.',
            'In this case, the players share the ranking.',
          ],
        },
      ],
    },
    gameplayStep: {
      0: [
        {
          type: 'description',
          align: 'center',
          content: [
            '<b>The Gang</b> is a cooperative card game where you work together to <b>correctly rank your hands</b> without verbally revealing what you hold.',
          ],
        },
      ],
      1: [
        {
          type: 'title',
          content: 'Objective',
        },
        {
          type: 'description',
          content: [
            'Complete five successful heists before getting caught three times.',
            'GRAPHIC_ALARMS_AND_GOLDBARS',
          ],
        },
        {
          type: 'description',
          content: [
            'A heist is <b>successful</b> if, at the end, every player has the <b>numbered chip matching</b> the true strength of their hand (1 for the weakest, and the highest number for the strongest).',
          ],
        },
      ],
      2: [
        {
          type: 'title',
          content: 'Gameplay',
        },
        {
          type: 'description',
          content: [
            'Players take and swap numbered chips over <b>4 consecutive phases,</b> while community cards are gradually revealed on the table.',
          ],
        },
        {
          type: 'description',
          content: [
            '<b>Phase 1: Preflop</b><br/>Everyone receives their 2 hole cards. The white chips are in play.',
            '<b>Phase 2: Flop</b><br/>The first 3 community cards are revealed. The yellow chips are in play.',
            '<b>Phase 3: Turn</b><br/>The fourth community card is revealed. The orange chips are in play.',
            '<b>Phase 4: River</b><br/>The fifth community card is revealed. The red chips are in play.',
          ],
        },
      ],
      3: [
        {
          type: 'title',
          content: 'Moving the chips',
        },
        {
          type: 'description',
          content: [
            'In each phase, <b>only the chips of the current color can be moved,</b> and there is <b>no turn order:</b> everyone acts simultaneously in real time.',
          ],
        },
        {
          type: 'description',
          content: [
            'However, moving the chips is subject to the following rules:',
          ],
        },
        {
          type: 'description',
          content: [
            '<b>Taking only:</b> You may take a chip from the center or from in front of another player at any time. If someone takes your chip, you cannot stop them, though you can take it back at any time during the phase.',
            '<b>No passing:</b> You may return your own chip to the center, but you cannot place it in front of another player.',
            'Once everyone has a chip and no one wants to swap anymore, move on to the next phase (or to the showdown after the final phase).',
          ],
        },
      ],
      4: [
        {
          type: 'title',
          content: 'Showdown',
        },
        {
          type: 'description',
          content: [
            'At the end of Phase 4 (River), once everyone has a red chip and no one wants to take another, proceed to the showdown.',
          ],
        },
        {
          type: 'description',
          content: [
            'Reveal your cards one by one in <b>ascending order of the red chips.</b>',
            'The heist is successful if you got the ranking right; otherwise, you get caught.',
          ],
        },
        {
          type: 'description',
          content: [
            'However, <b>not every heist is equally difficult:</b> after a successful heist, a <b>challenge card</b> makes the next round harder; after getting caught, a <b>specialist card</b> helps you out.',
            'Challenge and specialist cards add <b>extra rules</b> to the game, but their effects last for <b>only one round</b> (the next card overrides the previous one).',
          ],
        },
      ],
      5: [
        {
          type: 'title',
          content: 'End of the game',
        },
        {
          type: 'description',
          content: [
            'You win the game if you manage to complete 5 heists before getting caught three times.',
            'GRAPHIC_ALARMS_AND_GOLDBARS',
          ],
        },
      ],
    },
  },
  'hu-HU': {
    handRankingStep: {
      0: [
        {
          type: 'description',
          align: 'center',
          content: ["A játék alapja a Texas Hold'em póker."],
        },
      ],
      1: [
        {
          type: 'description',
          content: [
            'Minden játékos <b>2 saját lapot</b> kap. (Ezeket csak ő látja)',
          ],
        },
      ],
      2: [
        {
          type: 'description',
          content: [
            'Az asztal közepére összesen <b>5 közös lap</b> kerül fel.',
          ],
        },
      ],
      3: [
        {
          type: 'description',
          content: [
            'A játékosok ebből az <b>összesen 7 lapból</b> (a 2 sajátból és az 5 közösből) választják ki a lehető <b>legjobb 5 lapos kombinációjukat.</b> A maradék 2 lap nem számít. (A kombinációkról bővebben a következő oldalon lesz szó)',
          ],
        },
      ],
      4: [
        {
          type: 'description',
          content: [
            'Íme a kombinációk erősségi sorrendje a <b>legerősebbtől a leggyengébbig:</b>',
          ],
        },
        {
          type: 'combination',
          content: [
            {
              number: '10',
              title: 'Royal Flöss',
              text: 'Egyszínű 10, Bubi, Dáma, Király és Ász.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '10', suit: 'h' },
                          { id: 't1-2', rank: 'J', suit: 'h' },
                          { id: 't1-3', rank: 'Q', suit: 'h' },
                          { id: 't1-4', rank: 'K', suit: 'h' },
                          { id: 't1-5', rank: 'A', suit: 'h' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '9',
              title: 'Színsor',
              text: 'Öt egymást követő értékű, egyszínű lap.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '7', suit: 's' },
                          { id: 't1-2', rank: '8', suit: 's' },
                          { id: 't1-3', rank: '9', suit: 's' },
                          { id: 't1-4', rank: '10', suit: 's' },
                          { id: 't1-5', rank: 'J', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '8',
              title: 'Póker',
              text: 'Négy ugyanolyan értékű lap + a maradék három lapból a legnagyobb értékű.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '6', suit: 'c' },
                          { id: 't1-2', rank: '6', suit: 'd' },
                          { id: 't1-3', rank: '6', suit: 'h' },
                          { id: 't1-4', rank: '6', suit: 's' },
                          { id: 't1-5', rank: 'K', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '7',
              title: 'Full',
              text: 'Három ugyanolyan értékű lap + egy pár.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '2', suit: 's' },
                          { id: 't1-2', rank: '2', suit: 'h' },
                          { id: 't1-3', rank: '2', suit: 'c' },
                          { id: 't1-4', rank: '10', suit: 'c' },
                          { id: 't1-5', rank: '10', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '6',
              title: 'Szín',
              text: 'Öt teljesen egyszínű, de tetszőleges értékű lap.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: 'A', suit: 's' },
                          { id: 't1-2', rank: 'K', suit: 's' },
                          { id: 't1-3', rank: 'J', suit: 's' },
                          { id: 't1-4', rank: '9', suit: 's' },
                          { id: 't1-5', rank: '5', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '5',
              title: 'Sor',
              text: 'Öt egymást követő értékű, de különböző színű lap. Az Ász lehet a sor alján (A-2-3-4-5) és a tetején is (10-J-Q-K-A), de nem fordulhat át (pl. Q-K-A-2-3 nem érvényes).',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '7', suit: 's' },
                          { id: 't1-2', rank: '8', suit: 'd' },
                          { id: 't1-3', rank: '9', suit: 'c' },
                          { id: 't1-4', rank: '10', suit: 'h' },
                          { id: 't1-5', rank: 'J', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '4',
              title: 'Drill',
              text: 'Három ugyanolyan értékű lap + a maradék négy lapból a két legnagyobb értékű.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '2', suit: 'h' },
                          { id: 't1-2', rank: '2', suit: 'c' },
                          { id: 't1-3', rank: '2', suit: 'd' },
                          { id: 't1-4', rank: 'A', suit: 'h', faded: true },
                          { id: 't1-5', rank: '6', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '3',
              title: 'Két pár',
              text: 'Két különböző pár + a maradék három lapból a legnagyobb értékű.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '8', suit: 'c' },
                          { id: 't1-2', rank: '8', suit: 'd' },
                          { id: 't1-3', rank: '3', suit: 'c' },
                          { id: 't1-4', rank: '3', suit: 's' },
                          { id: 't1-5', rank: 'Q', suit: 'c', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '2',
              title: 'Pár',
              text: 'Két ugyanolyan értékű lap + a maradék öt lapból a három legnagyobb értékű.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '5', suit: 's' },
                          { id: 't1-2', rank: '5', suit: 'd' },
                          { id: 't1-3', rank: 'J', suit: 's', faded: true },
                          { id: 't1-4', rank: '10', suit: 'h', faded: true },
                          { id: 't1-5', rank: '3', suit: 'c', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              number: '1',
              title: 'Magas lap',
              text: 'Ha egyik fenti kombináció sem jön össze, az 5 legmagasabb lap alkotja a kezedet.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '10', suit: 'h' },
                          { id: 't1-2', rank: '9', suit: 'd' },
                          { id: 't1-3', rank: '8', suit: 'c' },
                          { id: 't1-4', rank: '6', suit: 'h' },
                          { id: 't1-5', rank: '4', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
    },
    orderStep: {
      0: [
        {
          type: 'description',
          align: 'center',
          content: [
            'Mivel 7 lapból kell a <b>legjobb 5-öt</b> kihozni, gyakran előfordul, hogy több játékosnak is <b>ugyanaz a kombinációtípusa</b> van.',
            'Ilyenkor a következő szabályok döntik el, ki az erősebb',
          ],
        },
      ],
      1: [
        {
          type: 'description',
          content: ['<b>1)</b> A kombináció fő lapjai döntenek'],
        },
        {
          type: 'combination',
          content: [
            {
              title: 'Pár / Drill / Póker',
              text: 'A magasabb értékű kombináció nyer.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '2', suit: 's' },
                          { id: 't1-2', rank: '5', suit: 'd', faded: true },
                          { id: 't1-3', rank: 'J', suit: 'c', faded: true },
                          { id: 't1-4', rank: '10', suit: 'h' },
                          { id: 't1-5', rank: '8', suit: 'c', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '2', suit: 'h' },
                          { id: 'h1-2', rank: 'A', suit: 's', faded: true },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: '4', suit: 'h' },
                          { id: 'h2-2', rank: '4', suit: 'c' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: '10', suit: 'd' },
                          { id: 'h3-2', rank: 'Q', suit: 'd', faded: true },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Két pár',
              text: 'Először a magasabbik párt hasonlítjuk össze. Ha az egyforma, a második pár dönt.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: 'K', suit: 's' },
                          { id: 't1-2', rank: '8', suit: 'd' },
                          { id: 't1-3', rank: '4', suit: 'c' },
                          { id: 't1-4', rank: '2', suit: 'h', faded: true },
                          { id: 't1-5', rank: '7', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '8', suit: 'c' },
                          { id: 'h1-2', rank: '4', suit: 'h' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: 'K', suit: 'h' },
                          { id: 'h2-2', rank: '4', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: 'K', suit: 'd' },
                          { id: 'h3-2', rank: '8', suit: 's' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Full',
              text: 'Először a drill értéke számít. Ha az egyforma, akkor a pár dönt.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '7', suit: 's' },
                          { id: 't1-2', rank: '7', suit: 'd' },
                          { id: 't1-3', rank: 'K', suit: 'c' },
                          { id: 't1-4', rank: '9', suit: 'h' },
                          { id: 't1-5', rank: '3', suit: 's' },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '7', suit: 'h' },
                          { id: 'h1-2', rank: '3', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: '7', suit: 'c' },
                          { id: 'h2-2', rank: '9', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: 'K', suit: 'h' },
                          { id: 'h3-2', rank: 'K', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Sor / Színsor',
              text: 'A legmagasabb lap dönt.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: '6', suit: 's' },
                          { id: 't1-2', rank: '7', suit: 'd' },
                          { id: 't1-3', rank: '8', suit: 'c' },
                          { id: 't1-4', rank: '2', suit: 'h', faded: true },
                          { id: 't1-5', rank: 'K', suit: 's', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '4', suit: 'h' },
                          { id: 'h1-2', rank: '5', suit: 'd' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: '5', suit: 'c' },
                          { id: 'h2-2', rank: '9', suit: 's' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: '9', suit: 'h' },
                          { id: 'h3-2', rank: '10', suit: 'd' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
            {
              title: 'Szín',
              text: 'A legmagasabb lap számít. Ha az egyforma, a második legmagasabb, és így tovább az 5. lapig.',
              gameBoardOverride: {
                rows: [
                  {
                    id: 'table-row',
                    items: [
                      {
                        id: 'table-pile-1',
                        type: 'pile',
                        gap: 'medium',
                        cards: [
                          { id: 't1-1', rank: 'Q', suit: 'h' },
                          { id: 't1-2', rank: '9', suit: 'h' },
                          { id: 't1-3', rank: '5', suit: 'h' },
                          { id: 't1-4', rank: '2', suit: 'c', faded: true },
                          { id: 't1-5', rank: '7', suit: 'd', faded: true },
                        ],
                      },
                    ],
                  },
                  {
                    id: 'hand-row',
                    padding: '12px 0 0 0',
                    gap: 'big',
                    items: [
                      {
                        id: 'hand-pile-1',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h1-1', rank: '10', suit: 'h' },
                          { id: 'h1-2', rank: '4', suit: 'h' },
                        ],
                      },
                      {
                        id: 'separator-1',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-2',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h2-1', rank: 'J', suit: 'h' },
                          { id: 'h2-2', rank: '3', suit: 'h' },
                        ],
                      },
                      {
                        id: 'separator-2',
                        type: 'separator',
                        symbol: 'bigger',
                      },
                      {
                        id: 'hand-pile-3',
                        type: 'pile',
                        gap: 'small',
                        cards: [
                          { id: 'h3-1', rank: 'A', suit: 'h' },
                          { id: 'h3-2', rank: '6', suit: 'h' },
                        ],
                      },
                    ],
                  },
                ],
              },
            },
          ],
        },
      ],
      2: [
        {
          type: 'description',
          content: ['<b>2)</b> A kísérőlapok szerepe'],
        },
        {
          type: 'description',
          content: [
            'Ha a játékosok <b>fő kombinációja teljesen azonos,</b> akkor a kísérőlapok döntenek.',
            'A játékosok összehasonlítják a legmagasabb kísérőlapjukat. Ha az egyforma, a következőt, egészen az utolsó lapig.',
            'Ahol először eltérés van, a magasabb lap tulajdonosa nyer.',
          ],
        },
      ],
      3: [
        {
          type: 'description',
          content: ['<b>3)</b> Döntetlen'],
        },
        {
          type: 'description',
          content: [
            'Ha a legjobb 5-5 lap pontosan megegyezik, akkor a két kéz egyenrangú.',
            'Ebben az esetben a játékosok osztoznak az adott helyezésen.',
          ],
        },
      ],
    },
    gameplayStep: {
      0: [
        {
          type: 'description',
          align: 'center',
          content: [
            'A <b>The Gang</b> egy kooperatív társasjáték, ahol egymással összefogva kell <b>pontosan megtippelnetek</b> a kezeitek erősségi sorrendjét anélkül, hogy szavakkal elárulnátok, mi van a kezetekben.',
          ],
        },
      ],
      1: [
        {
          type: 'title',
          content: 'A játék célja',
        },
        {
          type: 'description',
          content: [
            'Hajtsatok végre öt sikeres rablást, mielőtt háromszor lebuknátok.',
            'GRAPHIC_ALARMS_AND_GOLDBARS',
          ],
        },
        {
          type: 'description',
          content: [
            'Egy rablás <b>akkor sikeres,</b> ha a végén minden játékosnál a keze valódi erősségének <b>megfelelő sorszámú zseton</b> van (1-es a leggyengébbnél, a legmagasabb szám pedig a legerősebbnél).',
          ],
        },
      ],
      2: [
        {
          type: 'title',
          content: 'A játék menete',
        },
        {
          type: 'description',
          content: [
            'A játékosok számozott zsetonokat húznak és cserélgetnek <b>4 egymást követő fázisban,</b> miközben az asztalra fokozatosan kerülnek fel a közös lapok',
          ],
        },
        {
          type: 'description',
          content: [
            '<b>1. fázis: Preflop</b><br/>Mindenki megkapja a 2 saját lapját. A fehér zsetonok mozognak.',
            '<b>2. fázis: Flop</b><br/>Felkerül a 3 közös lap. A sárga zsetonok mozognak.',
            '<b>3. fázis: Turn</b><br/>Felkerül a negyedik közös lap. A narancssárga zsetonok mozognak.',
            '<b>4. fázis: River</b><br/>Felkerül az ötödik közös lap. A piros zsetonok mozognak.',
          ],
        },
      ],
      3: [
        {
          type: 'title',
          content: 'A zsetonok mozgatása',
        },
        {
          type: 'description',
          content: [
            'Minden fázisban <b>csak az aktuális színű zsetonok mozognak,</b> és <b>nincs körsorrend</b>: minden játékos egyszerre, valós időben cselekszik.',
          ],
        },
        {
          type: 'description',
          content: [
            'A zsetonok mozgatása azonban az alábbi szabályokhoz van kötve:',
          ],
        },
        {
          type: 'description',
          content: [
            '<b>Csak elvenni szabad:</b> Középről vagy más elől bármikor elvehetsz zsetont. Ha tőled vesznek el egyet, nem akadályozhatod meg, de a fázison belül bármikor visszaveheted.',
            '<b>Átadni tilos:</b> A saját zsetonodat visszateheted középre, de más játékos elé nem rakhatod.',
            'Ha mindenkinél van zseton, és már senki nem akar tovább cserélni, jöhet a következő fázis (vagy az utolsó fázis után a kiértékelés).',
          ],
        },
      ],
      4: [
        {
          type: 'title',
          content: 'Kiértékelés',
        },
        {
          type: 'description',
          content: [
            'Amikor a 4. fázis (River) végén mindenkinél van egy piros zseton, és már senki nem akar újat elvenni, akkor jöhet a kiértékelés.',
          ],
        },
        {
          type: 'description',
          content: [
            'A <b>piros zsetonok növekvő sorrendjében</b> egyesével fedjétek fel a lapjaitokat.',
            'A rablás sikeres, ha helyesen állítottátok fel a sorrendet, ellenkező esetben lebuktok.',
          ],
        },
        {
          type: 'description',
          content: [
            'Azonban <b>nem minden rablás ugyanolyan nehéz:</b> sikeres rablás után egy <b>kihívás kártya</b> nehezíti, lebukás után pedig egy <b>specialista kártya</b> segíti a következő kört.',
            'A kihívás és specialista kártyák <b>extra szabályokat hoznak</b> a játékba, ám hatásuk <b>csak egy körig</b> érvényes (A következő kártya felülírja az előzőt).',
          ],
        },
      ],
      5: [
        {
          type: 'title',
          content: 'A játék vége',
        },
        {
          type: 'description',
          content: [
            'A játékot megnyeritek, ha sikerül 5 rablást teljesíteni, mielőtt háromszor lebuknátok.',
            'GRAPHIC_ALARMS_AND_GOLDBARS',
          ],
        },
      ],
    },
  },
};
