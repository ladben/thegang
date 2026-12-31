export const cards = {
  'en-EN': {
    specialist: {
      title: 'Specialist Card',
      cards: [
        {
          number: 1,
          title: 'Informant',
          description:
            '<p>Decide which of you will <strong>secretly</strong> show <strong>exactly one of their pocket cards</strong> to <strong>one other player</strong>. Of course, this player may not tell the others which card they have seen.</p>',
        },
        {
          number: 2,
          title: 'Getaway Driver',
          description:
            '<p>Decide which of you will share <strong>what hand ranking</strong> their current hand has (pocket cards plus current community cards) with the rest of the players. They cannot share further details.</p><p><em>Example: "I have a pair."</em> The player cannot share which pair they have!</p>',
        },
        {
          number: 3,
          title: 'Investor',
          description:
            '<p>Once the <strong>pocket cards have been dealt in Round 1</strong>, each player says how many <strong>"face cards" (J, Q, K)</strong> they have.</p><p><em>Example: Arsène has K, J and says: "I have two face cards." Bonny has Q, 3 and says: "I have one face card." Trudy has A, 10 and says: "I have no face cards."</em></p>',
        },
        {
          number: 4,
          title: 'Mastermind',
          description:
            '<p>Decide which of you will share with everyone <strong>how many cards</strong> of a <strong>specific value</strong> they have in their hand.</p><p><em>Example: You decide as a group that Danny will tell you all how many 9s he has. He has 9, 3 and says: "I have one 9."</em></p>',
        },
        {
          number: 5,
          title: 'Hacker',
          description:
            '<p>Decide which of you will <strong>take one card from the deck</strong> and add it to their hand. Afterward, this player must place <strong>one of their pocket cards face down</strong> on the discard pile. This can be the card that they have just drawn from the deck.</p>',
        },
        {
          number: 6,
          title: 'Coordinator',
          description:
            '<p>Once the <strong>pocket cards have been dealt in Round 1,</strong> each of you chooses <strong>one of your pocket cards.</strong> Everyone then <strong>simultaneously</strong> passes their chosen card to the <strong>player on their left</strong> as a <strong>pocket card.</strong></p>',
        },
        {
          number: 7,
          title: 'Jack',
          description:
            '<p>Decide which of you will add a <strong>joker card</strong> to your hand. Afterward, this player must place <strong>one of their pocket cards face down</strong> on the discard pile.</p><p>The joker card counts as a <strong>J (Jack).</strong> However, it <strong>does not have a suit,</strong> so it cannot be used for a flush.</p><p>If you have a four of a kind with the other four Jacks, it counts as a Jack four of a kind with a Jack as a kicker card.</p>',
        },
        {
          number: 8,
          title: 'Math Whiz',
          description:
            '<p>Once the <strong>pocket cards have been dealt in Round 1,</strong> everyone states the <strong>sum of the value of their pocket cards.</strong> 2 to 10 have the values 2-10. J, Q, and K have the value of 10. A has the value of 11.</p><p><em>Example: Arsène has 10, 7 in his hand and says: "I have 17 total." Bonny has Q, 3 and says: "I have 13 total." Trudy has A, 10 and says: "I have 21 total."</em></p>',
        },
        {
          number: 9,
          title: 'Con Artist',
          description:
            "<p>Once the <strong>pocket cards have been dealt in Round 1</strong> and everyone has looked at their cards, place them <strong>face down in a pile</strong> in the center of the table, <strong>shuffle</strong> them, and <strong>then redistribute</strong> them.</p><p><em><strong>Important:</strong> You must only mix the cards that were previously dealt and redistribute them. If you paid attention to which cards you had before they were mixed up, you know two of the cards that are somewhere in your fellow players' hands.</em></p>",
        },
        {
          number: 10,
          title: 'Muscle',
          description:
            '<p>Decide which of you will place a <strong>joker card</strong> in front of you. During the showdown, this player beats any other player with a hand of the <strong>same ranking.</strong></p><p><em>Example: Arsène has the hand 2-2-J-8-7 in the showdown and the joker card. Bonny has 2-2-A-8-7. Trudy has 8-8-K-7-3. Danny has 7-7-7-8-2.</em></p><p><em>Arsène, Bonny, and Trudy all have a pair. Arsène actually has the weakest pair. However, the joker card turns his pair into the strongest pair. Danny has a three of a kind, a different rank, and is therefore stronger than Arsène.</em></p><p><em>The correct order of the chips here would be Bonny (chip 1), Trudy (chip 2), Arsène (chip 3), Danny (chip 4).</em></p>',
        },
      ],
    },
    challenge: {
      title: 'Challenge Card',
      cards: [
        {
          number: 1,
          title: 'Quick Access',
          description:
            '<p>Put aside the white chips for this heist. In the first round, distribute the pocket cards and go straight to Round 2.</p>',
        },
        {
          number: 2,
          title: 'Noise Sensors',
          description:
            '<p>Turn over the <strong>number 1 chips for Rounds 1, 2, and 3</strong> to the <strong>dark side.</strong> These chips <strong>cannot change owners after the first time they are taken from the center of the table.</strong></p>',
        },
        {
          number: 3,
          title: 'Motion Detector',
          description:
            '<p>If <strong>at least one of the community cards</strong> in Round 2 is a <strong>J, Q, or K,</strong> the following occurs:</p><p>The player who has the <strong>white number 1 chip</strong> (from Round 1) must put their pocket cards face down in the discard pile and draw <strong>new pocket cards</strong> from the deck.</p>',
        },
        {
          number: 4,
          title: 'Retina Scan',
          description:
            '<p>This challenge adds an <strong>extra condition</strong> for a successful heist.</p><p>Before the <strong>player with the highest-value red chip</strong> reveals their hand in the showdown, you must do the following: The <strong>other players</strong> must confer and <strong>agree together on a card value (from 2 to ace)</strong> that they believe the <strong>player with the highest-value red chip</strong> has <strong>at least one of in their pocket cards.</strong></p><p>The player with the highest-value red chip obviously cannot take part in this discussion or give hints.</p><p>If the players are incorrect, the heist is unsuccessful, even if the ranking of the red chips was correct.</p>',
        },
        {
          number: 5,
          title: 'Hasty Getaway',
          description:
            '<p><strong>There is no distribution of orange chips in Round 3.</strong> Just reveal the fourth community card and go straight to Round 4.</p>',
        },
        {
          number: 6,
          title: 'Ventilation Shaft',
          description:
            '<p>Turn over the <strong>highest-value chips for Rounds 1, 2, and 3</strong> to the <strong>dark side.</strong> These chips <strong>cannot change owners after the first time they are taken from the center of the table.</strong></p>',
        },
        {
          number: 7,
          title: 'Laser Tripwires',
          description:
            '<p>If <strong>none of the community cards</strong> in Round 2 is a <strong>J, Q, or K,</strong> the following occurs: The player who has the <strong>highest-value white chip</strong> (from Round 1) must put their pocket cards face down in the discard pile and draw <strong>new pocket cards</strong> from the deck.</p>',
        },
        {
          number: 8,
          title: 'Blackout',
          description:
            '<p>At <strong>the beginning of Round 2,</strong> you must all <strong>discard your chips from Round 1.</strong></p><p>At <strong>the beginning of Round 3,</strong> you must all <strong>discard your chips from Round 2.</strong></p><p>At <strong>the beginning of Round 4,</strong> you must all <strong>discard your chips from Round 3.</strong></p><p>This means that you all must pay close attention to who has which chips in each round in order to better evaluate changes in the strength of your hands.</p>',
        },
        {
          number: 9,
          title: 'Fingerprint Scan',
          description:
            '<p>This challenge adds an <strong>extra condition</strong> for a successful heist.</p><p>Before the <strong>player with the highest-value red chip</strong> reveals their hand in the showdown, you must do the following: <strong>The other players</strong> must confer and <strong>agree together on what hand ranking (high card to royal flush)</strong> they believe the <strong>player with the highest-value red chip</strong> has.</p><p>The player with the highest-value red chip obviously cannot take part in this discussion or give hints.</p><p>If the players are incorrect, the heist is unsuccessful, even if the ranking of the red chips was correct.</p>',
        },
        {
          number: 10,
          title: 'Security Cameras',
          description:
            '<p>Instead of two pocket cards, you are all dealt <strong>three!</strong></p><p>For the showdown, build the best five-card combination out of your <strong>three pocket cards and five community cards</strong> (instead of two pocket cards and five community cards).</p>',
        },
      ],
    },
  },
  'hu-HU': {
    specialist: {
      title: 'Specialista Kártya',
      cards: [
        {
          number: 1,
          title: 'Informátor',
          description:
            '<p>Válasszatok egy játékost, aki <strong>titokban pontosan egy kézkártyáját megmutatja egy másik játékosnak.</strong> Természetesen az a játékos, aki megnézte a lapot, nem mondhatja el a többieknek, hogy milyen kártyát látott.</p>',
        },
        {
          number: 2,
          title: 'Sofőrnő',
          description:
            '<p>Válasszatok egy játékost, aki hangosan bemondja, hogy milyen <strong>kombinációja</strong> van jelenleg (a kézkártyák plusz a közös kártyák). További részleteket nem hozhat nyilvánosságra.</p><p><em>Példa: „Van egy párom.”</em> A játékos nem mondhatja meg, milyen párja van!</p>',
        },
        {
          number: 3,
          title: 'Hitelező',
          description:
            '<p>Miután kiosztottátok az <strong>1. körben a lapokat, mindenki megmondja,</strong> hány darab <strong>„királyi lapja” van (J, Q, K).</strong></p><p><em>Példa: Arsène kezében van: K, J. Ő azt mondja: 2 királyi kártyám van. Bonnie kezében van: Q, 3-as. Ő azt mondja: 1 királyi kártyám van. Clyde kezében van: A, 10-es. Ő azt mondja: 0 királyi kártyám van, stb.</em></p>',
        },
        {
          number: 4,
          title: 'Lángelme',
          description:
            '<p>Válasszatok egy játékost, aki hangosan bemondja, hogy <strong>hány darab</strong> van a kezében a <strong>kérdezett</strong> lapból. További részleteket nem hozhat nyilvánosságra.</p><p><em>Példa: Úgy döntötök, hogy Dannyt kérdezitek meg arról, hogy hány darab 9-es lapja van. Danny kezében van: 9, 3. Danny azt mondja: „Egy kilencesem van.”</em></p>',
        },
        {
          number: 5,
          title: 'Hackernő',
          description:
            '<p>Válasszatok egy játékost, aki <strong>húz egy kártyát a húzópakliból, és a kezébe veszi. Ezután a játékosnak el kell dobnia az egyik kézkártyáját (anélkül, hogy felfedné azt).</strong> Ez lehet az a kártya is, amit éppen felhúzott.</p>',
        },
        {
          number: 6,
          title: 'Koordinátor',
          description:
            '<p>Miután kiosztottátok az <strong>1. körben a lapokat, mindenki kiválaszt egy lapot a kezéből. Ezután mindenki egyszerre átadja a kiválasztott kártyát a bal szomszédjának.</strong></p>',
        },
        {
          number: 7,
          title: 'Jack',
          description:
            '<p>Válasszatok egy játékost, aki a kezébe vesz egy <strong>joker kártyát. Ezután a játékosnak el kell dobnia az egyik kézkártyáját (anélkül, hogy felfedné azt).</strong></p><p><strong>A joker kártya J (bubi) értéknek számít. Azonban nem tartozik semmilyen színhez, azaz nem használható flösshöz.</strong></p><p>Ha a joker kártya és a másik 4 J kártya kombinációd van, akkor J-pókernek számít J-kísérő kártyával.</p>',
        },
        {
          number: 8,
          title: 'Matekos',
          description:
            '<p>Miután kiosztottátok az <strong>1. körben a lapokat, mindenki bemondja a lapjai értékének összegét.</strong> 2 és 10 között a lapok értéke a 2-10. J, Q, K értéke 10. Az A értéke 11.</p><p><em>Példa: Arsène kezében van: 10-es, 7-es. Ő azt mondja: a lapjaim értéke 17. Bonnie kezében van: Q, 3-as. Ő azt mondja: a lapjaim értéke 13. Clyde kezében van: A, 10-es. Ő azt mondja: a lapjaim értéke 21.</em></p>',
        },
        {
          number: 9,
          title: 'Trükkös',
          description:
            '<p>Miután kiosztottátok az <strong>1. körben a lapokat, mindenki megnézi a lapjait, majd lefordítva bedobja</strong> az asztal közepére. <strong>Keverjétek</strong> meg őket lefordítva, majd <strong>osszátok ki őket újra.</strong></p><p><em><strong>Fontos:</strong> Valójában csak a korábban kiosztott kártyákat keveritek meg, és újra elosztjátok őket. Ha emlékszel arra, hogy a keverés előtt melyik két kártya volt a kezedben, akkor tudod, melyik 2 kártya van valahol a többiek kezében.</em></p>',
        },
        {
          number: 10,
          title: 'Izomagy',
          description:
            '<p>Válasszatok egy játékost, aki maga elé tesz egy <strong>joker kártyát.</strong> A kiértékeléskor ennek a játékosnak a <strong>kombinációja legyőzi</strong> az összes többi játékos <strong>azonos rangú kártyakombinációját.</strong></p><p><em>Példa: A kiértékeléskor a kombinációk a játékosoknál: Arsène: 2-2-J-8-7 és nála van a joker kártya. Bonnie: 2-2-A-8-7; Clyde: 8-8-K-7-3; Danny: 7-7-7-8-2.</em></p><p><em>Arsène, Bonnie és Clyde mindhárman „pár” kombinációval rendelkeznek. Arsène rendelkezik a leggyengébb párkombinációval. De a joker kártya a párját a legerősebb párrá teszi. Dannynek van egy drillje - egy másik erősségű kombináció - és ezért még Arsène-nél is erősebb.</em></p><p><em>A zsetonok helyes sorrendje ez lenne: Bonnie - 1-es zseton, Clyde - 2-es zseton, Arsène - 3-as zseton, Danny - 4-es zseton.</em></p>',
        },
      ],
    },
    challenge: {
      title: 'Kihívás Kártya',
      cards: [
        {
          number: 1,
          title: 'Gyors bejutás',
          description:
            '<p>Hagyjátok ki a fehér zsetonokat ebben a rablásban. Csak a kézkártyákat osszátok szét az 1. körben, majd azonnal lépjetek <strong>tovább a 2. körre.</strong></p>',
        },
        {
          number: 2,
          title: 'Zajérzékelő',
          description:
            '<p>Fordítsátok az <strong>1., 2. és 3. kör 1-es zsetonjait</strong> a <strong>sötét oldalra.</strong> Ezek a zsetonok <strong>nem cserélhetnek gazdát, miután valaki elvette őket az asztal közepéről.</strong></p>',
        },
        {
          number: 3,
          title: 'Mozgásérzékelő',
          description:
            '<p>Ha <strong>a 2. körben a három felfordított közös lap (flop) közül legalább az egyik J, Q vagy K,</strong> akkor a következő történik:</p><p>Akinél a <strong>fehér 1-es zseton van</strong> (az 1. körből), az lefordítva <strong>eldobja a kézkártyáit, és új lapokat húz a húzópakliból.</strong></p>',
        },
        {
          number: 4,
          title: 'Retinaszkenner',
          description:
            '<p>Ez a kihívás újabb feltételt szab a rablás sikeréhez.</p><p><strong>A kiértékelés során: mielőtt</strong> felfedné a lapjait az, akinél a <strong>legmagasabb piros zseton van, a többiek konzultálnak és megállapodnak</strong> egy olyan <strong>kártyaértékben (2-től A-ig),</strong> amelyről úgy vélik, hogy a legmagasabb piros zsetonnal rendelkező játékos <strong>kezében legalább egy van.</strong></p><p>Természetesen a legmagasabb piros zsetonnal rendelkező játékos nem vehet részt a beszélgetésben, és nem adhat tippeket sem.</p><p>Ha a többiek tévednek, akkor a rablás elbukottnak minősül - még akkor is, ha a piros zsetonok sorrendje helyes volt.</p>',
        },
        {
          number: 5,
          title: 'Menekülőautó',
          description:
            '<p><strong>A narancssárga zsetonok kiválasztása a 3. körben elmarad.</strong> Fordítsátok fel a 4. közös kártyát és <strong>lépjetek tovább a 4. körre.</strong></p>',
        },
        {
          number: 6,
          title: 'Szellőzőrendszer',
          description:
            '<p>Fordítsátok az <strong>1., 2. és 3. kör legmagasabb értékű zsetonjait</strong> a <strong>sötét oldalra.</strong> Ezek a zsetonok <strong>már nem cserélhetnek gazdát, miután elvettétek őket</strong> az asztal közepéről.</p>',
        },
        {
          number: 7,
          title: 'Lézersugarak',
          description:
            '<p>Ha a <strong>2. körben a három felfordított közös lap (flop) egyike sem J, Q vagy K,</strong> akkor lefordítva eldobja a kézkártyáit az, akinél a <strong>legnagyobb értékű fehér zseton van (az 1. körből), és új lapokat húz a húzópakliból.</strong></p>',
        },
        {
          number: 8,
          title: 'Áramszünet',
          description:
            '<p>A <strong>2. kör elején mindenki eldobja a zsetonját az 1. körből.</strong></p><p>A <strong>3. kör elején mindenki eldobja a zsetonját a 2. körből.</strong></p><p>A <strong>4. kör elején mindenki eldobja a zsetonját a 3. körből.</strong></p><p>Ez azt jelenti, hogy emlékeznetek kell arra, hogy kinek milyen zsetonja volt, hogy fel tudjátok mérni a kártyakombinációk erősségeinek változásait és helyesen tippeljétek meg a kialakult sorrendet.</p>',
        },
        {
          number: 9,
          title: 'Ujjlenyomat-olvasó',
          description:
            '<p>Ez a kihívás újabb feltételt szab a rablás sikeréhez.</p><p><strong>A kiértékelés során: mielőtt felfedné a lapjait az, akinél a legmagasabb piros zseton van, a többiek konzultálnak, és megállapodnak egy olyan kártyakombinációban (rangban) (a „Magas laptól” a „Royal flössig”),</strong> amelyről úgy vélik, hogy a legmagasabb piros zsetonnal rendelkező játékos <strong>kombinációja.</strong></p><p>Természetesen a legmagasabb piros zsetonnal rendelkező játékos nem vehet részt a beszélgetésben, és nem adhat tippeket sem.</p><p>Ha a többiek tévednek, akkor a rablás elbukottnak minősül - még akkor is, ha a piros zsetonok sorrendje helyes volt.</p>',
        },
        {
          number: 10,
          title: 'Biztonsági kamerák',
          description:
            '<p>Ahelyett, hogy 2 kártya lenne a kezetekben, mindannyian <strong>3 kézkártyával</strong> játszotok!</p><p>A <strong>kiértékeléshez</strong> a legjobb 5 lapos kombinációt alakítjátok ki a <strong>3 kézkártyából</strong> és az <strong>5 közös kártyából</strong> (a 2 kézkártya plusz az 5 közös kártya helyett).</p>',
        },
      ],
    },
  },
};
