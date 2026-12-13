(function (root) {
  'use strict';

  const DREAM_SYMBOLS = [
    // ===================== A =====================
    {
      id: 'abandoned',
      name: 'Abandoned / Being Left Behind',
      letter: 'A',
      category: 'Actions & Events',
      quickMeaning: 'Dreaming of being abandoned often reflects a quiet fear of losing support or feeling unseen in waking life.',
      ifScared: 'If you felt panicked or lost, your mind may be processing recent rejection, loneliness, or a change where you feel unsupported.',
      ifCalm: 'If you felt peaceful alone, the dream can signal growing independence and readiness to release an old attachment.',
      jungian: 'From a Jungian view, abandonment marks the moment the ego steps away from familiar collective habits to begin individuation. The empty space around you invites your inner self to build its own strength rather than leaning only on outer approval.',
      freudian: 'Freud linked dreams of being left behind to early childhood fears of separation from caregivers. Current adult stress—such as distance in a relationship or a shift at work—can reawaken that old emotional memory.',
      cultural: {
        trinidad: 'In Trinidad and Tobago dream talk, being left alone in a place can warn you to check who you trust and lean on close family or spiritual grounding.',
        otherCulture: 'Japanese Tradition',
        otherMeaning: 'Japanese folk reflection often views solitary dreams as a nudge to restore harmony with community ties and honor quiet self-reliance.'
      },
      questions: [
        'Where in my waking life do I feel unsupported or left out right now?',
        'Am I holding back my real needs to avoid pushing someone away?',
        'What part of me actually wants more space and independence?'
      ],
      related: ['Abyss', 'Barefoot', 'Darkness'],
      myMeaning: ''
    },
    {
      id: 'abyss',
      name: 'Abyss / Deep Pit',
      letter: 'A',
      category: 'Places & Spaces',
      quickMeaning: 'A deep pit or abyss points to standing at the edge of the unknown or facing a problem that feels bottomless.',
      ifScared: 'Dread at the edge suggests overwhelm, burnout, or fear of making a big decision whose outcome you cannot predict.',
      ifCalm: 'Looking calmly into the depths shows courage to explore your deeper feelings without rushing to cover them up.',
      jungian: 'Jung saw the abyss as a classic image of the deep unconscious—mysterious, dark, and full of hidden potential. Standing at its rim asks you to respect what you do not yet understand instead of pretending everything is under control.',
      freudian: 'In Freudian thought, falling toward a dark void can express repressed anxiety about losing control over strong impulses or life duties. It often surfaces when willpower is stretched thin.',
      cultural: {
        trinidad: 'In Caribbean folk belief, dreaming of a deep hole or ravine is often read as a caution against hidden traps, debt, or hasty choices.',
        otherCulture: 'Norse Tradition',
        otherMeaning: 'In Norse myth, the great void Ginnungagap was not just emptiness—it was the fertile gap where new worlds sparked into life.'
      },
      questions: [
        'What major unknown am I hesitating to step toward right now?',
        'What feels bottomless or draining in my current routine?',
        'What small, solid step would make me feel grounded again?'
      ],
      related: ['Cave', 'Darkness', 'Climbing'],
      myMeaning: ''
    },
    {
      id: 'accident',
      name: 'Accident / Crash',
      letter: 'A',
      category: 'Actions & Events',
      quickMeaning: 'A sudden crash or accident signals that your pace, plans, or emotions are colliding and asking you to slow down.',
      ifScared: 'Fear during impact points to acute stress, feeling out of control, or worry that a risky choice might backfire.',
      ifCalm: 'Staying oddly calm through an accident hints that part of you already accepts a sudden change and knows you can adapt.',
      jungian: 'Jungian psychology views a dream crash as a dramatic course correction from the psyche. When conscious ambition pushes too hard in one direction, the unconscious stages a sudden stop to restore balance.',
      freudian: 'Freud might interpret an accident as an inner conflict between what you feel pressured to do and what you secretly wish to avoid. Self-sabotage or guilt can also dress up as a mishap.',
      cultural: {
        trinidad: 'In Trinidad and Caribbean dream lore, dreaming of a crash is commonly taken as a spiritual warning to slow down, pray, and stay alert on the road or in business.',
        otherCulture: 'Chinese Folk Lore',
        otherMeaning: 'Traditional Chinese dream interpretation often treats surviving a mishap as clearing bad luck before a smoother stretch ahead.'
      },
      questions: [
        'Where am I rushing or forcing an outcome without checking the brakes?',
        'What two responsibilities or values feel like they are about to collide?',
        'If I slowed down this week, what could I prevent?'
      ],
      related: ['Car', 'Chase', 'Clock'],
      myMeaning: ''
    },
    {
      id: 'airplane',
      name: 'Airplane / Flight',
      letter: 'A',
      category: 'Objects & Symbols',
      quickMeaning: 'An airplane represents big goals, rising above everyday worries, or a major life transition already in motion.',
      ifScared: 'Turbulence or fear of boarding points to anxiety about high expectations, travel, or trusting someone else at the controls.',
      ifCalm: 'Smooth flight shows confidence, fresh perspective, and excitement about where your plans are taking you.',
      jungian: 'Rising into the air symbolizes lifting consciousness above daily routine to see the whole pattern of your life. Yet Jung warned that flying too high without landing can mean detaching from practical reality.',
      freudian: 'Freud associated flying dreams with excitement, desire for freedom from limits, and rising emotional or physical energy. Trouble taking off often mirrors frustration over stalled ambitions.',
      cultural: {
        trinidad: 'In Trinidadian dream tradition, planes and ships often symbolize news from abroad, migration hopes, or a sudden shift in status.',
        otherCulture: 'Indigenous Americas',
        otherMeaning: 'Many Indigenous traditions link high flight with eagle-like vision—seeing far ahead so you can guide your steps wisely on the ground.'
      },
      questions: [
        'What big plan or personal leap feels like it is taking off—or stuck on the runway?',
        'Do I feel like the pilot of my choices right now, or just a passenger?',
        'What do I notice when I look at my situation from a higher view?'
      ],
      related: ['Balloon', 'Clouds', 'Car'],
      myMeaning: ''
    },
    {
      id: 'alligator',
      name: 'Alligator / Crocodile',
      letter: 'A',
      category: 'Animals',
      quickMeaning: 'An alligator or caiman highlights hidden danger, silent instincts, or someone watching quietly beneath the surface.',
      ifScared: 'Fear around the reptile suggests sensing deception, unspoken hostility, or a threat you have been trying to ignore.',
      ifCalm: 'Feeling steady near an alligator points to sharp intuition, patience, and comfort with your own fierce protective strength.',
      jungian: 'For Jung, ancient reptiles represent the oldest, most instinctive layer of the psyche lurking under calm water. Meeting one asks you to respect raw survival wisdom without letting primal fear take over.',
      freudian: 'From a Freudian angle, a sudden snap from beneath the surface mirrors repressed anger or primitive drives breaking through polite behavior.',
      cultural: {
        trinidad: 'In Trinidad, where caimans live in swamps and rivers, dreaming of an alligator often warns of deceptive people, hidden gossip, or needing calm street smarts near risky deals.',
        otherCulture: 'Ancient Egyptian',
        otherMeaning: 'Ancient Egyptians revered the crocodile god Sobek as both a fierce danger and a guardian of fertility, strength, and royal protection.'
      },
      questions: [
        'What tension is sitting quietly beneath a calm surface in my life?',
        'Is there a person or situation around me that calls for sharper boundaries?',
        'How can I use patience instead of reacting impulsively?'
      ],
      related: ['Abyss', 'Bear', 'Dragon'],
      myMeaning: ''
    },
    {
      id: 'altar',
      name: 'Altar',
      letter: 'A',
      category: 'Mind & Spirit',
      quickMeaning: 'An altar reflects devotion, a sacred commitment, or something you are ready to honor—or give up—for your next chapter.',
      ifScared: 'Unease at an altar can signal feeling pressured into a promise, guilt over neglected values, or fear of sacrifice.',
      ifCalm: 'Peace at an altar points to spiritual grounding, clarity about what truly matters, and inner alignment.',
      jungian: 'Jung viewed sacred spaces like altars as symbols of the Self—the quiet center where ego meets deeper meaning. Whatever rests on the altar shows what your psyche considers precious right now.',
      freudian: 'Freud read religious rituals and altars through the lens of conscience, duty, and internalized family rules—asking whether your commitments come from love or obligation.',
      cultural: {
        trinidad: 'In Trinidad’s rich spiritual traditions—from Orisha shrines to Catholic and Hindu altars—dreaming of an altar signals ancestral presence, thanksgiving, or a call to clean up your spiritual space.',
        otherCulture: 'Mexican / Mesoamerican',
        otherMeaning: 'In Mexican tradition, an ofrenda altar bridges memory and love, keeping ancestors honored and present in daily life.'
      },
      questions: [
        'What am I devoting most of my time and energy to right now?',
        'What old habit or burden am I ready to lay down and release?',
        'Where do I feel most spiritually or morally grounded?'
      ],
      related: ['Angel', 'Candle', 'Church'],
      myMeaning: ''
    },
    {
      id: 'anchor',
      name: 'Anchor',
      letter: 'A',
      category: 'Objects & Symbols',
      quickMeaning: 'An anchor symbolizes stability, loyalty, and whatever keeps you steady when emotions run high.',
      ifScared: 'If the anchor felt too heavy or trapped you, a routine, debt, or relationship may be holding you back from moving forward.',
      ifCalm: 'Dropping or holding an anchor calmly reflects security, reliable support, and confidence in your home base.',
      jungian: 'Psychologically, an anchor ties conscious awareness to solid ground so you are not swept away by shifting moods. Yet it also asks whether safety has turned into stagnation.',
      freudian: 'In Freudian terms, a heavy anchor can reflect attachment to familiar comforts or security figures that both protect and restrict adult independence.',
      cultural: {
        trinidad: 'As an island nation shaped by sea trade and fishing, Trinidadian lore sees an anchor as steady livelihood, safe return home, or holding firm through rough weather.',
        otherCulture: 'Early Mediterranean / Christian',
        otherMeaning: 'Ancient sailors and early Mediterranean communities used the anchor as an emblem of steadfast hope in storms.'
      },
      questions: [
        'What people or habits keep me steady during stressful weeks?',
        'Is something meant to keep me safe actually weighing me down?',
        'Is it time to drop anchor and rest, or pull anchor and set sail?'
      ],
      related: ['Beach', 'Boat', 'Chains'],
      myMeaning: ''
    },
    {
      id: 'angel',
      name: 'Angel',
      letter: 'A',
      category: 'Mind & Spirit',
      quickMeaning: 'An angel in a dream often embodies protection, guidance, hope, or a sudden message of comfort.',
      ifScared: 'Feeling intimidated by an angel can point to fear of moral judgment or shock at a truth you are finally ready to hear.',
      ifCalm: 'Warmth or awe in an angel’s presence signals reassurance, healing, and trust that you are not walking alone.',
      jungian: 'Jung saw angels as messengers of the Self—symbols of higher intuition breaking into awareness with clarity you could not reason out alone.',
      freudian: 'Freud often interpreted heavenly protectors as idealized echoes of comforting parental care or the voice of conscience offering mercy.',
      cultural: {
        trinidad: 'In Trinidad and Caribbean households, seeing an angel is widely welcomed as a blessing of protection, answered prayer, or a loving sign connected to departed kin.',
        otherCulture: 'Islamic Tradition',
        otherMeaning: 'In Islamic dream interpretation, angels are pure bearers of truthful guidance, peace, and spiritual reminders.'
      },
      questions: [
        'What quiet message or inner nudge have I been sensing lately?',
        'Where in my life do I most need comfort or protection right now?',
        'How can I become a steadier source of kindness for myself or others?'
      ],
      related: ['Altar', 'Clouds', 'Church'],
      myMeaning: ''
    },
    {
      id: 'ants',
      name: 'Ants',
      letter: 'A',
      category: 'Animals',
      quickMeaning: 'Ants point to steady daily effort, small tasks piling up, or tiny irritations you have brushed aside.',
      ifScared: 'Ants crawling on you or swarming in fear suggests burnout from endless small chores or feeling picked at by nagging worries.',
      ifCalm: 'Watching ants work neatly in a line points to patience, teamwork, and real progress built one small step at a time.',
      jungian: 'Jung noticed that swarming insects symbolize autonomous little thoughts or complexes buzzing below conscious focus. Organized ants show disciplined instinct; biting ants warn of ignored minor frustrations.',
      freudian: 'Freud might read crawling sensations as nervous tension or restless guilt over unfinished duties pressing for attention.',
      cultural: {
        trinidad: 'In Caribbean folk wisdom, dreaming of ants—especially red or stinging ants—often warns of petty gossip, household quarrels, or small expenses nibbling away at savings.',
        otherCulture: 'West African Proverbs',
        otherMeaning: 'Many West African traditions honor ants for unity and persistence, teaching that even tiny beings build great mounds together.'
      },
      questions: [
        'What small daily tasks or minor worries are quietly piling up on me?',
        'Am I giving too much energy to petty frustrations instead of the bigger goal?',
        'Where would slow, steady teamwork help right now?'
      ],
      related: ['Bees', 'Dirt / Mud', 'Dust'],
      myMeaning: ''
    },
    {
      id: 'apple',
      name: 'Apple',
      letter: 'A',
      category: 'Food & Harvest',
      quickMeaning: 'An apple stands for health, temptation, fresh knowledge, or the sweet rewards of patience.',
      ifScared: 'A bruised, sour, or forbidden apple signals mistrust, guilt around a desire, or spotting a flaw in something that looked appealing.',
      ifCalm: 'A crisp, ripe apple suggests vitality, clear learning, and simple satisfaction in daily life.',
      jungian: 'In Jungian symbolism, round fruit like the apple represents wholeness and grounded wisdom earned through real experience—even when that knowledge shakes up naive comfort.',
      freudian: 'Freud famously linked ripe fruit to sensual desire, curiosity, and the tension between natural appetite and social rules.',
      cultural: {
        trinidad: 'In Trinidad, apples are tied to holiday seasons, treats from abroad, or special gifts—often signaling unexpected sweetness or a tempting offer to inspect carefully.',
        otherCulture: 'Celtic Tradition',
        otherMeaning: 'In Celtic myth, the apple tree was sacred to Avalon, symbolizing healing, youthfulness, and spiritual wisdom.'
      },
      questions: [
        'What appealing opportunity am I weighing right now—is it wholesome at the core?',
        'Am I feeling guilty about wanting something good for myself?',
        'What simple habit would nourish my health this week?'
      ],
      related: ['Banana', 'Cake', 'Butterfly'],
      myMeaning: ''
    },
    {
      id: 'arguments',
      name: 'Arguments / Fighting with Words',
      letter: 'A',
      category: 'Actions & Events',
      quickMeaning: 'A dream argument reveals unspoken tension, an inner debate, or words you have been swallowing in waking life.',
      ifScared: 'Feeling trapped or hurt in a fight points to fear of conflict, resentment, or feeling unheard by someone close.',
      ifCalm: 'Speaking firmly without losing your temper shows growing self-respect and readiness to set clear boundaries.',
      jungian: 'Often the person you argue with in a dream represents an opposing part of your own psyche—such as logic clashing with emotion, or duty fighting freedom.',
      freudian: 'Freud saw dream arguments as safe rehearsals where suppressed anger or hurt feelings vent without risking real-world fallout.',
      cultural: {
        trinidad: 'In Caribbean dream lore, dreaming of a loud row is sometimes flipped ("dreams go by contraries") into a sign to keep a cool tongue so peace holds in real life.',
        otherCulture: 'Greek Classical',
        otherMeaning: 'Ancient Greek thinkers saw inner debate dreams as the soul testing two paths before making a moral choice.'
      },
      questions: [
        'What truth have I been holding back to keep the peace?',
        'What two voices inside my own head are disagreeing right now?',
        'How can I say what I mean clearly and respectfully?'
      ],
      related: ['Chase', 'Crying', 'Door'],
      myMeaning: ''
    },
    {
      id: 'arrest',
      name: 'Arrest / Being Detained',
      letter: 'A',
      category: 'Actions & Events',
      quickMeaning: 'Being arrested in a dream points to guilt, fear of judgment, or feeling boxed in by strict rules.',
      ifScared: 'Panic over handcuffs or capture signals heavy self-criticism, deadline pressure, or fear of being exposed for a mistake.',
      ifCalm: 'Accepting the stop calmly can reflect relief at finally facing accountability or slowing down a reckless pattern.',
      jungian: 'In Jungian terms, the dream officer acts as an inner authority checking an attitude that has gone too far, asking you to pause and bring your behavior back into integrity.',
      freudian: 'Freud tied arrest dreams directly to the superego—your internalized critic punishing you for secret wishes or perceived rule-breaking.',
      cultural: {
        trinidad: 'In Trinidad folk interpretation, dreaming of police or arrest is a warning to stay clear of shady company, watch paperwork, and avoid unnecessary trouble.',
        otherCulture: 'Western Civic Lore',
        otherMeaning: 'Across modern urban folklore, arrest dreams surge when people feel trapped in rigid jobs, debt, or social expectations.'
      },
      questions: [
        'Where am I judging myself too harshly—or dodging a responsibility?',
        'What rule or expectation makes me feel handcuffed right now?',
        'What honest step would clear my conscience?'
      ],
      related: ['Cages', 'Chains', 'Chase'],
      myMeaning: ''
    },
    {
      id: 'ashes',
      name: 'Ashes',
      letter: 'A',
      category: 'Nature & Elements',
      quickMeaning: 'Ashes represent the end of an intense chapter, grief over what burned out, and fertile ground for starting over.',
      ifScared: 'Choking on or fearing ashes suggests exhaustion, regret, or feeling that past effort left nothing behind.',
      ifCalm: 'Looking peacefully at cool ashes brings quiet closure and readiness to plant something new.',
      jungian: 'In alchemy, which Jung studied deeply, ash (cinis) is what remains after fire burns away illusion—humble, purified material ready for rebirth.',
      freudian: 'Freud connected ashes with loss, extinguished passion, and mourning something you once cared deeply about.',
      cultural: {
        trinidad: 'In Trinidad’s Ash Wednesday and Hindu cremation rites, ashes symbolize humility, letting go of the temporary, and spiritual renewal.',
        otherCulture: 'Greek / Phoenix Myth',
        otherMeaning: 'Classical myth treats ashes not as total defeat, but as the exact cradle from which the phoenix rises renewed.'
      },
      questions: [
        'What chapter or project in my life has finished burning out?',
        'Am I still poking at old embers instead of accepting closure?',
        'What fresh seed can grow from the lessons I learned?'
      ],
      related: ['Candle', 'Death', 'Dust'],
      myMeaning: ''
    },
    {
      id: 'attic',
      name: 'Attic',
      letter: 'A',
      category: 'Places & Spaces',
      quickMeaning: 'An attic stands for stored memories, forgotten talents, and ideas tucked away at the back of your mind.',
      ifScared: 'A dark, dusty, or creepy attic suggests avoiding old family memories or thoughts you have locked out of sight.',
      ifCalm: 'Exploring a bright or intriguing attic points to rediscovering past wisdom, creativity, and perspective.',
      jungian: 'If a house is the whole psyche, Jungians see the attic as the upper mind—memory, intellect, and inherited family history stored above daily consciousness.',
      freudian: 'Freud linked upper rooms and storage spaces to hidden childhood recollections and guarded family secrets waiting to be sorted.',
      cultural: {
        trinidad: 'Since many Caribbean homes use lofts or zinc rafters rather than cold attics, dreaming of high rafters or storage rooms still points to old family keepsakes and hidden truths overhead.',
        otherCulture: 'European House Lore',
        otherMeaning: 'European folk tradition views the attic as the realm of ancestry, heirlooms, and revisiting who you were long ago.'
      },
      questions: [
        'What old memory, skill, or dream have I put away in storage?',
        'What clutter in my thinking needs sorting and clearing out?',
        'How is my family past shaping a choice I face today?'
      ],
      related: ['Basement', 'Childhood Home', 'Dust'],
      myMeaning: ''
    },

    // ===================== B =====================
    {
      id: 'baby',
      name: 'Baby',
      letter: 'B',
      category: 'People & Body',
      quickMeaning: 'A baby symbolizes a brand-new beginning, vulnerability, or a fresh project or part of yourself needing gentle care.',
      ifScared: 'Forgetting, dropping, or worrying over a crying baby reflects fear of neglecting a new responsibility or feeling unprepared.',
      ifCalm: 'Holding a peaceful baby brings warmth, innocence, creative renewal, and deep pride in something new growing in your life.',
      jungian: 'Jung saw the Divine Child archetype as a sign of future potential—a fresh, undivided spark of the Self asking for protection while it matures.',
      freudian: 'Freud connected baby dreams to wishes for renewal, family longing, or tender parts of your own inner child seeking comfort.',
      cultural: {
        trinidad: 'In Trinidad and Caribbean dream lore, dreaming of a healthy baby often signals good news, a fresh blessing, or something new about to be born in work or family—while an unwell baby asks for extra care around your plans.',
        otherCulture: 'Yoruba / West African',
        otherMeaning: 'In Yoruba tradition, a child signifies continuity, ancestral blessing, and precious destiny that the whole community helps nurture.'
      },
      questions: [
        'What new idea, role, or phase of my life is still young and fragile right now?',
        'Where do I need to be gentler and more patient with myself?',
        'Have I been neglecting something small that really needs my daily care?'
      ],
      related: ['Childhood Home', 'Barefoot', 'Bed'],
      myMeaning: ''
    },
    {
      id: 'backwards',
      name: 'Moving Backwards',
      letter: 'B',
      category: 'Actions & Events',
      quickMeaning: 'Walking or driving backwards hints at feeling like you are slipping into old habits or looking too much at the past.',
      ifScared: 'Panic while moving in reverse signals frustration over lost progress or fear that things are sliding out of hand.',
      ifCalm: 'Stepping back calmly can mean wisely retreating from a bad setup to rethink your angle before moving ahead.',
      jungian: 'In Jungian psychology, moving backward is called regression—not always failure, because stepping back can gather forgotten energy needed for the next leap forward.',
      freudian: 'Freud viewed backward motion as resistance against adult pressure or a longing to return to simpler, safer times.',
      cultural: {
        trinidad: 'In Caribbean folk sayings, going backwards in a dream reminds you not to let pride or past regrets pull you off your forward road.',
        otherCulture: 'Chinese Daoist Thought',
        otherMeaning: 'Daoist wisdom teaches that yielding or stepping back at the right moment preserves strength and avoids needless ruin.'
      },
      questions: [
        'Where do I feel like I am repeating an old pattern I thought I outgrew?',
        'Am I looking backward at a regret while trying to steer forward?',
        'Would taking one deliberate step back actually give me a better view?'
      ],
      related: ['Car', 'Barefoot', 'Crossroads'],
      myMeaning: ''
    },
    {
      id: 'bag',
      name: 'Bag / Heavy Luggage',
      letter: 'B',
      category: 'Objects & Symbols',
      quickMeaning: 'A bag or suitcase represents the emotional baggage, duties, or resources you carry with you every day.',
      ifScared: 'Losing your bag or struggling with heavy luggage points to overwhelm, feeling unprepared, or carrying worries that are not yours.',
      ifCalm: 'Packing neatly or carrying a light bag reflects readiness for change and knowing exactly what matters.',
      jungian: 'What you pack in a dream bag mirrors the traits and memories you bring into a new life stage. Dropping a heavy bag marks readiness to travel lighter.',
      freudian: 'Freud often linked closed bags and containers with private secrets, intimate life, and guarded emotions.',
      cultural: {
        trinidad: 'In Trinidadian dream talk, packed bags often tie to travel, migration, or shifting jobs—while a torn bag warns against money slipping away.',
        otherCulture: 'Celtic Traveler Lore',
        otherMeaning: 'Celtic storytelling treats a traveler’s pack as fate’s bundle—holding only the tools truly needed for the quest ahead.'
      },
      questions: [
        'What extra responsibility or grudge am I carrying that I could set down?',
        'Do I feel properly equipped for the transition ahead of me?',
        'What is inside the bag I keep guarding from others?'
      ],
      related: ['Airplane', 'Bank', 'Chains'],
      myMeaning: ''
    },
    {
      id: 'balloon',
      name: 'Balloon',
      letter: 'B',
      category: 'Objects & Symbols',
      quickMeaning: 'A balloon captures light hopes, fragile expectations, or tension inflated so tight it feels close to popping.',
      ifScared: 'A popping balloon or floating away out of control mirrors sudden disappointment or fears about losing grip on reality.',
      ifCalm: 'Watching bright balloons drift upward suggests joy, celebration, and letting minor worries float away.',
      jungian: 'A soaring balloon reflects uplifting imagination, though Jung cautioned against inflation—getting swept up in grand ideas without staying grounded.',
      freudian: 'Freud associated swelling objects and sudden pops with bottled-up emotional pressure seeking harmless release.',
      cultural: {
        trinidad: 'At Carnival, birthdays, and fetes across Trinidad, balloons signal celebration, bright spirits, and community joy—unless one bursts and startles the mood.',
        otherCulture: 'East Asian Lanterns',
        otherMeaning: 'Similar to rising sky lanterns in East Asia, floating balloons symbolize sending wishes and prayers upward with hope.'
      },
      questions: [
        'What situation feels pumped up with pressure and close to popping?',
        'Are my current expectations grounded, or floating a bit too high?',
        'What simple celebration or lightness am I craving right now?'
      ],
      related: ['Airplane', 'Clouds', 'Clown'],
      myMeaning: ''
    },
    {
      id: 'banana',
      name: 'Banana / Fig',
      letter: 'B',
      category: 'Food & Harvest',
      quickMeaning: 'A banana represents simple nourishment, playful energy, and everyday abundance.',
      ifScared: 'Rotten, squashed, or slippery bananas warn of wasted effort, awkward slips, or ignoring an easy warning sign.',
      ifCalm: 'Fresh ripe bananas point to good health, steady energy, and sharing simple blessings with others.',
      jungian: 'Everyday fruit anchors dream symbolism in basic bodily vitality and gratitude for what sustains you day to day.',
      freudian: 'Freud notoriously viewed elongated fruit through the lens of sensual desire, vitality, and playful instincts.',
      cultural: {
        trinidad: 'In Trinidad & Tobago—where sweet small "figs" (bananas) and plantains grow in home yards—dreaming of healthy bunches stands for household plenty and grounded living.',
        otherCulture: 'Southeast Asian Lore',
        otherMeaning: 'In many Southeast Asian traditions, the banana plant is a symbol of resilience, generosity, and family prosperity because every part of it is useful.'
      },
      questions: [
        'Where am I overlooking a simple, healthy solution right in front of me?',
        'Is there a "slippery" detail I keep brushing past in a plan?',
        'How can I bring more warmth and playfulness into my week?'
      ],
      related: ['Apple', 'Cake', 'Beach'],
      myMeaning: ''
    },
    {
      id: 'bank',
      name: 'Bank / Money Vault',
      letter: 'B',
      category: 'Places & Spaces',
      quickMeaning: 'A bank reflects not just money, but your sense of self-worth, security, and emotional reserves.',
      ifScared: 'An empty account, locked vault, or robbery points to financial stress, burnout, or feeling emotionally drained.',
      ifCalm: 'Making a smooth deposit or withdrawal reflects confidence, good planning, and trust in your own value.',
      jungian: 'Psychologically, a bank holds stored energy. Dreaming of it asks how wisely you invest your time, attention, and vitality.',
      freudian: 'Freud famously linked money and vaults to control, security, self-esteem, and how freely or tightly you give love and trust.',
      cultural: {
        trinidad: 'In Trinidadian dream lore, banks and money dreams push people to check budgets, watch "sou-sou" or shared funds carefully, and avoid risky promises.',
        otherCulture: 'Chinese Prosperity Lore',
        otherMeaning: 'Traditional Chinese symbolism treats thriving banks and flowing wealth as signs of disciplined effort meeting good timing.'
      },
      questions: [
        'Where am I feeling emotionally or financially overdrawn right now?',
        'Am I investing my energy in places that actually give value back?',
        'Do I tie too much of my self-worth to external numbers?'
      ],
      related: ['Bag', 'Diamond', 'Clock'],
      myMeaning: ''
    },
    {
      id: 'barefoot',
      name: 'Barefoot',
      letter: 'B',
      category: 'People & Body',
      quickMeaning: 'Being barefoot shows raw honesty, vulnerability, or feeling exposed without your usual armor.',
      ifScared: 'Walking barefoot on sharp stones or dirty streets signals feeling unprotected, embarrassed, or unprepared for harsh demands.',
      ifCalm: 'Feeling warm grass, sand, or cool earth under bare feet signals freedom, authenticity, and deep grounding.',
      jungian: 'Without shoes—your social "persona" armor—you touch the earth directly. Jungians see this as meeting life truthfully as who you really are.',
      freudian: 'Freud read bare feet or missing clothes in public as anxiety over exposure, modesty, or dropping social pretenses.',
      cultural: {
        trinidad: 'Walking barefoot in yard or on Maracas sand feels natural in Trinidad, yet dreaming of being caught barefoot on rough town streets often warns against losing protection or readiness.',
        otherCulture: 'Hindu & Sacred Traditions',
        otherMeaning: 'Across Hindu and temple traditions, removing shoes means stepping onto sacred ground with humility and respect.'
      },
      questions: [
        'Where do I feel exposed or under-protected right now?',
        'What social mask or pressure would feel good to kick off?',
        'What actually makes me feel grounded in my own skin?'
      ],
      related: ['Beach', 'Dirt / Mud', 'Abandoned'],
      myMeaning: ''
    },
    {
      id: 'basement',
      name: 'Basement / Cellar',
      letter: 'B',
      category: 'Places & Spaces',
      quickMeaning: 'A basement represents what sits below the surface—hidden memories, raw instincts, and the foundations holding you up.',
      ifScared: 'Fear in a dark or flooded basement suggests buried grief, unspoken fear, or foundations that feel shaky.',
      ifCalm: 'Cleaning, lighting, or organizing a basement reflects courage to heal old roots and strengthen your base.',
      jungian: 'In Jung’s famous dream of a house, descending into the basement meant entering the personal and collective unconscious—the deep foundation beneath everyday identity.',
      freudian: 'Freud viewed basements as the home of repressed desires, taboo feelings, and forgotten childhood impressions.',
      cultural: {
        trinidad: 'In Caribbean homes—often raised on pillars or concrete downstairs spaces—going underneath the house in a dream points to hidden family matters or foundational truths.',
        otherCulture: 'European Depth Lore',
        otherMeaning: 'European folklore treats cellars as places where precious wine ages quietly in the dark alongside hidden secrets.'
      },
      questions: [
        'What feeling or memory have I pushed downstairs because it felt messy?',
        'Are the foundations of my health, rest, or relationships solid right now?',
        'What hidden strength might I find if I turn a light on down there?'
      ],
      related: ['Attic', 'Cave', 'Childhood Home'],
      myMeaning: ''
    },
    {
      id: 'bath',
      name: 'Bath / Shower',
      letter: 'B',
      category: 'Actions & Events',
      quickMeaning: 'Bathing in a dream points to emotional cleansing, washing off stress, and preparing for a clean slate.',
      ifScared: 'Murky water, broken taps, or being watched while bathing signals feeling judged or unable to shake off guilt and exhaustion.',
      ifCalm: 'Warm, clear water brings relief, self-care, forgiveness, and renewed clarity.',
      jungian: 'Water is a classic Jungian symbol of unconscious renewal; bathing represents washing away stale ego tension so inner life flows again.',
      freudian: 'Freud saw washing dreams as attempts to cleanse guilt, soothe anxiety, or restore bodily comfort after emotional strain.',
      cultural: {
        trinidad: 'In Trinidad spiritual traditions, "bush baths" and sea baths are famous for clearing heavy energy and bringing fresh luck and calm.',
        otherCulture: 'Japanese Onsen / Shinto',
        otherMeaning: 'In Shinto and Japanese culture, bathing (misogi) purifies both body and spirit before welcoming new blessings.'
      },
      questions: [
        'What heavy mood or leftover stress do I need to wash off today?',
        'Have I been giving myself enough quiet time to reset?',
        'What would a fresh start look like for me this week?'
      ],
      related: ['Beach', 'Drowning', 'Crying'],
      myMeaning: ''
    },
    {
      id: 'beach',
      name: 'Beach / Shoreline',
      letter: 'B',
      category: 'Places & Spaces',
      quickMeaning: 'The beach is the meeting place between solid logic (land) and deep emotion (the ocean).',
      ifScared: 'High crashing waves or rising tides signal emotional overwhelm threatening to sweep away your calm.',
      ifCalm: 'Gentle waves and warm sand reflect peaceful balance between daily responsibilities and your inner emotional world.',
      jungian: 'Jung saw the shoreline as the border between the conscious ego on dry land and the vast unconscious sea—a place of reflection and quiet transformation.',
      freudian: 'Freud linked peaceful seas and beaches with early feelings of safety, release from tension, and longing for rest.',
      cultural: {
        trinidad: 'In Trinidad & Tobago, the beach—from Maracas to Mayaro—is healing, family joy, and spiritual washing; rough waves warn to respect emotional currents.',
        otherCulture: 'Polynesian Navigation',
        otherMeaning: 'Polynesian tradition views the shore not as an edge, but as a gateway connecting islands, ancestors, and open horizons.'
      },
      questions: [
        'Do my emotions feel calm like low tide, or loud like rough surf today?',
        'Where do I need more balance between practical work and inner feeling?',
        'Am I standing safely on shore, or ready to wade deeper?'
      ],
      related: ['Drowning', 'Dolphin', 'Anchor'],
      myMeaning: ''
    },
    {
      id: 'bear',
      name: 'Bear',
      letter: 'B',
      category: 'Animals',
      quickMeaning: 'A bear embodies raw strength, fierce protection, or a need to retreat and rest before facing life again.',
      ifScared: 'Being chased or cornered by a bear signals confronting overwhelming anger, an intimidating person, or heavy stress.',
      ifCalm: 'Sharing space calmly with a bear highlights quiet confidence, protective boundaries, and grounded power.',
      jungian: 'To Jungians, the bear represents primal instinctual strength and sometimes the fierce protective mother archetype—dangerous only when provoked or ignored.',
      freudian: 'Freud might see a looming bear as an overpowering authority figure or strong aggressive feelings bottled up inside.',
      cultural: {
        trinidad: 'Since bears are not native to Trinidad, dreaming of one often reflects an outside force, big foreign challenge, or larger-than-life personality entering your path.',
        otherCulture: 'Indigenous North American',
        otherMeaning: 'Many Native American cultures revere the bear as a healer, medicine keeper, and teacher of seasonal rest and courage.'
      },
      questions: [
        'Where do I need to stand my ground with firmer strength?',
        'Is my body asking for deep rest—a season of hibernation?',
        'Who or what feels intimidatingly big in my life right now?'
      ],
      related: ['Alligator', 'Dog', 'Chase'],
      myMeaning: ''
    },
    {
      id: 'bed',
      name: 'Bed',
      letter: 'B',
      category: 'Objects & Symbols',
      quickMeaning: 'A bed points directly to rest, intimacy, privacy, and how safe or worn out you feel inside.',
      ifScared: 'A messy, broken, or crowded bed reflects sleepless stress, lack of privacy, or tension in close relationships.',
      ifCalm: 'A clean, cozy bed signals healing sleep, emotional safety, and comfort with yourself.',
      jungian: 'The bed is where ego lets go and dreams begin; its condition in a dream often mirrors how gently you treat your own recovery.',
      freudian: 'Freud closely tied bed imagery to intimacy, desire, vulnerability, and private emotional needs.',
      cultural: {
        trinidad: 'In Trinidadian folk lore, dreaming of making a clean bed can hint at settling household affairs or welcoming peace into your home.',
        otherCulture: 'Traditional English / European',
        otherMeaning: 'European dream tradition reads an orderly bed as domestic harmony and rest after hard labor.'
      },
      questions: [
        'Am I truly resting when I lie down, or bringing work and worry into bed?',
        'Do I feel safe and respected in my closest relationships?',
        'What would make my home space feel calmer tonight?'
      ],
      related: ['Baby', 'Bath', 'Childhood Home'],
      myMeaning: ''
    },
    {
      id: 'bees',
      name: 'Bees',
      letter: 'B',
      category: 'Animals',
      quickMeaning: 'Bees stand for busy teamwork, productive work, and sweet rewards—alongside the risk of getting stung if pushed too hard.',
      ifScared: 'Swarms or stings suggest biting remarks, hectic schedules, or feeling surrounded by pressure at work or home.',
      ifCalm: 'Listening to humming bees around flowers points to focused productivity, cooperation, and steady creative flow.',
      jungian: 'Jung saw bees as symbols of soulful industry and collective harmony, turning scattered pollen into golden wisdom.',
      freudian: 'Stinging bees in Freudian analysis can express sharp anxieties, guilty pricks of conscience, or irritation over busybody interference.',
      cultural: {
        trinidad: 'In Trinidad, bees around sweet blossoms mean busy blessings and honest hustle, while angry swarms warn of sharp tongues or envy.',
        otherCulture: 'Ancient Greek',
        otherMeaning: 'Ancient Greeks linked bees with priestesses, eloquence, and sacred truth that feeds the community like honey.'
      },
      questions: [
        'Is my busy schedule producing sweet results, or just leaving me stung and tired?',
        'Whose sharp words have been buzzing in my head lately?',
        'Where would better teamwork make my load lighter?'
      ],
      related: ['Ants', 'Butterfly', 'Apple'],
      myMeaning: ''
    },
    {
      id: 'bird',
      name: 'Bird',
      letter: 'B',
      category: 'Animals',
      quickMeaning: 'A bird carries messages of freedom, rising perspective, hope, and thoughts ready to take wing.',
      ifScared: 'Trapped, injured, or attacking birds hint at clipped wings, sharp words, or feeling blocked from speaking freely.',
      ifCalm: 'Singing or soaring birds symbolize relief, joyful news, and spiritual lightness.',
      jungian: 'For Jung, birds symbolize spirit, intuition, and rising thoughts bridging earth and sky—messages moving freely between unconscious and conscious mind.',
      freudian: 'Freud saw flying birds as wishes for freedom from heavy restrictions and buoyant emotional energy.',
      cultural: {
        trinidad: 'In Trinidad, home to the scarlet ibis and hummingbird, bright birds carry special beauty—hummingbirds signal resilience and ancestral warmth, while dark ominous birds prompt cautious prayer.',
        otherCulture: 'Celtic Tradition',
        otherMeaning: 'Celtic lore viewed birds as messengers between worlds, carrying inspiration and guidance from beyond daily sight.'
      },
      questions: [
        'Where in my life am I craving more freedom to fly?',
        'What message or creative idea keeps chirping for my attention?',
        'Am I keeping a part of myself caged to keep others comfortable?'
      ],
      related: ['Airplane', 'Cages', 'Butterfly'],
      myMeaning: ''
    },
    {
      id: 'blood',
      name: 'Blood',
      letter: 'B',
      category: 'People & Body',
      quickMeaning: 'Blood represents life force, deep family ties, intense passion, or feeling emotionally drained.',
      ifScared: 'Bleeding or seeing blood in panic points to feeling wounded, exhausted, or fearing loss of vitality and strength.',
      ifCalm: 'Calmly seeing blood can symbolize deep bonding, sacrifice for something meaningful, or healing an old hurt.',
      jungian: 'Jung treated blood as the carrier of raw life energy and soul-level truth—what matters so deeply it pulses beneath polite thought.',
      freudian: 'Freud linked blood to intense emotion, family bonds, bodily vitality, and anxieties about getting hurt.',
      cultural: {
        trinidad: 'In Caribbean folk readings, seeing blood can shake you awake to check your health, guard family unity, or cool down hot tempers.',
        otherCulture: 'Japanese Cultural View',
        otherMeaning: 'In Japanese culture, blood links strongly to lineage, temperament, and heartfelt life energy.'
      },
      questions: [
        'What person or situation is draining my life energy right now?',
        'Is an emotional wound asking for honest care instead of toughness?',
        'Which family or core bond matters most to protect?'
      ],
      related: ['Baby', 'Dying', 'Bed'],
      myMeaning: ''
    },
    {
      id: 'bridge',
      name: 'Bridge',
      letter: 'B',
      category: 'Places & Spaces',
      quickMeaning: 'A bridge marks a clear crossing from an old chapter into a new one—connecting where you were to where you are going.',
      ifScared: 'A narrow, swaying, or broken bridge signals self-doubt about a big transition or fear of leaving the past behind.',
      ifCalm: 'Walking or driving smoothly across a bridge shows trust in change, compromise, and readiness to move forward.',
      jungian: 'Jung saw bridges as symbols of connection between divided parts of the psyche—linking thought with feeling, or past self with future self.',
      freudian: 'Freud viewed crossing a bridge as moving past hesitation toward a long-wanted change or deeper intimacy.',
      cultural: {
        trinidad: 'In Trinidad dream talk, crossing a sturdy bridge over clear water is a welcome sign of passing through trouble into better footing.',
        otherCulture: 'Islamic & Persian Lore',
        otherMeaning: 'Persian and Islamic traditions see bridges as moral crossings requiring steadiness, honesty, and courage.'
      },
      questions: [
        'What transition am I standing halfway across right now?',
        'What keeps me hesitating on the old side of the bridge?',
        'Is there a relationship where I need to build a better bridge of understanding?'
      ],
      related: ['Crossroads', 'Beach', 'Door'],
      myMeaning: ''
    },
    {
      id: 'butterfly',
      name: 'Butterfly',
      letter: 'B',
      category: 'Animals',
      quickMeaning: 'A butterfly signals gentle transformation, emerging after a quiet struggle, and embracing lighter growth.',
      ifScared: 'Chasing or accidentally harming a butterfly reflects anxiety that fragile progress might slip away if rushed.',
      ifCalm: 'Watching a butterfly land or flutter nearby signals beauty, healing, and trusting natural timing.',
      jungian: 'In Jungian symbolism, the butterfly mirrors the psyche itself (Greek "psyche" means both soul and butterfly)—proof that cramped struggle can unfold into grace.',
      freudian: 'Freud associated butterflies with fleeting joy, tender desires, and light creative play.',
      cultural: {
        trinidad: 'Across Trinidad and the Caribbean, a bright butterfly entering the house—or appearing in a dream—is often greeted warmly as good news, visitors, or a gentle greeting from a loved one passed on.',
        otherCulture: 'Mexican / Michoacán Lore',
        otherMeaning: 'In Mexican tradition, migrating monarch butterflies are honored as returning spirits of ancestors bringing remembrance and renewal.'
      },
      questions: [
        'How have I quietly outgrown an older version of myself lately?',
        'Am I rushing a growth process that needs gentle patience?',
        'What brings lightness and wonder back into my days?'
      ],
      related: ['Bird', 'Bees', 'Candle'],
      myMeaning: ''
    },

    // ===================== C =====================
    {
      id: 'cages',
      name: 'Cage',
      letter: 'C',
      category: 'Objects & Symbols',
      quickMeaning: 'A cage highlights feeling boxed in by expectations, a job, a relationship, or your own limiting beliefs.',
      ifScared: 'Being locked inside brings frustration, helplessness, and an urgent longing to break free.',
      ifCalm: 'Looking at an open cage or stepping out calmly points to realizing the lock was never as strong as you thought.',
      jungian: 'A dream cage shows where the persona or fear of disapproval has trapped natural instincts and creative voice.',
      freudian: 'Freud tied cages to repressed desires and strict inner rules stopping natural expression.',
      cultural: {
        trinidad: 'In Trinidad, where songbirds are kept and prized yet people fiercely love freedom, a cage dream asks whether "comfort" is costing your liberty.',
        otherCulture: 'Persian Sufi Poetry',
        otherMeaning: 'Sufi poets like Rumi pictured the body and habit as a temporary cage from which the heart longs to fly free.'
      },
      questions: [
        'Where in my life do I feel boxed in right now?',
        'Which bars of this cage were built by others, and which by my own fear?',
        'What is one small step toward more breathing room?'
      ],
      related: ['Bird', 'Chains', 'Arrest'],
      myMeaning: ''
    },
    {
      id: 'cake',
      name: 'Cake',
      letter: 'C',
      category: 'Food & Harvest',
      quickMeaning: 'Cake points to celebration, sweet rewards, sharing joy, or feeling like you missed out on your fair slice.',
      ifScared: 'Dropped, spoiled, or missing cake signals fear of ruining a special moment or feeling left out of rewards.',
      ifCalm: 'Enjoying or sharing a rich cake reflects gratitude, warmth with loved ones, and savoring life.',
      jungian: 'Sharing festive food symbolizes community bonding and honoring milestones on the road of growth.',
      freudian: 'Freud linked sweet treats with comfort cravings, pleasure, and childhood celebrations.',
      cultural: {
        trinidad: 'In Trinidad, black cake at Christmas or weddings stands for rich tradition, careful preparation over time, and generous sharing with neighbors.',
        otherCulture: 'European Festive Lore',
        otherMeaning: 'European folk tradition associates wedding and birthday cakes with shared luck, plenty, and joyful transitions.'
      },
      questions: [
        'What recent win or milestone have I forgotten to celebrate?',
        'Do I feel like I am getting a fair share in my work or relationships?',
        'Am I treating myself kindly or holding back from joy?'
      ],
      related: ['Apple', 'Banana', 'Dancing'],
      myMeaning: ''
    },
    {
      id: 'candle',
      name: 'Candle',
      letter: 'C',
      category: 'Objects & Symbols',
      quickMeaning: 'A candle stands for steady hope, quiet spiritual focus, and shining just enough light to see the next step.',
      ifScared: 'A flickering or blown-out candle points to fading energy, fear of losing faith, or burning the candle at both ends.',
      ifCalm: 'A warm glowing flame offers peace, guidance in dark times, and clear inner focus.',
      jungian: 'Jung compared individual consciousness to a small candle flame shining inside a vast night—fragile, precious, and deeply meaningful.',
      freudian: 'Freud read candles as symbols of warmth, intimate spark, and tender life energy.',
      cultural: {
        trinidad: 'In Trinidad, lighting candles for prayer, Orisha devotion, or remembrance holds deep weight—a bright candle signals grace and answered focus.',
        otherCulture: 'Jewish & Eastern Light Lore',
        otherMeaning: 'Across Jewish and Hindu traditions (like Diwali deyas), small lamps celebrate light triumphing steadily over darkness.'
      },
      questions: [
        'Where am I burning out my energy too fast?',
        'What quiet truth or hope keeps glowing inside me even during tough weeks?',
        'Who or what lights me up gently from within?'
      ],
      related: ['Altar', 'Darkness', 'Ashes'],
      myMeaning: ''
    },
    {
      id: 'car',
      name: 'Car / Driving',
      letter: 'C',
      category: 'Objects & Symbols',
      quickMeaning: 'A car shows how you steer your life direction—and whether you are truly in the driver’s seat.',
      ifScared: 'Failing brakes, driving from the back seat, or losing control screams that life duties are steering you instead of you steering them.',
      ifCalm: 'Cruising comfortably on an open road points to confidence, clarity, and smooth momentum.',
      jungian: 'The car acts as the vehicle of the ego moving through the world; passengers often reflect attitudes or influences riding along with your choices.',
      freudian: 'Freud connected vehicles with personal drive, ambition, and tension over control versus impulse.',
      cultural: {
        trinidad: 'In Trinidad, where driving and traffic are daily tests of patience, car dreams often reflect work hustle, independence, and navigating crowded plans.',
        otherCulture: 'Modern Global Urban Lore',
        otherMeaning: 'Across modern cultures, dream cars serve as the universal mirror for career pace, autonomy, and life direction.'
      },
      questions: [
        'Who is actually driving my major decisions right now—me or someone else?',
        'Are my "brakes" (boundaries and rest) working well?',
        'Do I know where this road is leading me?'
      ],
      related: ['Accident', 'Backwards', 'Crossroads'],
      myMeaning: ''
    },
    {
      id: 'cat',
      name: 'Cat',
      letter: 'C',
      category: 'Animals',
      quickMeaning: 'A cat reflects independence, sharp intuition, mystery, and knowing how to land on your feet.',
      ifScared: 'A hissing or scratching cat warns of sneaky tension, wounded pride, or ignoring a sharp gut instinct.',
      ifCalm: 'A purring or poised cat points to comfort in solitude, playful grace, and calm self-possession.',
      jungian: 'Jungians link cats to feminine intuition and self-contained independence—a part of you that cannot be bossed around or tamed against its will.',
      freudian: 'Freud tied cats to sensual curiosity, independent affection, and playful secrecy.',
      cultural: {
        trinidad: 'In Trinidadian folk talk, cats carry mixed omens—a friendly cat signals clever survival and clean luck, while a sneaky black or fighting cat prompts alertness against envy.',
        otherCulture: 'Japanese & Egyptian Lore',
        otherMeaning: 'Ancient Egyptians honored cats as sacred protectors, while Japanese culture welcomes the beckoning cat (Maneki-neko) as a bringer of good fortune.'
      },
      questions: [
        'Where do I need more independence and firmer personal space?',
        'What gut feeling have I been brushing off as "just a hunch"?',
        'Am I keeping something sly or unspoken out of self-defense?'
      ],
      related: ['Dog', 'Alligator', 'Darkness'],
      myMeaning: ''
    },
    {
      id: 'cave',
      name: 'Cave',
      letter: 'C',
      category: 'Places & Spaces',
      quickMeaning: 'A cave invites quiet retreat, deep self-reflection, and discovering hidden treasures inside yourself.',
      ifScared: 'Feeling trapped in a dark tunnel points to isolation, hiding from problems, or dread of facing deep emotion.',
      ifCalm: 'Sheltering peacefully in a cave reflects restorative solitude and wisdom gained away from noise.',
      jungian: 'Jung used the cave as a central image of rebirth and incubation—entering the dark earth of the psyche to emerge renewed and wiser.',
      freudian: 'Freud connected caves with womb-like safety, retreat from harsh reality, and hidden emotional depths.',
      cultural: {
        trinidad: 'Like Trinidad’s Gasparee Caves or Aripo oilbird caves, deep caverns inspire awe—reminding dreamers of hidden ancestral shelter and sacred quiet.',
        otherCulture: 'Greek / Plato & Islamic Lore',
        otherMeaning: 'Both ancient Greek philosophy and Islamic tradition treat caves as places where illusion falls away and clear spiritual truth is received.'
      },
      questions: [
        'Do I need healthy quiet time to recharge, or am I hiding away out of fear?',
        'What treasure or insight is waiting inside the quietest part of me?',
        'What noise in daily life do I need to step out of?'
      ],
      related: ['Basement', 'Abyss', 'Darkness'],
      myMeaning: ''
    },
    {
      id: 'cemetery',
      name: 'Cemetery / Graveyard',
      letter: 'C',
      category: 'Places & Spaces',
      quickMeaning: 'A cemetery represents closure, honoring memories, and laying old versions of yourself to rest.',
      ifScared: 'Dread among tombstones suggests fear of loss, unresolved grief, or clinging too tightly to a chapter that has ended.',
      ifCalm: 'Walking peacefully in a graveyard reflects acceptance, gratitude for ancestors, and quiet respect for the past.',
      jungian: 'For Jung, graves hold attitudes, roles, or dreams that have died consciously so new life energy can be freed for the present.',
      freudian: 'Freud linked cemetery dreams to mourning, repressed memories, and coming to terms with time passing.',
      cultural: {
        trinidad: 'On All Souls’ Night in Trinidad, families light candles at graves out of love—so a graveyard dream can point to remembering elders, praying, or letting old bitterness rest.',
        otherCulture: 'Latin American Tradition',
        otherMeaning: 'Across Latin America, cemeteries on remembrance days celebrate enduring love rather than morbid fear.'
      },
      questions: [
        'What past role, habit, or hurt am I finally ready to lay to rest?',
        'Is there an unspoken grief I have rushed past without honoring?',
        'Whose memory or lesson from the past still guides me?'
      ],
      related: ['Dead Person', 'Death', 'Ashes'],
      myMeaning: ''
    },
    {
      id: 'chains',
      name: 'Chains',
      letter: 'C',
      category: 'Objects & Symbols',
      quickMeaning: 'Chains point to obligations, toxic ties, or mental habits keeping you tethered against your better judgment.',
      ifScared: 'Heavy chains dragging you down signal entrapment in debt, guilt, or a commitment that feels suffocating.',
      ifCalm: 'Breaking chains or seeing neat links calmly points to strength, solidarity, or finally unlocking your freedom.',
      jungian: 'Chains reveal rigid complexes—unexamined loyalties or fears binding your spontaneous vitality.',
      freudian: 'Freud viewed shackles and binding imagery as expressions of guilt, duty, and conflicting desires for freedom versus safety.',
      cultural: {
        trinidad: 'In Caribbean history and collective memory, chains carry deep weight—broken chains always symbolize emancipation, dignity, and reclaiming your voice.',
        otherCulture: 'Classical & Mythic Lore',
        otherMeaning: 'From Prometheus onward, myth uses chains to picture noble energy temporarily bound—and the triumph of eventual release.'
      },
      questions: [
        'What obligation or habit feels like a heavy chain around my ankle?',
        'Am I staying tied to something out of loyalty, or out of fear?',
        'Which link is weakest and easiest to break first?'
      ],
      related: ['Cages', 'Arrest', 'Anchor'],
      myMeaning: ''
    },
    {
      id: 'chase',
      name: 'Being Chased',
      letter: 'C',
      category: 'Actions & Events',
      quickMeaning: 'Being chased is your mind’s way of showing you are running away from a feeling, task, or truth.',
      ifScared: 'Heavy legs and rising panic reveal high anxiety and an issue you keep dodging even though it follows you.',
      ifCalm: 'Turning around to face the pursuer marks a powerful breakthrough—courage replacing avoidance.',
      jungian: 'Jung taught that whatever chases you in a dream is almost always a split-off part of yourself—your Shadow—demanding recognition, not destruction.',
      freudian: 'Freud viewed chase dreams as flight from uncomfortable wishes, guilt, or looming adult pressures.',
      cultural: {
        trinidad: 'In Trinidad folk talk, being chased in sleep often hints at dodging bad company, running from overdue responsibilities, or needing spiritual peace at home.',
        otherCulture: 'Senoi / Dreamwork Traditions',
        otherMeaning: 'Dreamwork traditions advise turning toward a dream pursuer to ask what gift or message it actually carries.'
      },
      questions: [
        'What uncomfortable conversation, bill, or truth have I been running from?',
        'If I stopped running and faced what chases me, what would it say?',
        'Where is avoidance costing me more energy than facing the issue?'
      ],
      related: ['Bear', 'Arrest', 'Arguments'],
      myMeaning: ''
    },
    {
      id: 'childhood-home',
      name: 'Childhood Home',
      letter: 'C',
      category: 'Places & Spaces',
      quickMeaning: 'Your childhood home brings back core beliefs, early family dynamics, and who you were before the world shaped you.',
      ifScared: 'Seeing your old home ruined, strange, or unsafe points to revisiting unhealed childhood stress or feeling rootless today.',
      ifCalm: 'Warm rooms and familiar light bring grounding, comfort, and reconnecting with innocent joy.',
      jungian: 'Dreaming of an earlier house lets you inspect the original blueprint of your psyche and check which family rules still run your adult life.',
      freudian: 'Freud saw the childhood house as the primary stage of early wishes, safety, sibling feelings, and parental imprint.',
      cultural: {
        trinidad: 'In Trinidad, returning to the family yard or grandma’s gallery in a dream often reconnects you to roots, values, and elders’ blessings.',
        otherCulture: 'Irish & Celtic Lore',
        otherMeaning: 'Celtic storytelling treats the ancestral hearth as the anchor of identity and belonging across distance.'
      },
      questions: [
        'What early family rule am I still obeying without questioning?',
        'What part of my younger self needs reassurance right now?',
        'What simple comfort from home do I miss most?'
      ],
      related: ['Attic', 'Basement', 'Baby'],
      myMeaning: ''
    },
    {
      id: 'church',
      name: 'Church / Temple',
      letter: 'C',
      category: 'Places & Spaces',
      quickMeaning: 'A church or sacred hall points to moral clarity, community shelter, and seeking deeper meaning beyond daily hustle.',
      ifScared: 'Feeling locked out or judged inside reflects guilt, fear of hypocrisy, or tension with rigid rules.',
      ifCalm: 'Sitting in quiet light signals sanctuary, forgiveness, and aligning your actions with your highest values.',
      jungian: 'Jung saw sacred buildings as inner temples of the Self—places where noisy daily ego bows to wholeness and reflection.',
      freudian: 'Freud linked churches to conscience, tradition, and seeking comfort from a protective higher authority.',
      cultural: {
        trinidad: 'Across Trinidad’s mosques, mandirs, churches, and Spiritual Baptist yards, sacred spaces in dreams signal sanctuary, moral guidance, and community prayer.',
        otherCulture: 'Global Interfaith Lore',
        otherMeaning: 'Worldwide traditions view sacred architecture as an image of the ordered heart at peace.'
      },
      questions: [
        'Where do my daily actions feel out of sync with my deepest values?',
        'Do I need a quiet sanctuary right now away from constant demands?',
        'What spiritual practice genuinely restores my peace?'
      ],
      related: ['Altar', 'Angel', 'Candle'],
      myMeaning: ''
    },
    {
      id: 'climbing',
      name: 'Climbing',
      letter: 'C',
      category: 'Actions & Events',
      quickMeaning: 'Climbing reflects steady effort, ambition, and working your way toward a higher vantage point.',
      ifScared: 'Slipping rungs or dizzy heights signal imposter syndrome, exhaustion, or fear of falling after hard work.',
      ifCalm: 'Strong, steady climbing shows determination, resilience, and earned confidence.',
      jungian: 'In Jungian symbolism, ascending a mountain or ladder marks conscious effort to grow wiser and lift above narrow thinking.',
      freudian: 'Freud connected rhythmic climbing to ambition, striving for status, and rising emotional drive.',
      cultural: {
        trinidad: 'From climbing steep Northern Range trails to climbing life’s ladder, Caribbean lore links steady climbing with overcoming struggle step by step.',
        otherCulture: 'East Asian Mountain Lore',
        otherMeaning: 'In Chinese and Japanese tradition, climbing a mountain signifies discipline, humility, and spiritual clarity at the summit.'
      },
      questions: [
        'What big climb am I making right now, and am I pacing myself well?',
        'Do I actually want what sits at the top of this ladder?',
        'Where do I need steadier footing before taking the next step?'
      ],
      related: ['Abyss', 'Bridge', 'Airplane'],
      myMeaning: ''
    },
    {
      id: 'clock',
      name: 'Clock / Watch',
      letter: 'C',
      category: 'Objects & Symbols',
      quickMeaning: 'A clock highlights deadlines, precious time passing, and how wisely—or anxiously—you spend your hours.',
      ifScared: 'Racing hands, broken clocks, or running late trigger urgent worry over missed chances or overload.',
      ifCalm: 'A steady ticking or clear clock face signals good timing, patience, and readiness.',
      jungian: 'Clocks confront the ego with human limits and mortality, nudging you to spend limited time on what truly feels meaningful.',
      freudian: 'Freud associated timepieces with punctuality pressure, performance anxiety, and bodily rhythms.',
      cultural: {
        trinidad: 'In island rhythm versus modern rush, a dream clock nudges you to respect real timing—neither rushing blindly nor delaying what is overdue.',
        otherCulture: 'Ancient Greek (Kairos vs Chronos)',
        otherMeaning: 'Greeks distinguished ticking clock-time (Chronos) from ripe, meaningful right-timing (Kairos).'
      },
      questions: [
        'What feels overdue or rushed in my schedule right now?',
        'Where am I wasting precious hours on things that do not matter?',
        'What would happen if I trusted steadier timing?'
      ],
      related: ['Accident', 'Backwards', 'Crossroads'],
      myMeaning: ''
    },
    {
      id: 'clouds',
      name: 'Clouds',
      letter: 'C',
      category: 'Nature & Elements',
      quickMeaning: 'Clouds capture shifting moods, daydreaming, and temporary fog hiding clear blue sky behind it.',
      ifScared: 'Dark storm clouds or thick fog point to confusion, looming conflict, or heavy sadness blocking clarity.',
      ifCalm: 'Soft white or sunlit clouds reflect imagination, relief, and gentle transition.',
      jungian: 'Clouds drift between earth and heaven, symbolizing thoughts and moods before they crystallize into clear ideas or rain.',
      freudian: 'Freud read hazy clouds as mental fog softening truths that feel too harsh to look at directly.',
      cultural: {
        trinidad: 'In tropical weather lore, gathering black clouds warn to batten down before an argument or storm, while bright clouds promise cooling rain after heat.',
        otherCulture: 'Chinese Traditional Art',
        otherMeaning: 'In Chinese symbolism, auspicious five-colored clouds represent harmony, good fortune, and spiritual grace.'
      },
      questions: [
        'What situation feels foggy or hard to read clearly right now?',
        'Am I treating a temporary bad mood like permanent weather?',
        'Where do I need my head in the clouds less—or more?'
      ],
      related: ['Airplane', 'Balloon', 'Angel'],
      myMeaning: ''
    },
    {
      id: 'clown',
      name: 'Clown / Jester',
      letter: 'C',
      category: 'People & Body',
      quickMeaning: 'A clown points to wearing a cheerful mask over real feelings, humor under stress, or someone not taking things seriously.',
      ifScared: 'An eerie or mocking clown reflects fear of being laughed at, distrust of fake smiles, or feeling tricked.',
      ifCalm: 'A warm, funny clown invites lightness, playfulness, and laughing at rigid ego pride.',
      jungian: 'Jung linked the Trickster/Jester archetype to disruption of stiff dignity—forcing us to drop fake perfection and stay humble.',
      freudian: 'Freud studied humor and masks as clever disguises letting hidden frustration or awkward truth slip out safely.',
      cultural: {
        trinidad: 'Echoing Trinidad Carnival characters like Pierrot Grenade or Midnight Robber, costumed performers mix biting social truth, wit, and theatrical mask.',
        otherCulture: 'Indigenous Pueblo Clowns',
        otherMeaning: 'In Pueblo traditions, sacred clowns use humor and reverse behavior to teach community humility and balance.'
      },
      questions: [
        'Where am I putting on a painted smile while feeling tired or hurt inside?',
        'Who around me is hiding real motives behind jokes?',
        'What serious problem would get easier if I lightened up a bit?'
      ],
      related: ['Balloon', 'Arguments', 'Dancing'],
      myMeaning: ''
    },
    {
      id: 'crossroads',
      name: 'Crossroads',
      letter: 'C',
      category: 'Places & Spaces',
      quickMeaning: 'A crossroads places you squarely at a turning point where an important choice can no longer stay postponed.',
      ifScared: 'Freezing at an intersection mirrors decision paralysis and fear of picking the wrong turn.',
      ifCalm: 'Looking clearly down each path signals readiness, agency, and trust in your judgment.',
      jungian: 'Crossroads mark moments where old habits run out and conscious choice must step forward—creating real personal destiny.',
      freudian: 'Freud viewed forks in the road as inner tug-of-wars between safe duty and authentic desire.',
      cultural: {
        trinidad: 'In Trinidad and African-diaspora folk tradition, crossroads are powerful spiritual meeting points calling for clear intention, wisdom, and careful choice.',
        otherCulture: 'Ancient Greek (Hecate)',
        otherMeaning: 'Ancient Greeks honored crossroads as sacred thresholds where clarity lights the path through transition.'
      },
      questions: [
        'What decision have I been hovering at without choosing?',
        'What am I afraid of losing if I pick one path over the other?',
        'Which path feels most honest to who I am becoming?'
      ],
      related: ['Bridge', 'Door', 'Car'],
      myMeaning: ''
    },
    {
      id: 'crying',
      name: 'Crying',
      letter: 'C',
      category: 'Actions & Events',
      quickMeaning: 'Crying in a dream releases pent-up emotion that you may have been holding together too tightly while awake.',
      ifScared: 'Crying silently or in shame points to swallowed grief, exhaustion, or feeling unable to show vulnerability.',
      ifCalm: 'Waking from deep tears with relief acts like emotional rainfall washing tension clean.',
      jungian: 'Dream tears soften rigid control so genuine feeling can flow back into conscious awareness and heal.',
      freudian: 'Freud saw dream weeping as direct emotional discharge—letting out sadness, longing, or relief bypassed during busy days.',
      cultural: {
        trinidad: 'In Trinidadian dream lore, people often say crying in a dream brings waking relief or laughs ("contrary"), yet it also tells you not to bottle up hurt.',
        otherCulture: 'Global Grief Wisdom',
        otherMeaning: 'Across many cultures, dream tears are respected as soulful cleansing when daily life demands too much stoicism.'
      },
      questions: [
        'What sadness, stress, or relief have I been holding back to look strong?',
        'Who feels safe enough for me to be honest with when I am hurting?',
        'What feels lighter after acknowledging how I really feel?'
      ],
      related: ['Bath', 'Arguments', 'Dead Person'],
      myMeaning: ''
    },

    // ===================== D =====================
    {
      id: 'dancing',
      name: 'Dancing',
      letter: 'D',
      category: 'Actions & Events',
      quickMeaning: 'Dancing reflects joy, creative flow, emotional harmony, and finding your natural rhythm with life.',
      ifScared: 'Stumbling, dancing against your will, or feeling watched in awkwardness signals performance anxiety or being pushed to please others.',
      ifCalm: 'Moving freely to music signals confidence, celebration, vitality, and effortless alignment.',
      jungian: 'Dancing unites body, emotion, and spirit in one rhythm—an active symbol of wholeness and joyful self-expression.',
      freudian: 'Freud linked joyful dancing to sensual vitality, playful release, and natural longing for closeness.',
      cultural: {
        trinidad: 'In Trinidad, dancing—whether soca chip-down at Carnival or joyful yard celebration—is pure life force, resilience, and shared spirit.',
        otherCulture: 'Hindu (Nataraja) Lore',
        otherMeaning: 'In Hindu tradition, cosmic dance symbolizes creation, rhythm, and keeping balance amid constant change.'
      },
      questions: [
        'Where in my life do I feel smoothly in rhythm right now?',
        'Am I dancing to my own beat, or only following someone else’s tempo?',
        'How can I let my body move and release stress this week?'
      ],
      related: ['Drum', 'Cake', 'Barefoot'],
      myMeaning: ''
    },
    {
      id: 'darkness',
      name: 'Darkness',
      letter: 'D',
      category: 'Nature & Elements',
      quickMeaning: 'Darkness points to uncertainty, hidden truths, or stepping through a confusing season where clarity has not arrived yet.',
      ifScared: 'Panic in pitch black reflects fear of the unknown, loneliness, or feeling blind to what comes next.',
      ifCalm: 'Resting calmly in soft darkness signals deep quiet, recovery, and trusting peace even without all the answers.',
      jungian: 'Jung saw darkness as both the unfamiliar unconscious and the fertile night before dawn—wisdom asks us not to panic when we cannot see every step.',
      freudian: 'Freud associated heavy darkness with childhood fears of isolation and hidden thoughts kept away from bright scrutiny.',
      cultural: {
        trinidad: 'In Caribbean folk belief, thick darkness in a dream invites caution, keeping steady faith, and waiting for morning light before major moves.',
        otherCulture: 'Celtic / Winter Solstice Lore',
        otherMeaning: 'Celtic tradition honors the dark half of the year as quiet gestation—where seeds rest underground before sprouting.'
      },
      questions: [
        'What area of my life feels unclear or unpredictable right now?',
        'Can I stay patient without forcing answers before they are ready?',
        'What small "candle" of certainty do I still have?'
      ],
      related: ['Candle', 'Abyss', 'Cave'],
      myMeaning: ''
    },
    {
      id: 'dead-person',
      name: 'Dead Person / Seeing Someone Who Passed',
      letter: 'D',
      category: 'People & Body',
      quickMeaning: 'Dreaming of someone who passed away often brings memory, comfort, unfinished feelings, or inner guidance.',
      ifScared: 'An unsettling visit can mirror unresolved grief, guilt, or fear about repeating a painful pattern.',
      ifCalm: 'A warm, smiling, or peaceful visit brings deep reassurance, closure, and remembrance of their love.',
      jungian: 'While deeply personal, Jungians note that departed loved ones can also carry qualities they modeled—wisdom, humor, or courage—waking up inside you now.',
      freudian: 'Freud viewed dreams of lost loved ones as powerful expressions of longing, mourning, and wishing to mend or hold onto connection.',
      cultural: {
        trinidad: 'In Trinidad & Caribbean culture, dreaming of deceased elders is widely respected—calm visits mean blessing or protection, while troubled visits prompt prayer, lighting a candle, or heeding their warning.',
        otherCulture: 'Japanese (Obon) Tradition',
        otherMeaning: 'Japanese tradition welcomes moments when ancestors feel close as reminders of gratitude and family continuity.'
      },
      questions: [
        'What quality, advice, or warmth did this person bring to my mind?',
        'Is there something I still wish I could say or forgive?',
        'How can I honor their best memory in how I live today?'
      ],
      related: ['Cemetery', 'Death', 'Candle'],
      myMeaning: ''
    },
    {
      id: 'death',
      name: 'Death',
      letter: 'D',
      category: 'Actions & Events',
      quickMeaning: 'Death in a dream almost never predicts literal dying—it symbolizes a profound ending making space for deep rebirth.',
      ifScared: 'Terror around death reflects resistance to a big life change, burnout, or grief over losing something familiar.',
      ifCalm: 'Peace around an ending signals maturity, surrender of ego pride, and genuine transformation.',
      jungian: 'In Jungian depth psychology, symbolic death marks the end of an outdated identity so a truer, more integrated self can emerge.',
      freudian: 'Freud read death imagery around intense frustration, wishes to end an unbearable burden, or fear of separation.',
      cultural: {
        trinidad: 'In Trinidadian dream lore, people often reverse literal dread—dreaming of death can mark the end of an old trouble or warn you to change risky ways.',
        otherCulture: 'Tarot & Medieval Symbolism',
        otherMeaning: 'Classical European symbolism treats Death as clear change—sweeping away dead weight so fresh growth takes root.'
      },
      questions: [
        'What old habit, role, or chapter of my life has truly reached its end?',
        'What new start am I blocking because I refuse to let the old version go?',
        'Where do I need deeper renewal right now?'
      ],
      related: ['Dying', 'Ashes', 'Cemetery'],
      myMeaning: ''
    },
    {
      id: 'desert',
      name: 'Desert',
      letter: 'D',
      category: 'Places & Spaces',
      quickMeaning: 'A desert points to emotional dryness, feeling worn out without support, or stripping away distractions to find truth.',
      ifScared: 'Wandering thirsty and lost signals burnout, emptiness, or feeling starved for kindness and inspiration.',
      ifCalm: 'Vast quiet sands reflect simplicity, mental clarity, and strength through self-reliance.',
      jungian: 'In Jungian and mythic terms, the desert is where noisy comfort dries up so you discover what truly sustains your soul.',
      freudian: 'Freud linked barren landscapes to emotional deprivation, longing for warmth, and feeling unappreciated.',
      cultural: {
        trinidad: 'In lush green Trinidad, dreaming of dry parched ground stands out sharply—pointing to spiritual thirst, dry finances, or needing real rest and replenishment.',
        otherCulture: 'Desert Monastic / Middle Eastern',
        otherMeaning: 'Middle Eastern traditions view the desert as a crucible of clarity where illusions fade and genuine endurance shines.'
      },
      questions: [
        'Where do I feel emotionally or creatively dried out right now?',
        'What "water"—rest, art, friendship, or joy—have I gone too long without?',
        'What unnecessary clutter could I strip away to feel clearer?'
      ],
      related: ['Dust', 'Beach', 'Abyss'],
      myMeaning: ''
    },
    {
      id: 'devil',
      name: 'Devil / Demon',
      letter: 'D',
      category: 'Mind & Spirit',
      quickMeaning: 'A devil or demon points to inner temptation, intense guilt, or a fierce destructive habit you are wrestling with.',
      ifScared: 'Fear or struggle highlights deep inner conflict—feeling pulled toward choices that clash with your conscience.',
      ifCalm: 'Standing unshaken or laughing off the figure shows moral strength, self-awareness, and seeing through manipulation.',
      jungian: 'Jung saw demonic figures as stark personifications of the Shadow—disowned anger, envy, or craving that grows scarier the more you deny owning it.',
      freudian: 'Freud read devil symbols as rebellious, forbidden desires clashing fiercely with strict moral guilt.',
      cultural: {
        trinidad: 'From Trinidad’s Jab Molassie ("Blue Devil") mas to church warnings, the devil mixes theatrical truth-telling with moral caution against deceit and self-harm.',
        otherCulture: 'Tibetan Buddhist Lore',
        otherMeaning: 'In Tibetan Chöd practice, "demons" are fierce illusions of fear and ego—healed through compassion rather than blind combat.'
      },
      questions: [
        'What temptation, anger, or self-sabotaging habit am I battling right now?',
        'Who or what around me feels manipulative or untrue?',
        'What dark feeling would lose its power if I admitted it honestly?'
      ],
      related: ['Alligator', 'Darkness', 'Dragon'],
      myMeaning: ''
    },
    {
      id: 'diamond',
      name: 'Diamond',
      letter: 'D',
      category: 'Objects & Symbols',
      quickMeaning: 'A diamond symbolizes lasting value, clarity forged under pressure, and a precious commitment or talent.',
      ifScared: 'Losing or finding a fake diamond warns of misplaced trust, broken promises, or chasing shiny appearances.',
      ifCalm: 'Holding a clear sparkling diamond reflects self-worth, enduring truth, and pride in resilient growth.',
      jungian: 'Jung prized the diamond as a symbol of the indestructible Self—bright wholeness created only after enduring heavy pressure.',
      freudian: 'Freud connected gems with deep longing for love, status, and prized personal worth.',
      cultural: {
        trinidad: 'In Caribbean lore, finding clear jewels often points to hidden talent, loyal love, or solid value outlasting flashy trends.',
        otherCulture: 'Indian / Vedic Tradition',
        otherMeaning: 'In Indian lore, diamonds ("vajra") represent unbreakable clarity, spiritual strength, and truth cutting through illusion.'
      },
      questions: [
        'What strength inside me was forged through a hard past season?',
        'Am I investing in lasting substance, or distracted by fake sparkle?',
        'Do I truly value what I bring to the table?'
      ],
      related: ['Bank', 'Altar', 'Candle'],
      myMeaning: ''
    },
    {
      id: 'dirt-mud',
      name: 'Dirt / Mud',
      letter: 'D',
      category: 'Nature & Elements',
      quickMeaning: 'Dirt or mud points to messy situations, feeling bogged down, or getting your hands dirty to grow something real.',
      ifScared: 'Sinking in thick mud signals feeling stuck, slowed by gossip, or overwhelmed by messy details.',
      ifCalm: 'Planting in rich dark soil reflects grounded practicality, healing, and humble steady growth.',
      jungian: 'Jungians note that earth and mud bridge spirit with real life—reminding high-flying minds to stay humble, fertile, and practical.',
      freudian: 'Freud tied mud and messiness to early instincts, shame around imperfection, and breaking rigid neatness.',
      cultural: {
        trinidad: 'In Trinidad rainy-season lore, stuck mud warns of messy drama or sluggish deals, while rich garden earth signals good harvest and honest work.',
        otherCulture: 'Buddhist Lotus Tradition',
        otherMeaning: 'Buddhist teaching honors mud directly—without thick mud, the pure lotus flower could never take root or bloom.'
      },
      questions: [
        'What messy situation or gossip is slowing down my steps right now?',
        'Am I letting fear of looking imperfect keep me from starting?',
        'What healthy seed could grow out of this messy season?'
      ],
      related: ['Barefoot', 'Ants', 'Bath'],
      myMeaning: ''
    },
    {
      id: 'dog',
      name: 'Dog',
      letter: 'D',
      category: 'Animals',
      quickMeaning: 'A dog reflects loyalty, friendship, protective instincts, and how trustworthy your close circle—or gut sense—feels.',
      ifScared: 'A barking, biting, or chasing dog warns of betrayal, sharp conflict with a friend, or an ignored protective alarm.',
      ifCalm: 'A friendly, loyal dog signals faithful companionship, warmth, and steady support.',
      jungian: 'To Jung, a dog embodies faithful natural instinct guiding consciousness along the trail—friendly when honored, fierce if neglected.',
      freudian: 'Freud linked dogs to loyal devotion, protective instincts, and sometimes untamed impulses straining on a leash.',
      cultural: {
        trinidad: 'In Trinidad yard life, dogs guard the gate—dreaming of a calm dog means safe protection, while a biting dog warns to check which "friend" is snapping behind your back.',
        otherCulture: 'Celtic & Mexican Lore',
        otherMeaning: 'Both Celtic and Aztec traditions honored loyal dogs as faithful guides protecting souls through unfamiliar crossings.'
      },
      questions: [
        'Which friendships feel genuinely loyal and protective right now?',
        'Is my inner "guard dog" barking at a red flag I keep brushing off?',
        'Am I being a loyal, kind friend to myself lately?'
      ],
      related: ['Cat', 'Bear', 'Chase'],
      myMeaning: ''
    },
    {
      id: 'dolphin',
      name: 'Dolphin',
      letter: 'D',
      category: 'Animals',
      quickMeaning: 'A dolphin brings playful intelligence, emotional grace, and gentle guidance through deep feelings.',
      ifScared: 'Seeing a stranded or distressed dolphin warns that your joyful spirit feels trapped away from emotional nourishment.',
      ifCalm: 'Swimming alongside dolphins signals harmony, smooth communication, and buoyant joy.',
      jungian: 'Dolphins breathe air yet dive deep into the sea—making them vivid Jungian symbols of bridging conscious mind with joyful unconscious wisdom.',
      freudian: 'Freud would tie carefree play in deep water to emotional ease, lighthearted desire, and freedom from stiff worry.',
      cultural: {
        trinidad: 'Seeing dolphins off Trinidad’s Gulf of Paria or Tobago shores is treasured as a sign of clean waters, lucky crossings, and joyful companionship.',
        otherCulture: 'Ancient Greek Lore',
        otherMeaning: 'Ancient Greeks revered dolphins as sacred protectors of sailors and companions of music and rescue.'
      },
      questions: [
        'How can I bring more intelligent playfulness into a heavy routine?',
        'Are my emotions feeling playful and connected, or stranded on dry land?',
        'Who helps me navigate deep feelings with warmth and humor?'
      ],
      related: ['Beach', 'Drowning', 'Bird'],
      myMeaning: ''
    },
    {
      id: 'door',
      name: 'Door',
      letter: 'D',
      category: 'Places & Spaces',
      quickMeaning: 'A door marks an opportunity, a personal boundary, or a clear shift between what is closed and what is opening next.',
      ifScared: 'A locked, jammed, or slamming door highlights frustration, rejection, or fear of what waits on the other side.',
      ifCalm: 'Opening a sturdy door smoothly points to curiosity, readiness, and welcoming new possibilities.',
      jungian: 'Doors are classic thresholds between known habit and unexplored parts of the psyche—or protective boundaries guarding your inner space.',
      freudian: 'Freud viewed doors and keys as symbols of access, privacy, curiosity, and opening up emotionally.',
      cultural: {
        trinidad: 'In Caribbean wisdom, an open door welcomes opportunity and hospitality, while locking a dream door gently reminds you to protect your home peace.',
        otherCulture: 'Roman (Janus) Tradition',
        otherMeaning: 'Romans dedicated doorways to Janus, the two-faced guardian looking both at the ending past and entering future.'
      },
      questions: [
        'What new opportunity is knocking that I hesitate to open?',
        'Where do I need to close—and lock—an unhealthy boundary?',
        'If I stepped through this door calmly, what would change?'
      ],
      related: ['Crossroads', 'Bridge', 'Cages'],
      myMeaning: ''
    },
    {
      id: 'dragon',
      name: 'Dragon',
      letter: 'D',
      category: 'Animals',
      quickMeaning: 'A dragon represents fierce inner power, a daunting obstacle guarding treasure, and untamed passion.',
      ifScared: 'Fleeing a fire-breathing dragon points to facing an intimidating challenge or fiery anger that feels too big to handle.',
      ifCalm: 'Befriending or flying with a dragon reveals mastering intense power, courage, and wise protection.',
      jungian: 'In Jungian myth, the dragon guards the "treasure hard to attain"—you cannot win maturity and confidence without courageously facing what intimidates you.',
      freudian: 'Freud viewed mythical monsters as magnified versions of fierce anger, ambition, or strict fears looming from early life.',
      cultural: {
        trinidad: 'In Trinidad Carnival, dragon mas ("Fancy Dragon") turns fierce fire into bold artistry, strength, and commanding presence.',
        otherCulture: 'Chinese Tradition',
        otherMeaning: 'Unlike Western fire-beasts, the Chinese dragon is an auspicious symbol of wisdom, rain, vitality, and noble power.'
      },
      questions: [
        'What big, scary challenge is actually guarding the growth I want most?',
        'Is my anger acting like wild fire instead of focused strength?',
        'What treasure lies on the other side of facing this fear?'
      ],
      related: ['Alligator', 'Devil', 'Bear'],
      myMeaning: ''
    },
    {
      id: 'drowning',
      name: 'Drowning',
      letter: 'D',
      category: 'Actions & Events',
      quickMeaning: 'Drowning signals feeling completely submerged by grief, stress, debt, or unspoken emotions.',
      ifScared: 'Gasping under dark water reflects panic, overwhelm, and carrying too much alone without coming up for air.',
      ifCalm: 'Realizing you can breathe underwater marks a startling breakthrough—learning to stay calm inside deep feelings.',
      jungian: 'To Jungians, drowning means the conscious ego is temporarily swamped by unconscious emotion, calling urgently for grounding and support.',
      freudian: 'Freud saw suffocation and drowning dreams as intense anxiety, feeling smothered by expectations, or suppressed panic.',
      cultural: {
        trinidad: 'In island dream talk, struggling in deep water warns you are over your head in stress or commitments—reach out for help and pull back to shore.',
        otherCulture: 'Global Psychological Lore',
        otherMeaning: 'Across traditions worldwide, water overwhelm dreams spike during life crises as an urgent signal to surface and ask for support.'
      },
      questions: [
        'What responsibilities or emotions am I currently "in over my head" with?',
        'What is stopping me from asking someone for a lifeline right now?',
        'What single task can I drop today so I can breathe easier?'
      ],
      related: ['Beach', 'Bath', 'Dolphin'],
      myMeaning: ''
    },
    {
      id: 'drum',
      name: 'Drum',
      letter: 'D',
      category: 'Objects & Symbols',
      quickMeaning: 'A drum echoes your inner heartbeat, rising urgency, community spirit, and speaking with bold rhythm.',
      ifScared: 'Pounding, overwhelming drums can signal rising tension, panic, or feeling pressured to march to someone else’s beat.',
      ifCalm: 'Steady rhythmic drumming awakens grounding, shared celebration, and centered focus.',
      jungian: 'Rhythm touches older layers of the psyche than words—reconnecting mind with bodily heartbeat and collective vitality.',
      freudian: 'Freud linked rhythmic beats to bodily pulse, emotional excitement, and natural urgency.',
      cultural: {
        trinidad: 'In Trinidad—home of tassa, Orisha drums, African djembe, and steelpan rhythm—drums in dreams call to community, spiritual awakening, and bold ancestral heartbeat.',
        otherCulture: 'Siberian & Indigenous Shamanic Lore',
        otherMeaning: 'Many Indigenous traditions call the drum the "horse" that carries focus across calm rhythms into deep reflection.'
      },
      questions: [
        'What urgent truth is beating louder inside me lately?',
        'Am I marching to my own steady beat or rushing to keep up with others?',
        'How can I reconnect with community and joyful rhythm?'
      ],
      related: ['Dancing', 'Clock', 'Blood'],
      myMeaning: ''
    },
    {
      id: 'dust',
      name: 'Dust',
      letter: 'D',
      category: 'Nature & Elements',
      quickMeaning: 'Dust points to neglected dreams, stale routines, or petty clutter clouding something that once shined.',
      ifScared: 'Choking in thick dust reflects feeling suffocated by old habits, nagging details, or forgotten promises.',
      ifCalm: 'Sweeping dust calmly away points to fresh clarity, spring-cleaning your mind, and renewing neglected talents.',
      jungian: 'Dust gathers where attention has wandered; brushing it off symbolizes waking up sleeping potential inside neglected corners of life.',
      freudian: 'Freud saw dust and grime as small reminders of things swept under the rug that still ask to be noticed.',
      cultural: {
        trinidad: 'In Caribbean housekeeping wisdom, sweeping away dream dust signals clearing stale energy and preparing your home for fresh blessings.',
        otherCulture: 'Zen Buddhist Tradition',
        otherMeaning: 'Zen teaching speaks often of wiping dust from the mirror of the mind so clear awareness shines through naturally.'
      },
      questions: [
        'What talent, goal, or relationship has gathered dust from neglect?',
        'What old resentment am I sweeping under the rug instead of clearing out?',
        'What small cleanup would instantly clear my head today?'
      ],
      related: ['Attic', 'Ashes', 'Desert'],
      myMeaning: ''
    },
    {
      id: 'dying',
      name: 'Dying / Feeling Yourself Fade',
      letter: 'D',
      category: 'Actions & Events',
      quickMeaning: 'Dreaming of dying symbolizes shedding an old ego, severe exhaustion, or standing at the brink of a total reset.',
      ifScared: 'Fear while fading signals burnout, helplessness, or terror of losing control over an important role.',
      ifCalm: 'Peaceful surrender points to deep relief, humility, and letting an old struggle end so a calmer life can begin.',
      jungian: 'Jung emphasized that the psyche must repeatedly let outdated versions of the ego "die" so authentic maturity and wholeness can grow.',
      freudian: 'Freud viewed dying dreams as signals of overwhelming exhaustion or longing to escape unbearable daily strain.',
      cultural: {
        trinidad: 'In Trinidad folk talk, dreaming you are dying is often treated as a wake-up call to guard your health, drop heavy stress, and step into a fresh lease on life.',
        otherCulture: 'Alchemical & Mystic Lore',
        otherMeaning: 'Mystical traditions worldwide describe ego-death as passing through winter silence before spring begins.'
      },
      questions: [
        'What exhausting role or expectation feels like it is draining the life out of me?',
        'What part of my old identity am I actually ready to let go of?',
        'If I started fresh tomorrow with lighter baggage, what would change first?'
      ],
      related: ['Death', 'Dead Person', 'Ashes'],
      myMeaning: ''
    }
  ];

  const CATEGORIES = Array.from(new Set(DREAM_SYMBOLS.map((s) => s.category))).sort();
  const LETTERS = ['A', 'B', 'C', 'D'];

  function filter(options) {
    const opts = options || {};
    const q = String(opts.query || '').trim().toLowerCase();
    const letter = String(opts.letter || 'ALL').toUpperCase();
    const category = String(opts.category || 'ALL');

    return DREAM_SYMBOLS.filter((sym) => {
      if (letter !== 'ALL' && sym.letter !== letter) return false;
      if (category !== 'ALL' && sym.category !== category) return false;
      if (q) {
        const hay = [
          sym.name,
          sym.category,
          sym.quickMeaning,
          sym.ifScared,
          sym.ifCalm,
          sym.jungian,
          sym.freudian,
          sym.cultural.trinidad,
          sym.cultural.otherCulture,
          sym.cultural.otherMeaning,
          sym.related.join(' ')
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getById(id) {
    return DREAM_SYMBOLS.find((s) => s.id === id) || null;
  }

  function getByName(name) {
    const clean = String(name || '').trim().toLowerCase();
    return (
      DREAM_SYMBOLS.find((s) => s.name.toLowerCase() === clean) ||
      DREAM_SYMBOLS.find((s) => s.name.toLowerCase().includes(clean)) ||
      null
    );
  }

  const DREAM_SYMBOLS_LIB = {
    symbols: DREAM_SYMBOLS,
    letters: LETTERS,
    categories: CATEGORIES,
    filter,
    getById,
    getByName
  };

  if (root) {
    root.DREAM_SYMBOLS = DREAM_SYMBOLS;
    root.DREAM_SYMBOLS_LIB = DREAM_SYMBOLS_LIB;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DREAM_SYMBOLS_LIB;
  }
})(typeof window !== 'undefined' ? window : globalThis);
