const config_1 = {
  rows: [
    {
      id: 'opponent-row',
      hidden: true,
      rowLayout: 'justify',
      padding: '0 12px 12px',
      items: [
        {
          id: 'opponent-pile-1',
          type: 'pile',
          rotation: -15,
          gap: 'small',
          cards: [
            { id: 'o1-1', faceDown: true },
            { id: 'o1-2', faceDown: true },
          ],
        },
        {
          id: 'opponent-pile-2',
          type: 'pile',
          rotation: 15,
          gap: 'small',
          cards: [
            { id: 'o2-1', faceDown: true },
            { id: 'o2-2', faceDown: true },
          ],
        },
      ],
    },
    {
      id: 'table-row',
      hidden: true,
      items: [
        {
          id: 'table-pile-1',
          type: 'pile',
          gap: 'medium',
          cards: [
            { id: 't1-1', rank: '2', suit: 's' },
            { id: 't1-2', rank: '5', suit: 'd' },
            { id: 't1-3', rank: 'J', suit: 'c' },
            { id: 't1-4', rank: '10', suit: 'h' },
            { id: 't1-5', rank: '3', suit: 'c' },
          ],
        },
      ],
    },
    {
      id: 'hand-row',
      hidden: true,
      padding: '12px 0 0 0',
      items: [
        {
          id: 'hand-pile-1',
          type: 'pile',
          gap: 'small',
          cards: [
            { id: 'h1-1', rank: '5', suit: 's' },
            { id: 'h1-2', rank: 'K', suit: 'h' },
          ],
        },
      ],
    },
  ],
};

const config_2 = {
  rows: [
    {
      id: 'opponent-row',
      rowLayout: 'justify',
      padding: '0 12px 12px',
      items: [
        {
          id: 'opponent-pile-1',
          type: 'pile',
          rotation: -15,
          gap: 'small',
          cards: [
            { id: 'o1-1', faceDown: true },
            { id: 'o1-2', faceDown: true },
          ],
        },
        {
          id: 'opponent-pile-2',
          type: 'pile',
          rotation: 15,
          gap: 'small',
          cards: [
            { id: 'o2-1', faceDown: true },
            { id: 'o2-2', faceDown: true },
          ],
        },
      ],
    },
    {
      id: 'table-row',
      hidden: true,
      items: [
        {
          id: 'table-pile-1',
          type: 'pile',
          gap: 'medium',
          cards: [
            { id: 't1-1', rank: '2', suit: 's' },
            { id: 't1-2', rank: '5', suit: 'd' },
            { id: 't1-3', rank: 'J', suit: 'c' },
            { id: 't1-4', rank: '10', suit: 'h' },
            { id: 't1-5', rank: '3', suit: 'c' },
          ],
        },
      ],
    },
    {
      id: 'hand-row',
      padding: '12px 0 0 0',
      items: [
        {
          id: 'hand-pile-1',
          type: 'pile',
          gap: 'small',
          highlighted: true,
          cards: [
            { id: 'h1-1', rank: '5', suit: 's' },
            { id: 'h1-2', rank: 'K', suit: 'h' },
          ],
        },
      ],
    },
  ],
};

const config_3 = {
  rows: [
    {
      id: 'opponent-row',
      rowLayout: 'justify',
      padding: '0 12px 12px',
      items: [
        {
          id: 'opponent-pile-1',
          type: 'pile',
          rotation: -15,
          gap: 'small',
          cards: [
            { id: 'o1-1', faceDown: true },
            { id: 'o1-2', faceDown: true },
          ],
        },
        {
          id: 'opponent-pile-2',
          type: 'pile',
          rotation: 15,
          gap: 'small',
          cards: [
            { id: 'o2-1', faceDown: true },
            { id: 'o2-2', faceDown: true },
          ],
        },
      ],
    },
    {
      id: 'table-row',
      items: [
        {
          id: 'table-pile-1',
          type: 'pile',
          gap: 'medium',
          highlighted: true,
          cards: [
            { id: 't1-1', rank: '2', suit: 's' },
            { id: 't1-2', rank: '5', suit: 'd' },
            { id: 't1-3', rank: 'J', suit: 'c' },
            { id: 't1-4', rank: '10', suit: 'h' },
            { id: 't1-5', rank: '3', suit: 'c' },
          ],
        },
      ],
    },
    {
      id: 'hand-row',
      padding: '12px 0 0 0',
      items: [
        {
          id: 'hand-pile-1',
          type: 'pile',
          gap: 'small',
          cards: [
            { id: 'h1-1', rank: '5', suit: 's' },
            { id: 'h1-2', rank: 'K', suit: 'h' },
          ],
        },
      ],
    },
  ],
};

const config_4 = {
  rows: [
    {
      id: 'opponent-row',
      rowLayout: 'justify',
      padding: '0 12px 12px',
      items: [
        {
          id: 'opponent-pile-1',
          type: 'pile',
          rotation: -15,
          gap: 'small',
          cards: [
            { id: 'o1-1', faceDown: true, faded: true },
            { id: 'o1-2', faceDown: true, faded: true },
          ],
        },
        {
          id: 'opponent-pile-2',
          type: 'pile',
          rotation: 15,
          gap: 'small',
          cards: [
            { id: 'o2-1', faceDown: true, faded: true },
            { id: 'o2-2', faceDown: true, faded: true },
          ],
        },
      ],
    },
    {
      id: 'table-row',
      items: [
        {
          id: 'table-pile-1',
          type: 'pile',
          gap: 'medium',
          cards: [
            { id: 't1-1', rank: '2', suit: 's', faded: true },
            { id: 't1-2', rank: '5', suit: 'd' },
            { id: 't1-3', rank: 'J', suit: 'c' },
            { id: 't1-4', rank: '10', suit: 'h' },
            { id: 't1-5', rank: '3', suit: 'c', faded: true },
          ],
        },
      ],
    },
    {
      id: 'hand-row',
      padding: '12px 0 0 0',
      items: [
        {
          id: 'hand-pile-1',
          type: 'pile',
          gap: 'small',
          cards: [
            { id: 'h1-1', rank: '5', suit: 's' },
            { id: 'h1-2', rank: 'K', suit: 'h' },
          ],
        },
      ],
    },
  ],
};

const config_5 = {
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
};

export const configArr = [config_1, config_2, config_3, config_4, config_5];
