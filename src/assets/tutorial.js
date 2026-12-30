export const tutorial = {
  'en-EN': {
    handRankingStep: {
      0: [
        {
          type: 'description',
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
  },
  'hu-HU': {
    handRankingStep: {
      0: [
        {
          type: 'description',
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
  },
};
