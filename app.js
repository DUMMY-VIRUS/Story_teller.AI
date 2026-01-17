/* ============================================
   SMART CULTURAL STORYTELLER - APPLICATION
   ============================================ */

// ============================================
// STORY DATABASE
// ============================================

const storyDatabase = [
    // INDIA
    {
        id: 'panchatantra-lion-mouse',
        title: 'The Lion and the Mouse',
        region: 'india',
        category: 'folktale',
        readTime: '5 min',
        description: 'A timeless tale from the Panchatantra about an unlikely friendship between a mighty lion and a tiny mouse, teaching that even the smallest creature can help the mightiest.',
        thumbnail: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&h=400&fit=crop',
        baseStory: `Long ago, in the dense forests of ancient India, there lived a mighty lion who was the undisputed king of all beasts. His roar could shake the very trees, and all creatures trembled at his approach.

One scorching afternoon, as the lion lay sleeping in the cool shade of a banyan tree, a small mouse accidentally scurried across his massive paw. The lion awoke with a thunderous growl and trapped the tiny creature beneath his enormous claw.

"Please, O King of Beasts!" squeaked the terrified mouse. "Spare my life, and someday I shall repay your kindness!"

The lion laughed heartily at such an absurd promise. How could a creature so small ever help someone as powerful as him? But amused by the mouse's courage, he lifted his paw and let the little one go free.

Months passed, and one fateful day, the lion found himself trapped in a hunter's net. He roared and struggled, but the more he fought, the tighter the ropes became. His mighty roars echoed through the forest, reaching the ears of the little mouse.

Remembering the lion's mercy, the mouse rushed to help. With his sharp teeth, he gnawed through the thick ropes one by one. By dawn, the lion was free.

"You laughed when I promised to repay you," said the mouse. "Now you see that even the smallest friend can be the greatest help."

From that day forward, the lion and the mouse became the most unlikely of friends, proving that kindness is never wasted, and true strength lies in compassion.`,
        scenes: [
            { caption: 'A majestic lion sleeps peacefully under an ancient banyan tree in the Indian forest.', imagePrompt: 'majestic lion sleeping under banyan tree, Indian forest, golden sunlight filtering through leaves, peaceful atmosphere, digital art' },
            { caption: 'A tiny mouse accidentally awakens the sleeping lion, trembling in fear.', imagePrompt: 'small mouse on lion paw, lion looking down, dramatic lighting, forest setting, digital illustration' },
            { caption: 'The lion, trapped in a hunter\'s net, roars desperately for help.', imagePrompt: 'lion trapped in rope net, struggling, forest background, dramatic scene, digital art' },
            { caption: 'The brave mouse gnaws through the ropes to free his mighty friend.', imagePrompt: 'mouse biting through ropes, freeing lion, sunrise lighting, hope, digital art' },
            { caption: 'The lion and mouse stand together as unlikely friends, united by kindness.', imagePrompt: 'lion and mouse together, friendship, golden hour, Indian forest, heartwarming, digital illustration' }
        ]
    },
    {
        id: 'diwali-festival',
        title: 'The Festival of Lights',
        region: 'india',
        category: 'tradition',
        readTime: '6 min',
        description: 'The enchanting story behind Diwali, the festival of lights, celebrating the triumph of good over evil and the return of Lord Rama.',
        thumbnail: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=600&h=400&fit=crop',
        baseStory: `In the age of legends, when gods walked among mortals and demons threatened the cosmic order, there lived a prince named Rama, an avatar of Lord Vishnu himself. He was the embodiment of dharma—righteousness, duty, and truth.

Rama's life took a dramatic turn when he was exiled to the forest for fourteen years due to palace intrigues. His devoted wife Sita and loyal brother Lakshmana accompanied him into the wilderness. There, the demon king Ravana, ruler of Lanka, abducted the beautiful Sita.

What followed was an epic battle between good and evil. Rama, aided by the mighty monkey god Hanuman and an army of vanaras, crossed the ocean and waged war against Ravana's forces. After a fierce battle lasting many days, Rama defeated the ten-headed demon king and rescued his beloved Sita.

When Rama, Sita, and Lakshmana finally returned to their kingdom of Ayodhya after fourteen long years of exile, the citizens were overjoyed. It was the darkest night of the month—a moonless Amavasya night.

The people of Ayodhya lit thousands upon thousands of earthen lamps called diyas, illuminating every corner of the kingdom. They decorated their homes with flowers and rangoli patterns. The entire city glowed like a constellation of stars that had descended to earth.

This is how Diwali began—a celebration of light conquering darkness, good triumphing over evil, and knowledge dispelling ignorance. To this day, millions across the world light diyas, burst fireworks, share sweets, and pray to Goddess Lakshmi for prosperity.

The festival reminds us that no matter how dark the night, the light of hope, faith, and righteousness will always prevail.`,
        scenes: [
            { caption: 'Prince Rama in the forest with Sita and Lakshmana during their exile.', imagePrompt: 'Prince Rama Sita Lakshmana in Indian forest, traditional clothing, divine aura, epic scene, digital art' },
            { caption: 'The ten-headed demon king Ravana abducts Sita.', imagePrompt: 'Ravana demon king ten heads, abduction scene, dramatic dark atmosphere, Indian mythology, digital art' },
            { caption: 'Hanuman leads the vanara army across the ocean to Lanka.', imagePrompt: 'Hanuman monkey god leading army, ocean crossing, epic mythology scene, Indian art style' },
            { caption: 'Rama defeats Ravana in the final battle.', imagePrompt: 'Rama vs Ravana battle, bow and arrow, divine light, epic Indian mythology, digital illustration' },
            { caption: 'Ayodhya illuminated with thousands of diyas welcoming Rama home.', imagePrompt: 'Diwali celebration Ayodhya, thousands of oil lamps diyas, festival of lights, joyous crowd, Indian architecture, digital art' }
        ]
    },
    // JAPAN
    {
        id: 'momotaro',
        title: 'Momotaro - The Peach Boy',
        region: 'japan',
        category: 'folktale',
        readTime: '7 min',
        description: 'The legendary tale of a boy born from a giant peach who becomes a hero by defeating the oni demons terrorizing the land.',
        thumbnail: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&h=400&fit=crop',
        baseStory: `Once upon a time, in a quiet village nestled among the misty mountains of ancient Japan, there lived an elderly couple who had no children. Every day, the old man would go to the mountains to gather firewood, while the old woman would go to the river to wash clothes.

One day, as the old woman knelt by the riverbank, she noticed something extraordinary floating downstream—a giant peach, larger than any she had ever seen, glowing with an otherworldly light. She carefully retrieved it and brought it home to share with her husband.

When they tried to cut the peach open, it split on its own, and from within emerged a beautiful baby boy! The overjoyed couple named him Momotarō—Peach Boy—and raised him with all their love.

Momotarō grew into a strong and brave young man. When he learned that fearsome oni demons on a distant island were terrorizing villages and stealing treasures, he knew what he must do.

"Father, Mother," he said, "I must journey to Onigashima, the Island of Demons, and put an end to their evil ways."

The old woman prepared kibi dango—special millet dumplings—for his journey. As Momotarō traveled, he met three loyal companions: a clever dog, a wise pheasant, and a brave monkey. Each agreed to help him in exchange for a dumpling and the honor of fighting alongside such a courageous warrior.

Together, the four heroes crossed the treacherous sea and stormed the oni fortress. The battle was fierce, but with courage, unity, and clever strategy, they defeated the demon king and his army.

Momotarō returned home with the stolen treasures, which he distributed among the villages. He lived happily with his parents and loyal friends, forever celebrated as a hero who proved that courage and kindness can conquer any evil.`,
        scenes: [
            { caption: 'An elderly woman discovers a glowing giant peach floating down the river.', imagePrompt: 'elderly Japanese woman river, giant glowing peach floating, traditional clothing, misty mountains, Japanese art style' },
            { caption: 'Baby Momotaro emerges from the magical peach.', imagePrompt: 'baby boy emerging from giant peach, glowing light, elderly Japanese couple amazed, traditional home, digital art' },
            { caption: 'Momotaro meets his loyal companions: the dog, pheasant, and monkey.', imagePrompt: 'Momotaro young warrior with dog pheasant monkey, Japanese countryside, adventure scene, anime style' },
            { caption: 'The heroes storm the oni demon fortress on Onigashima island.', imagePrompt: 'Momotaro team attacking oni fortress, demons red blue ogres, epic battle, Japanese mythology, digital art' },
            { caption: 'Victorious Momotaro returns home with treasures and his loyal friends.', imagePrompt: 'Momotaro triumphant return, treasure cart, animal companions, celebrating villagers, Japanese setting, digital illustration' }
        ]
    },
    {
        id: 'tea-ceremony',
        title: 'The Way of Tea',
        region: 'japan',
        category: 'tradition',
        readTime: '5 min',
        description: 'Discover the profound philosophy behind Chado, the Japanese tea ceremony, where every movement is a meditation and every sip connects past and present.',
        thumbnail: 'https://images.unsplash.com/photo-1545048702-79362697e31e?w=600&h=400&fit=crop',
        baseStory: `In the heart of old Kyoto, where ancient temples stand beside whispering bamboo groves, there exists a tradition that transforms the simple act of drinking tea into a profound spiritual journey. This is Chado—the Way of Tea.

The story begins centuries ago when Buddhist monks brought tea from China to Japan. But it was the tea master Sen no Rikyū who, in the 16th century, elevated tea drinking into an art form that embodies four principles: wa (harmony), kei (respect), sei (purity), and jaku (tranquility).

Imagine stepping through a small doorway into a tea house. The entrance is intentionally low, requiring everyone—samurai and commoner alike—to bow and humble themselves. Inside, the space is deliberately simple: tatami mats, a single flower arrangement, a hanging scroll with calligraphy. Nothing more.

The host kneels before you, each movement precise yet flowing like water. They cleanse each utensil with deliberate care—the tea bowl, the bamboo whisk, the iron kettle singing softly over charcoal. This is not mere cleaning; it is purification of the spirit.

The powdered green matcha is measured with a bamboo scoop. Hot water is ladled from the kettle. The whisk dances in the bowl, creating a jade-green froth. The host offers the bowl with a bow, turning its most beautiful side toward you.

You receive the bowl with both hands, bow in gratitude, and turn it before drinking. The bitter sweetness of the matcha awakens your senses. Time seems to pause.

In this moment, nothing exists but the tea, the company, and the present. Ichigo ichie—one time, one meeting—reminds us that this exact gathering can never be repeated. Each ceremony is unique, precious, and fleeting like cherry blossoms.

The Way of Tea teaches us that enlightenment can be found in the ordinary, that beauty exists in simplicity, and that true connection happens in shared silence.`,
        scenes: [
            { caption: 'A traditional Japanese tea house surrounded by a serene garden.', imagePrompt: 'Japanese tea house, zen garden, bamboo, stone path, morning mist, traditional architecture, peaceful atmosphere' },
            { caption: 'A tea master carefully prepares the ceremonial utensils.', imagePrompt: 'Japanese tea ceremony preparation, tea master kneeling, utensils, tatami room, focused concentration, digital art' },
            { caption: 'The ritual whisking of matcha creates a jade-green froth.', imagePrompt: 'matcha tea whisking, bamboo whisk in ceramic bowl, green foam, close-up, Japanese aesthetic' },
            { caption: 'Guests receive the tea bowl with profound respect and gratitude.', imagePrompt: 'tea ceremony guest receiving bowl, two hands, bowing, tatami room, respectful atmosphere, Japanese art' },
            { caption: 'A moment of zen: shared silence and the appreciation of impermanence.', imagePrompt: 'tea ceremony moment, host and guests, serene atmosphere, hanging scroll, single flower, spiritual peace, Japanese digital art' }
        ]
    },
    // AFRICA
    {
        id: 'anansi-wisdom',
        title: 'Anansi and the Box of Wisdom',
        region: 'africa',
        category: 'folktale',
        readTime: '5 min',
        description: 'Meet Anansi the Spider, the clever trickster of West African folklore, in this tale about wisdom, humility, and the importance of sharing knowledge.',
        thumbnail: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=400&fit=crop',
        baseStory: `In the time when stories were young and the world was still learning its ways, there lived Anansi the Spider. He was small, clever, and possessed of a cunning that even the greatest animals envied. Anansi loved two things above all else: stories and wisdom.

One day, Anansi decided he wanted to possess all the wisdom in the world. He went to Nyame, the Sky God, and asked to gather every piece of wisdom that existed. Nyame, curious to see what would come of this, agreed and gave Anansi a great clay pot.

Anansi traveled across forests, over mountains, and through villages, collecting wisdom wherever he found it. Wise words from elders, clever tricks from animals, ancient secrets from the earth itself—all went into his pot. When he was done, the pot was so full it glowed with the light of a thousand insights.

"Now," thought Anansi, "I must hide this treasure where no one can find it!"

He decided to climb the tallest tree in the forest and hide the pot at the very top. With a rope, he tied the pot to his belly and began to climb. But the pot was awkward and bulky. It kept getting in the way, and Anansi struggled, slipping and sliding down the trunk.

His young son, who had been watching, called out: "Father! Would it not be easier to tie the pot to your back instead of your belly?"

Anansi was stunned. Such simple wisdom—and it had come from his own child! In his frustration and surprise, he lost his grip. The pot tumbled down and shattered on the ground below.

Wisdom scattered everywhere—caught by the wind, carried by rivers, found by people in distant lands. It spread across the entire world.

And that is why, to this day, no one person has all the wisdom. It belongs to everyone, found in the most unexpected places and often in the mouths of those we least expect.`,
        scenes: [
            { caption: 'Anansi the Spider visits Nyame, the Sky God, in the heavens.', imagePrompt: 'Anansi spider character, African mythology, meeting Sky God Nyame, celestial setting, West African art style' },
            { caption: 'Anansi travels the world collecting wisdom in his magical clay pot.', imagePrompt: 'Anansi spider carrying glowing clay pot, African landscape, collecting wisdom, adventure, colorful digital art' },
            { caption: 'Anansi struggles to climb the tall tree with the pot tied to his belly.', imagePrompt: 'spider climbing tall African tree, struggling with pot, comedy scene, forest, West African folklore art' },
            { caption: 'The wisdom pot shatters, scattering its contents across the world.', imagePrompt: 'clay pot breaking, golden wisdom light scattering, dramatic moment, African landscape, magical realism' },
            { caption: 'Wisdom spreads to all corners of the earth, belonging to everyone.', imagePrompt: 'wisdom light spreading across diverse world landscapes, people receiving knowledge, hopeful, colorful African art style' }
        ]
    },
    {
        id: 'ubuntu-philosophy',
        title: 'The Spirit of Ubuntu',
        region: 'africa',
        category: 'tradition',
        readTime: '4 min',
        description: 'Explore Ubuntu, the African philosophy that teaches "I am because we are"—a profound understanding of human interconnectedness.',
        thumbnail: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=600&h=400&fit=crop',
        baseStory: `In the golden savannas of Southern Africa, where the sun paints the sky in shades of amber and crimson, there exists a philosophy as old as the first heartbeat of humanity itself. It is called Ubuntu.

"Umuntu ngumuntu ngabantu"—a person is a person through other people. This is not just a saying; it is a way of being.

Imagine a village where joy shared is joy doubled, and sorrow shared is sorrow halved. When one family's harvest fails, the entire community ensures they do not go hungry. When a child is born, the whole village celebrates. When an elder passes, every person mourns.

An anthropologist once visited such a village and proposed a game to the children. He placed a basket of fruits near a tree and told them that whoever reached it first would win the prize.

When he signaled them to run, something unexpected happened. The children joined hands and ran together toward the basket. When they reached it, they sat in a circle and shared the fruits, laughing and enjoying them together.

"Why did you run together?" the anthropologist asked, puzzled. "One of you could have won all the fruits."

A young girl looked up at him with wise eyes and said simply, "Ubuntu. How can one of us be happy if all the others are sad?"

This is the essence of Ubuntu. It teaches us that our humanity is inextricably bound to the humanity of others. When we lift others, we rise. When we harm others, we diminish ourselves.

In a world that often celebrates individual achievement, Ubuntu whispers an ancient truth: we are not isolated islands but threads in a vast, beautiful tapestry. Our strength lies not in standing alone but in standing together.

Together, we are more.`,
        scenes: [
            { caption: 'A vibrant African village at sunset, where community bonds run deep.', imagePrompt: 'African village sunset, community gathering, warm colors, traditional huts, people together, heartwarming atmosphere' },
            { caption: 'The village gathers to help a family whose crops have failed.', imagePrompt: 'African community helping neighbors, sharing food harvest, solidarity, village setting, warm lighting, digital art' },
            { caption: 'Children run together, hand in hand, toward the basket of fruit.', imagePrompt: 'African children holding hands running together, joyful, basket of fruits under tree, ubuntu concept, colorful illustration' },
            { caption: 'The children sit in a circle, sharing the fruits and laughter.', imagePrompt: 'African children sitting circle, sharing fruits, laughing, community spirit, village background, heartwarming digital art' },
            { caption: 'The tapestry of humanity: threads of many colors woven together as one.', imagePrompt: 'diverse hands connected, tapestry metaphor, unity, African art motifs, warm colors, spiritual concept art' }
        ]
    },
    // EUROPE
    {
        id: 'king-arthur',
        title: 'The Sword in the Stone',
        region: 'europe',
        category: 'mythology',
        readTime: '6 min',
        description: 'The legendary tale of young Arthur, who pulled the magical sword from the stone and became the Once and Future King of Britain.',
        thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
        baseStory: `In the dark ages of Britain, when the land was fractured and kings warred against kings, there arose a prophecy. A sword had appeared embedded in a great stone in a London churchyard, bearing an inscription in gold: "Whoso pulleth out this sword of this stone is rightwise king born of all England."

Lords, knights, and princes from across the realm came to try their strength. They pulled and strained, grunted and cursed, but the blade would not budge for any of them. Years passed, and the sword remained, waiting.

Young Arthur knew nothing of his true heritage. Raised by Sir Ector as a simple squire, he served his foster brother Kay with humility and good cheer. When a great tournament was announced in London, Arthur traveled with his family, dreaming only of seeing brave knights in combat.

On the morning of the tournament, Kay discovered he had forgotten his sword. "Arthur!" he commanded. "Fetch my sword from the inn!"

Arthur ran but found the inn locked. Desperate to help his brother, he noticed the gleaming sword in the nearby churchyard. Not knowing its significance, he walked to the stone, grasped the hilt, and pulled.

The sword slid free as easily as a knife from butter.

When Arthur presented the sword to Kay, Sir Ector's eyes widened in recognition of the legendary blade. They returned to the stone, where Arthur proved he could draw the sword again and again, while no other could budge it.

The crowd fell to their knees. "Long live King Arthur!"

Thus began the reign of the Once and Future King—a ruler who would unite all of Britain, gather the greatest knights at his Round Table, and seek the Holy Grail. His name would echo through the ages, a symbol of justice, chivalry, and the noble ideal that true kingship lies not in birthright but in the courage and purity of one's heart.`,
        scenes: [
            { caption: 'The magical sword stands embedded in the stone, awaiting the true king.', imagePrompt: 'sword in stone, medieval churchyard, magical glow, mystical atmosphere, British medieval setting, fantasy art' },
            { caption: 'Noble lords and mighty knights fail to pull the sword from the stone.', imagePrompt: 'knights trying to pull sword from stone, struggling, medieval crowd watching, London backdrop, fantasy illustration' },
            { caption: 'Young Arthur, a humble squire, approaches the mysterious sword.', imagePrompt: 'young Arthur approaching sword in stone, humble squire clothing, destiny moment, medieval setting, fantasy art' },
            { caption: 'Arthur effortlessly draws Excalibur as light blazes forth.', imagePrompt: 'Arthur pulling sword from stone, magical light burst, triumphant moment, medieval fantasy, epic digital art' },
            { caption: 'King Arthur seated at the Round Table with his noble knights.', imagePrompt: 'King Arthur Round Table, knights in armor, Camelot great hall, torches, medieval fantasy, majestic digital illustration' }
        ]
    },
    {
        id: 'celtic-samhain',
        title: 'Samhain - The Celtic New Year',
        region: 'europe',
        category: 'tradition',
        readTime: '5 min',
        description: 'Journey to ancient Ireland to discover Samhain, the Celtic festival that marks the boundary between the worlds of the living and the dead.',
        thumbnail: 'https://images.unsplash.com/photo-1509557965875-b88c97052f0e?w=600&h=400&fit=crop',
        baseStory: `When autumn paints the hills of Ireland in shades of rust and gold, and the veil between worlds grows thin as gossamer, the ancient Celts celebrated their most sacred festival: Samhain.

Pronounced "SAH-win," this festival marked the end of the harvest season and the beginning of the darker half of the year. To the Celts, it was the night when the boundary between the living and the dead became permeable, allowing spirits to cross into our world.

As the sun set on this liminal evening, great bonfires blazed on hilltops across the land. Druids, the priest-scholars of the Celtic people, led ceremonies of gratitude for the harvest and protection against the coming dark. Villagers would take flames from these sacred fires to relight their own hearths, carrying the communal blessing into their homes.

It was believed that on this night, ancestors and loved ones who had passed might return to visit their families. Tables were set with extra places, and food was left outside doorways as offerings to wandering spirits—a gesture of hospitality to ensure benevolence rather than mischief.

To ward off malevolent entities, people carved faces into turnips and gourds, placing candles inside to create lanterns that would frighten away evil spirits. They wore costumes and masks, disguising themselves to confuse any spirits with harmful intent.

Samhain was also a time for divination. Young people would try to glimpse their future spouses, and druids would interpret omens for the coming year. The night hummed with magic and mystery.

Though centuries have passed and Samhain has transformed into modern Halloween, echoes of the ancient festival remain. Every jack-o'-lantern, every costume, every shared treat carries within it a trace of Celtic wisdom: that life and death are not separate but are part of an eternal cycle, forever turning like the great wheel of the year.`,
        scenes: [
            { caption: 'Celtic Ireland at twilight as Samhain approaches, the veil growing thin.', imagePrompt: 'Celtic Ireland sunset autumn, ancient hills, mysterious atmosphere, veil between worlds, mystical landscape art' },
            { caption: 'Great bonfires blaze on hilltops as Druids lead sacred ceremonies.', imagePrompt: 'Celtic druids bonfire ceremony, hilltop, robed figures, flames against night sky, ancient ritual, fantasy art' },
            { caption: 'Families set places at their tables for the spirits of ancestors.', imagePrompt: 'Celtic family table, empty seat for spirits, candlelight, autumn harvest food, rustic home, ancestor worship art' },
            { caption: 'Carved turnip lanterns glow eerily to ward off malevolent spirits.', imagePrompt: 'carved turnip jack-o-lanterns, eerie glow, Celtic village night, spooky protective atmosphere, Halloween origin art' },
            { caption: 'Costumed villagers gather around bonfires, masked against the spirits.', imagePrompt: 'Celtic villagers masks costumes, bonfire gathering, Samhain night, mystical celebration, ancient Halloween, digital art' }
        ]
    },
    // MIDDLE EAST
    {
        id: 'aladdin-lamp',
        title: 'Aladdin and the Magic Lamp',
        region: 'middleeast',
        category: 'folktale',
        readTime: '8 min',
        description: 'The timeless tale from One Thousand and One Nights about a poor young man who discovers a magical lamp containing an all-powerful genie.',
        thumbnail: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop',
        baseStory: `In the ancient city of Agrabah, where minarets pierce the sky and marketplaces overflow with spices, silks, and secrets, there lived a poor young man named Aladdin. He was clever and kind but had little to his name besides his mother's love and dreams of a better life.

One day, a stranger appeared—a sorcerer from the Maghreb, disguised as his uncle. With honeyed words, the sorcerer led Aladdin to a hidden cave in the desert. "Bring me the lamp," he commanded, "and riches beyond imagination shall be yours!"

The cave was filled with treasures: gold, jewels, and wonders beyond counting. But Aladdin was forbidden to touch anything except one old, tarnished lamp. Deep within the cave, he found it. When the sorcerer refused to help him climb out until he handed over the lamp first, Aladdin grew suspicious. In the struggle that followed, the cave sealed shut—trapping Aladdin inside.

Alone in the darkness, Aladdin rubbed the lamp to clean it. Smoke billowed forth, and from it emerged a magnificent being—a Genie of immense power!

"Your wish is my command, Master of the Lamp!"

Aladdin wished himself free and returned home. With the Genie's help, he became a prince, built a magnificent palace, and won the heart of the beautiful Princess Jasmine. He never forgot his humble origins, using his fortune to help the poor and suffering of Agrabah.

But the sorcerer had not forgotten either. He returned, stealing the lamp through trickery and commanding the Genie to transport the palace—with Jasmine inside—to faraway lands. Aladdin pursued them, and through courage, wit, and the help of loyal friends, he recovered the lamp and defeated the sorcerer forever.

Aladdin learned that true power lies not in magic or riches but in the goodness of one's heart. And so he ruled wisely, and Agrabah prospered under his benevolent reign.`,
        scenes: [
            { caption: 'Young Aladdin roams the bustling markets of ancient Agrabah.', imagePrompt: 'Aladdin young man, Arabian marketplace, spices silks, minarets, Middle Eastern architecture, animated art style' },
            { caption: 'The sorcerer leads Aladdin to a mysterious cave in the desert.', imagePrompt: 'Aladdin with sorcerer, desert cave entrance, mysterious atmosphere, Arabian nights setting, digital art' },
            { caption: 'Aladdin discovers treasures and the ancient magical lamp.', imagePrompt: 'cave full of treasure gold jewels, Aladdin holding old lamp, magical glow, Arabian nights fantasy art' },
            { caption: 'The mighty Genie emerges from the lamp in a swirl of blue smoke.', imagePrompt: 'Genie emerging from lamp, blue smoke swirl, powerful magical being, Aladdin amazed, Arabian fantasy art' },
            { caption: 'Aladdin and Jasmine fly on a magic carpet over the moonlit kingdom.', imagePrompt: 'Aladdin Jasmine magic carpet, flying over palace, moonlit night, romantic, Arabian nights, Disney-inspired art' }
        ]
    },
    {
        id: 'persian-nowruz',
        title: 'Nowruz - The Persian New Year',
        region: 'middleeast',
        category: 'tradition',
        readTime: '5 min',
        description: 'Celebrate Nowruz, the ancient Persian festival of spring that has been observed for over 3,000 years, welcoming renewal and hope.',
        thumbnail: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=600&h=400&fit=crop',
        baseStory: `For more than three thousand years, as winter releases its grip and the first green shoots push through the earth, people across Persia and beyond have celebrated Nowruz—the New Day.

Nowruz falls on the spring equinox, when day and night stand in perfect balance, symbolizing the eternal dance between light and darkness, with light emerging victorious. It is a time of renewal, forgiveness, and hope.

Preparations begin weeks in advance. Houses are cleaned from floor to ceiling—a ritual called "shaking the house"—to sweep away the old year's dust and make room for fresh beginnings. New clothes are purchased, and families prepare elaborate feasts.

At the heart of every celebration is the Haft-sin table, adorned with seven symbolic items all beginning with the letter "S" in Persian:

Sabzeh (wheat sprouts) for rebirth and renewal
Samanu (sweet pudding) for affluence and fertility
Senjed (dried fruit) for love
Sir (garlic) for medicine and health
Sib (apple) for beauty
Somāq (sumac) for the sunrise of a new day
Serkeh (vinegar) for age and patience

A mirror reflects the items, symbolizing reflection on the past year. Candles represent enlightenment, and a bowl of goldfish symbolizes life and the progress of time.

On the final Wednesday before Nowruz, Chaharshanbe Suri is celebrated. People leap over bonfires, chanting, "Give me your beautiful red color, and take back my sickly pallor!" It is a purification ritual, burning away misfortune.

At the exact moment of the equinox, families gather around the Haft-sin table, hands joined, as the New Year arrives. They exchange wishes for health, happiness, and prosperity. For the next thirteen days, they visit family and friends, reconciling old conflicts and strengthening bonds.

Nowruz reminds us that each year brings a chance to begin anew, to plant seeds of kindness, and to celebrate the miracle of spring's eternal return.`,
        scenes: [
            { caption: 'Persian families prepare for Nowruz, cleaning homes and buying new clothes.', imagePrompt: 'Persian family preparing for Nowruz, cleaning house, new clothes, spring preparations, Middle Eastern interior, festive atmosphere' },
            { caption: 'The beautiful Haft-sin table is arranged with seven symbolic items.', imagePrompt: 'Haft-sin table Nowruz, seven symbolic items, mirror candles goldfish, Persian new year display, colorful digital art' },
            { caption: 'People leap over bonfires during Chaharshanbe Suri.', imagePrompt: 'people jumping over bonfire, Chaharshanbe Suri, Persian fire festival, night celebration, vibrant energy, digital art' },
            { caption: 'Families gather as the spring equinox arrives, marking the New Year.', imagePrompt: 'Persian family gathered, Nowruz moment, holding hands, Haft-sin table, candles, emotional celebration, digital illustration' },
            { caption: 'Celebrations continue with visits to family, sharing sweets and joy.', imagePrompt: 'Persian family gathering, visiting relatives, sharing sweets tea, Nowruz celebration, warm spring day, Middle Eastern art' }
        ]
    },
    // AMERICAS
    {
        id: 'quetzalcoatl',
        title: 'Quetzalcoatl - The Feathered Serpent',
        region: 'americas',
        category: 'mythology',
        readTime: '6 min',
        description: 'Discover the Aztec god Quetzalcoatl, the feathered serpent who brought wisdom, art, and the precious gift of maize to humanity.',
        thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&h=400&fit=crop',
        baseStory: `Before the sun rose over the pyramids of the Aztec Empire, before humanity walked the earth, the gods gathered to create the world. Among them was Quetzalcoatl—the Feathered Serpent—whose shimmering plumes rivaled the rainbow and whose wisdom surpassed all others.

Quetzalcoatl was unlike the other gods. Where they demanded blood and sacrifice, he asked only for butterflies, flowers, and songs. He was the god of wind, air, and learning—the lord of the morning star who brought dawn to the world.

In the age when the gods were creating humanity, a great debate arose: What would the new creatures eat? The world was harsh, and food was scarce. Quetzalcoatl descended to the underworld, the realm of the dead ruled by the lord Mictlantecuhtli, to find the secret of sustenance.

In the land of shadows, he discovered the bones of ancient beings bought from previous worlds. He gathered these bones, fighting through traps and trials set by the Lord of Death. He carried them to the goddess Cihuacóatl, who ground them into powder. The gods mixed the bone-meal with their own divine blood, and from this mixture, the first humans were born.

But humans still needed food. Quetzalcoatl observed red ants carrying kernels of corn from inside a mountain called Tonacatepetl—the Mountain of Sustenance. Transforming himself into a black ant, he followed them deep inside and retrieved the precious maize.

He gave this gift to humanity along with the calendar, writing, the arts, and the morning star itself. Under his guidance, the Toltec civilization flourished. He taught them to build temples that touched the sky, to read the stars, and to craft magnificent works of art.

When darker times came, Quetzalcoatl was tricked into bringing shame upon himself. Heartbroken, he departed across the Eastern Sea on a raft of serpents, promising to return one day. Every morning, when the first light breaks the horizon, it is said to be the Feathered Serpent—still watching over the people he once led from the dawn star's light.`,
        scenes: [
            { caption: 'Quetzalcoatl, the magnificent Feathered Serpent, shimmers with divine light.', imagePrompt: 'Quetzalcoatl feathered serpent, rainbow plumes, divine light, Aztec god, majestic mythological creature, fantasy art' },
            { caption: 'The god descends to the underworld to retrieve the bones of creation.', imagePrompt: 'Quetzalcoatl underworld, retrieving bones, Mictlan dark realm, skulls, Aztec mythology, dramatic fantasy art' },
            { caption: 'Transformed into a black ant, Quetzalcoatl steals maize from the sacred mountain.', imagePrompt: 'black ant inside mountain, golden maize corn, magical transformation, Aztec mythology, fantasy illustration' },
            { caption: 'Quetzalcoatl teaches the Toltec people arts, writing, and astronomy.', imagePrompt: 'Quetzalcoatl teaching humans, Toltec civilization, pyramid temple, scrolls, stars, Mesoamerican art style' },
            { caption: 'The god departs across the Eastern Sea, promising to return.', imagePrompt: 'Quetzalcoatl departing on serpent raft, sunrise over sea, emotional farewell, Aztec mythology, epic digital art' }
        ]
    },
    {
        id: 'dia-de-los-muertos',
        title: 'Día de los Muertos',
        region: 'americas',
        category: 'tradition',
        readTime: '5 min',
        description: 'Experience the vibrant Mexican tradition of Day of the Dead, where families honor their ancestors with joy, color, and celebration.',
        thumbnail: 'https://images.unsplash.com/photo-1509721434272-b79147e0e708?w=600&h=400&fit=crop',
        baseStory: `In Mexico, when autumn chill touches the air and marigolds bloom in fields of orange and gold, a magical time approaches. Día de los Muertos—the Day of the Dead—is not a time of sorrow but a celebration of love that transcends death itself.

The tradition stretches back three thousand years to the Aztecs, who believed death was merely a continuation of life's journey. When Spanish conquistadors arrived with their Catholic practices, the ancient customs blended with All Saints' Day and All Souls' Day, creating a unique celebration honoring the beloved dead.

Beginning on November 1st, families gather to welcome the spirits of deceased children, los angelitos. On November 2nd, the spirits of adults join the celebration. But first, there is much preparation.

Families create ofrendas—elaborate altars in their homes adorned with photographs of the departed, their favorite foods, drinks, and personal treasures. Cempasúchil, the bright orange marigold, is everywhere—its vibrant color and pungent scent believed to guide spirits back to the world of the living.

Sugar skulls, calaveras de azúcar, bear the names of the dead, transforming mortality into sweetness. Pan de muerto, the bread of the dead, fills bakeries with its aroma of orange and anise.

As night falls, families journey to cemeteries—but not to mourn. They clean and decorate graves, surrounding them with candles, flowers, and offerings. Musicians play beloved songs. Families share stories of those who have passed, laughing at fond memories and crying tears of love rather than grief.

Children run between tombstones, their faces painted as calaveras—skulls transformed into works of art. Skeletal figures, catrinas and catrinas, dance in papier-mâché elegance, reminding everyone that death comes for all, great and small alike.

In the flickering candlelight, the boundary between worlds dissolves. For these precious hours, the dead and living reunite, and love proves stronger than death itself.

"They are not gone," the ancestors whisper, "for they live on in every heart that remembers."`,
        scenes: [
            { caption: 'Marigold fields glow orange as families prepare for Día de los Muertos.', imagePrompt: 'marigold field cempasuchil, Mexican landscape, golden orange flowers, Day of Dead preparation, vibrant digital art' },
            { caption: 'A family creates a beautiful ofrenda altar with photos and offerings.', imagePrompt: 'ofrenda altar, family photos, candles marigolds, sugar skulls, pan de muerto, Mexican home, colorful digital art' },
            { caption: 'The cemetery comes alive with candles, music, and celebration.', imagePrompt: 'Mexican cemetery night, candles flowers decorations, families gathering, Dia de los Muertos, warm glowing atmosphere, digital art' },
            { caption: 'Children with painted skull faces dance among the gravestones.', imagePrompt: 'children calavera face paint, dancing cemetery, Dia de los Muertos celebration, joyful, colorful Mexican art' },
            { caption: 'Elegant Catrina figures preside over the celebration of life and death.', imagePrompt: 'La Catrina skeleton figures, elegant dress, Dia de los Muertos, marigolds, Mexican folk art style, vibrant digital illustration' }
        ]
    }
];

// ============================================
// APPLICATION STATE
// ============================================

let appState = {
    currentStory: null,
    currentMode: 'text',
    currentScene: 0,
    apiKey: localStorage.getItem('gemini_api_key') || '',
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    history: JSON.parse(localStorage.getItem('story_history') || '[]'),
    filters: {
        category: 'all',
        region: 'all'
    },
    speech: null,
    isSpeaking: false
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderStories();
    setupEventListeners();
    updateApiStatus();
});

// ============================================
// PARTICLES BACKGROUND
// ============================================

function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        container.appendChild(particle);
    }
}

// ============================================
// STORY RENDERING
// ============================================

function renderStories() {
    const grid = document.getElementById('storiesGrid');
    const filteredStories = storyDatabase.filter(story => {
        const categoryMatch = appState.filters.category === 'all' || story.category === appState.filters.category;
        const regionMatch = appState.filters.region === 'all' || story.region === appState.filters.region;
        return categoryMatch && regionMatch;
    });
    
    grid.innerHTML = filteredStories.map(story => `
        <article class="story-card" data-id="${story.id}">
            <img src="${story.thumbnail}" alt="${story.title}" class="story-card-image" loading="lazy">
            <div class="story-card-content">
                <div class="story-card-badges">
                    <span class="badge region">${getRegionLabel(story.region)}</span>
                    <span class="badge category">${getCategoryLabel(story.category)}</span>
                </div>
                <h3 class="story-card-title">${story.title}</h3>
                <p class="story-card-desc">${story.description}</p>
                <div class="story-card-footer">
                    <span class="read-time">🕐 ${story.readTime}</span>
                    <button class="story-card-btn">Explore Story</button>
                </div>
            </div>
        </article>
    `).join('');
    
    // Add click listeners to story cards
    document.querySelectorAll('.story-card').forEach(card => {
        card.addEventListener('click', () => openStory(card.dataset.id));
    });
}

function getRegionLabel(region) {
    const labels = {
        india: '🇮🇳 India',
        japan: '🇯🇵 Japan',
        africa: '🌍 Africa',
        europe: '🇪🇺 Europe',
        middleeast: '🕌 Middle East',
        americas: '🌎 Americas'
    };
    return labels[region] || region;
}

function getCategoryLabel(category) {
    const labels = {
        folktale: '🧚 Folk Tale',
        history: '📜 History',
        tradition: '🎎 Tradition',
        mythology: '⚡ Mythology'
    };
    return labels[category] || category;
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Filter pills
    document.querySelectorAll('.filter-pill[data-category]').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill[data-category]').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            appState.filters.category = pill.dataset.category;
            renderStories();
        });
    });
    
    document.querySelectorAll('.filter-pill[data-region]').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill[data-region]').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            appState.filters.region = pill.dataset.region;
            renderStories();
        });
    });
    
    // Hero mode cards
    document.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            appState.currentMode = card.dataset.mode;
        });
    });
    
    // Settings modal
    document.getElementById('settingsBtn').addEventListener('click', () => {
        document.getElementById('settingsModal').classList.add('active');
        document.getElementById('apiKeyInput').value = appState.apiKey;
    });
    
    document.getElementById('closeSettings').addEventListener('click', () => {
        document.getElementById('settingsModal').classList.remove('active');
    });
    
    document.getElementById('saveApiKey').addEventListener('click', saveApiKey);
    document.getElementById('clearApiKey').addEventListener('click', clearApiKey);
    
    // Story modal
    document.getElementById('closeModal').addEventListener('click', closeStoryModal);
    document.querySelector('#storyModal .modal-overlay').addEventListener('click', closeStoryModal);
    
    // Mode buttons in story viewer
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => switchStoryMode(btn.dataset.view));
    });
    
    // Story actions
    document.getElementById('regenerateBtn').addEventListener('click', regenerateStory);
    document.getElementById('favoriteBtn').addEventListener('click', toggleFavorite);
    
    // Audio controls
    document.getElementById('playPauseBtn').addEventListener('click', toggleAudio);
    document.getElementById('audioSpeed').addEventListener('input', (e) => {
        const speed = parseFloat(e.target.value);
        document.querySelector('.speed-label').textContent = `${speed}x`;
        if (appState.speech) {
            appState.speech.rate = speed;
        }
    });
    
    // Visual navigation
    document.getElementById('prevScene').addEventListener('click', prevScene);
    document.getElementById('nextScene').addEventListener('click', nextScene);
}

// ============================================
// STORY VIEWER
// ============================================

async function openStory(storyId) {
    const story = storyDatabase.find(s => s.id === storyId);
    if (!story) return;
    
    appState.currentStory = story;
    appState.currentScene = 0;
    
    // Update modal content
    document.getElementById('storyTitle').textContent = story.title;
    document.getElementById('storyRegion').textContent = getRegionLabel(story.region);
    document.getElementById('storyCategory').textContent = getCategoryLabel(story.category);
    
    // Add to history
    addToHistory(story);
    
    // Show modal
    document.getElementById('storyModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Load story content
    await loadStoryContent();
}

async function loadStoryContent() {
    const story = appState.currentStory;
    if (!story) return;
    
    showLoading(true);
    
    try {
        let storyText;
        
        if (appState.apiKey) {
            // Use Gemini API for AI-generated content
            storyText = await generateAIStory(story);
        } else {
            // Use base story
            storyText = story.baseStory;
        }
        
        // Update text mode
        document.getElementById('storyText').innerHTML = formatStoryText(storyText);
        document.getElementById('audioText').textContent = storyText;
        
        // Update visual mode
        updateVisualMode();
        
        // Set initial mode
        switchStoryMode(appState.currentMode);
        
    } catch (error) {
        console.error('Error loading story:', error);
        document.getElementById('storyText').innerHTML = formatStoryText(story.baseStory);
        showToast('Using offline story (API error)', 'error');
    }
    
    showLoading(false);
}

function formatStoryText(text) {
    // Add styling to first letter of paragraphs
    const paragraphs = text.split('\n\n');
    return paragraphs.map((p, i) => {
        if (i === 0) {
            return `<p><span class="highlight">${p.charAt(0)}</span>${p.slice(1)}</p>`;
        }
        return `<p>${p}</p>`;
    }).join('');
}

function switchStoryMode(mode) {
    appState.currentMode = mode;
    
    // Update mode buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === mode);
    });
    
    // Update mode views
    document.querySelectorAll('.story-mode').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(`${mode}Mode`).classList.add('active');
    
    // Stop audio if switching away from audio mode
    if (mode !== 'audio' && appState.isSpeaking) {
        stopAudio();
    }
}

function closeStoryModal() {
    document.getElementById('storyModal').classList.remove('active');
    document.body.style.overflow = '';
    stopAudio();
    appState.currentStory = null;
}

function showLoading(show) {
    document.getElementById('loadingState').classList.toggle('active', show);
}

// ============================================
// AI GENERATION
// ============================================

async function generateAIStory(story) {
    const prompt = `You are a master storyteller. Retell the following cultural story in an engaging, immersive way. 
    
Story: ${story.title}
Region: ${story.region}
Category: ${story.category}

Original story summary:
${story.baseStory.substring(0, 500)}...

Instructions:
- Write in a rich, descriptive narrative style
- Include sensory details and vivid imagery
- Maintain cultural authenticity
- Keep the core message and moral intact
- Write approximately 400-600 words
- Use paragraphs to structure the narrative

Retell this story:`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${appState.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                temperature: 0.8,
                maxOutputTokens: 1024
            }
        })
    });
    
    if (!response.ok) {
        throw new Error('API request failed');
    }
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

async function regenerateStory() {
    if (!appState.currentStory) return;
    
    if (!appState.apiKey) {
        showToast('Add an API key to regenerate stories with AI', 'error');
        return;
    }
    
    await loadStoryContent();
    showToast('Story retold with a fresh perspective!', 'success');
}

// ============================================
// AUDIO CONTROLS
// ============================================

function toggleAudio() {
    if (appState.isSpeaking) {
        stopAudio();
    } else {
        playAudio();
    }
}

function playAudio() {
    const text = document.getElementById('audioText').textContent;
    if (!text) return;
    
    stopAudio();
    
    appState.speech = new SpeechSynthesisUtterance(text);
    appState.speech.rate = parseFloat(document.getElementById('audioSpeed').value);
    appState.speech.pitch = 1;
    
    // Try to get a good voice
    const voices = speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female')) ||
                          voices.find(v => v.lang.startsWith('en'));
    if (preferredVoice) {
        appState.speech.voice = preferredVoice;
    }
    
    appState.speech.onend = () => {
        appState.isSpeaking = false;
        updateAudioUI();
    };
    
    speechSynthesis.speak(appState.speech);
    appState.isSpeaking = true;
    updateAudioUI();
}

function stopAudio() {
    speechSynthesis.cancel();
    appState.isSpeaking = false;
    appState.speech = null;
    updateAudioUI();
}

function updateAudioUI() {
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');
    const visualizer = document.getElementById('audioVisualizer');
    
    if (appState.isSpeaking) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'inline';
        visualizer.classList.remove('paused');
    } else {
        playIcon.style.display = 'inline';
        pauseIcon.style.display = 'none';
        visualizer.classList.add('paused');
    }
}

// ============================================
// VISUAL MODE
// ============================================

function updateVisualMode() {
    const story = appState.currentStory;
    if (!story || !story.scenes) return;
    
    const scene = story.scenes[appState.currentScene];
    
    // Use a placeholder image for now (you can integrate with AI image generation)
    const placeholderImages = [
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&h=400&fit=crop',
        'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&h=400&fit=crop'
    ];
    
    document.getElementById('sceneImage').src = story.thumbnail || placeholderImages[appState.currentScene % placeholderImages.length];
    document.getElementById('sceneCaption').textContent = scene.caption;
    document.getElementById('sceneCounter').textContent = `${appState.currentScene + 1} / ${story.scenes.length}`;
    
    // Update navigation buttons
    document.getElementById('prevScene').disabled = appState.currentScene === 0;
    document.getElementById('nextScene').disabled = appState.currentScene === story.scenes.length - 1;
}

function prevScene() {
    if (appState.currentScene > 0) {
        appState.currentScene--;
        updateVisualMode();
    }
}

function nextScene() {
    const story = appState.currentStory;
    if (story && appState.currentScene < story.scenes.length - 1) {
        appState.currentScene++;
        updateVisualMode();
    }
}

// ============================================
// FAVORITES & HISTORY
// ============================================

function toggleFavorite() {
    const story = appState.currentStory;
    if (!story) return;
    
    const index = appState.favorites.indexOf(story.id);
    if (index === -1) {
        appState.favorites.push(story.id);
        showToast('Added to favorites! ❤️', 'success');
    } else {
        appState.favorites.splice(index, 1);
        showToast('Removed from favorites', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(appState.favorites));
    updateFavoriteButton();
}

function updateFavoriteButton() {
    const btn = document.getElementById('favoriteBtn');
    const story = appState.currentStory;
    if (!story) return;
    
    const isFavorite = appState.favorites.includes(story.id);
    btn.innerHTML = isFavorite ? '<span>💔</span> Unfavorite' : '<span>❤️</span> Favorite';
}

function addToHistory(story) {
    // Remove if already exists
    appState.history = appState.history.filter(id => id !== story.id);
    // Add to beginning
    appState.history.unshift(story.id);
    // Keep only last 20
    appState.history = appState.history.slice(0, 20);
    localStorage.setItem('story_history', JSON.stringify(appState.history));
}

// ============================================
// SETTINGS
// ============================================

function saveApiKey() {
    const key = document.getElementById('apiKeyInput').value.trim();
    appState.apiKey = key;
    localStorage.setItem('gemini_api_key', key);
    updateApiStatus();
    showToast('API key saved successfully!', 'success');
    document.getElementById('settingsModal').classList.remove('active');
}

function clearApiKey() {
    appState.apiKey = '';
    localStorage.removeItem('gemini_api_key');
    document.getElementById('apiKeyInput').value = '';
    updateApiStatus();
    showToast('API key cleared', 'success');
}

function updateApiStatus() {
    const status = document.getElementById('apiStatus');
    const hasKey = !!appState.apiKey;
    
    status.classList.toggle('connected', hasKey);
    status.querySelector('.status-text').textContent = hasKey 
        ? 'AI Mode (Gemini Connected)' 
        : 'Demo Mode (No API Key)';
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚠'}</span> ${message}`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// INITIALIZE SPEECH SYNTHESIS VOICES
// ============================================

if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.onvoiceschanged = () => {
        // Voices are now loaded
    };
}
