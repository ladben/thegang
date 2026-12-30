const config_1 = {};

const config_2 = {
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
};

const config_3 = {
  rows: [
    {
      id: 'table-row',
      items: [
        {
          id: 'table-pile-1',
          type: 'pile',
          gap: 'medium',
          cards: [
            { id: 't1-1', rank: '2', suit: 's', faded: true },
            { id: 't1-2', rank: '5', suit: 'd', faded: true },
            { id: 't1-3', rank: 'J', suit: 'c' },
            { id: 't1-4', rank: '10', suit: 'h', faded: true },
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
            { id: 'h1-1', rank: 'J', suit: 'd' },
            { id: 'h1-2', rank: '7', suit: 's' },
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
            { id: 'h2-1', rank: 'J', suit: 's' },
            { id: 'h2-2', rank: '9', suit: 'c' },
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
            { id: 'h3-1', rank: 'J', suit: 'h' },
            { id: 'h3-2', rank: 'A', suit: 'c' },
          ],
        },
      ],
    },
  ],
};

const config_4 = {
  rows: [
    {
      id: 'table-row',
      items: [
        {
          id: 'table-pile-1',
          type: 'pile',
          gap: 'medium',
          cards: [
            { id: 't1-1', rank: '2', suit: 's', faded: true },
            { id: 't1-2', rank: '5', suit: 'd', faded: true },
            { id: 't1-3', rank: 'J', suit: 'c' },
            { id: 't1-4', rank: '10', suit: 'h' },
            { id: 't1-5', rank: '8', suit: 'c' },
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
            { id: 'h1-1', rank: 'J', suit: 'd' },
            { id: 'h1-2', rank: '7', suit: 's' },
          ],
        },
        {
          id: 'separator-1',
          type: 'separator',
          symbol: 'equal',
        },
        {
          id: 'hand-pile-2',
          type: 'pile',
          gap: 'small',
          cards: [
            { id: 'h2-1', rank: 'J', suit: 's' },
            { id: 'h2-2', rank: '7', suit: 'c' },
          ],
        },
        {
          id: 'separator-2',
          type: 'separator',
          symbol: 'equal',
        },
        {
          id: 'hand-pile-3',
          type: 'pile',
          gap: 'small',
          cards: [
            { id: 'h3-1', rank: 'J', suit: 'h' },
            { id: 'h3-2', rank: '7', suit: 'h' },
          ],
        },
      ],
    },
  ],
};

export const configArr = [config_1, config_2, config_3, config_4];
