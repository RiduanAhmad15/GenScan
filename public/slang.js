// GenScan slang dictionary + offline engine.
// Shared by the browser (ES module) and the Cloudflare Worker (bundled by wrangler).
// g: "z" = Gen Z, "a" = Gen Alpha, "b" = used by both.  h = heat (0–100).  r = rarity.

export const DICT_VERSION = "2026.12.2";

export const SLANG = [
  // ───────────── GEN Z ─────────────
  { t: "no cap", g: "z", m: "For real; I'm not lying.", std: "honestly", ex: "This ramen is the best in town, no cap.", o: "AAVE / hip-hop — “cap” means a lie.", p: ["TikTok", "X"], h: 78, r: "rare", e: "🧢" },
  { t: "cap", g: "z", m: "A lie, or lying.", std: "a lie", ex: "He said he finished the essay? That's cap.", o: "AAVE / hip-hop.", p: ["TikTok", "X"], h: 64, r: "common", e: "🙅", re: "(?:that['’]?s|is|sounds like|so much) cap|^cap(?=[.!]|$)" },
  { t: "bet", g: "z", m: "Okay, deal, sounds good.", std: "okay, deal", ex: "“Movie at 8?” “Bet.”", o: "AAVE.", p: ["Texting", "TikTok"], h: 70, r: "common", e: "🤝", re: "^bet|bet(?=\\s*[.!,?]|\\s*$)" },
  { t: "slay", g: "z", m: "To do something amazingly well.", std: "do amazingly well", ex: "You slayed that presentation.", o: "Black and LGBTQ+ ballroom culture.", p: ["TikTok", "Instagram"], h: 72, r: "rare", e: "💅", alt: ["slayed", "slays", "slaying"] },
  { t: "lowkey", g: "z", m: "Kind of; quietly; a little bit.", std: "kind of", ex: "I'm lowkey tired of this song.", o: "Hip-hop slang, mainstream by the 2010s.", p: ["Texting", "TikTok"], h: 69, r: "common", e: "🤫", alt: ["low key", "low-key"] },
  { t: "highkey", g: "z", m: "Openly; very much.", std: "very much", ex: "I highkey want that jacket.", o: "Opposite of “lowkey”.", p: ["Texting", "X"], h: 52, r: "common", e: "📢", alt: ["high key", "high-key"] },
  { t: "bussin", g: "z", m: "Really good — usually about food.", std: "really good", ex: "Grandma's rendang is bussin.", o: "AAVE.", p: ["TikTok", "YouTube"], h: 60, r: "common", e: "🍜", alt: ["bussin'", "bussing"] },
  { t: "it's giving", g: "z", m: "It has the vibe of…; it looks like…", std: "it feels like", ex: "This outfit? It's giving CEO.", o: "Ballroom and drag culture.", p: ["TikTok", "Instagram"], h: 74, r: "rare", e: "✨", alt: ["its giving"] },
  { t: "delulu", g: "z", m: "Playfully delusional; hoping for the unrealistic.", std: "unrealistically hopeful", ex: "I'm delulu enough to think I'll finish all my homework tonight.", o: "K-pop fandoms.", p: ["TikTok", "X"], h: 68, r: "rare", e: "🦄" },
  { t: "ate", g: "z", m: "Did it perfectly (often “ate and left no crumbs”).", std: "did it perfectly", ex: "She ate that dance routine and left no crumbs.", o: "Black and queer culture.", p: ["TikTok", "Instagram"], h: 76, r: "rare", e: "🍽️", re: "ate and left no crumbs|ate that|(?<=(?:she|he|they|you|we|i|u) )ate(?=\\s*[.!,?]|\\s*$)|^ate(?=[.!]|$)" },
  { t: "mid", g: "b", m: "Average, mediocre, nothing special.", std: "mediocre", ex: "The sequel was mid.", o: "Hip-hop, then gaming and TikTok.", p: ["TikTok", "Gaming"], h: 66, r: "common", e: "😐", re: "mid(?![\\w-])" },
  { t: "the ick", g: "z", m: "A sudden turn-off about someone.", std: "a sudden turn-off", ex: "He chewed with his mouth open — instant ick.", o: "Popularised by UK reality TV.", p: ["TikTok", "Instagram"], h: 55, r: "common", e: "🤢", alt: ["ick"] },
  { t: "rent free", g: "z", m: "Something you can't stop thinking about.", std: "constantly on my mind", ex: "That song lives rent free in my head.", o: "Internet slang, 2010s.", p: ["X", "TikTok"], h: 58, r: "common", e: "🏠", alt: ["rent-free"] },
  { t: "understood the assignment", g: "z", m: "Did exactly what was needed — and did it brilliantly.", std: "did exactly what was needed", ex: "The decorator understood the assignment.", o: "TikTok, 2021.", p: ["TikTok"], h: 57, r: "rare", e: "📝" },
  { t: "main character", g: "z", m: "Acting like the star of your own movie.", std: "the centre of attention", ex: "Walking in the rain with headphones on — main character energy.", o: "TikTok, 2020.", p: ["TikTok", "Instagram"], h: 61, r: "rare", e: "🎬", alt: ["main character energy"] },
  { t: "iykyk", g: "z", m: "If you know, you know — an inside joke.", std: "it's an inside joke", ex: "That one teacher's ‘quick question’… iykyk.", o: "Internet acronym.", p: ["Instagram", "TikTok"], h: 50, r: "common", e: "🤐" },
  { t: "bestie", g: "z", m: "Friend — also used warmly with strangers.", std: "friend", ex: "Bestie, you dropped your keys.", o: "Internet slang.", p: ["TikTok", "Texting"], h: 63, r: "common", e: "🫶" },
  { t: "periodt", g: "z", m: "End of discussion; that's final.", std: "and that's final", ex: "Pineapple doesn't belong on pizza, periodt.", o: "AAVE.", p: ["X", "TikTok"], h: 48, r: "common", e: "🛑", alt: ["period."] },
  { t: "situationship", g: "z", m: "A romantic connection with no clear label.", std: "an undefined relationship", ex: "Are we dating or is this a situationship?", o: "Dating slang, 2010s.", p: ["TikTok", "Instagram"], h: 58, r: "common", e: "🌫️" },
  { t: "hits different", g: "z", m: "Feels unusually special or better than usual.", std: "feels special", ex: "Iced milo after a run hits different.", o: "Internet slang, 2019.", p: ["TikTok", "X"], h: 54, r: "common", e: "💥" },
  { t: "stan", g: "z", m: "To be a huge fan of someone.", std: "am a huge fan of", ex: "I stan this teacher.", o: "From Eminem's 2000 song “Stan”.", p: ["X", "Fandoms"], h: 49, r: "common", e: "📣", alt: ["stans", "stanning"] },
  { t: "spill the tea", g: "z", m: "Share the gossip.", std: "tell me the gossip", ex: "Okay, spill the tea — what happened?", o: "Drag culture.", p: ["TikTok", "YouTube"], h: 53, r: "common", e: "🍵", alt: ["the tea"] },
  { t: "salty", g: "z", m: "Bitter or upset, usually over something small.", std: "bitter", ex: "He's still salty about losing.", o: "Older sailor slang, revived online.", p: ["Gaming", "X"], h: 45, r: "common", e: "🧂" },
  { t: "say less", g: "z", m: "Got it, no need to explain further.", std: "understood", ex: "“Free food in the lounge.” “Say less.”", o: "AAVE.", p: ["Texting"], h: 51, r: "common", e: "🤌" },
  { t: "glow up", g: "z", m: "A big positive transformation.", std: "a big transformation", ex: "Her glow up since Sec 1 is unreal.", o: "Hip-hop slang.", p: ["TikTok", "Instagram"], h: 56, r: "common", e: "🌟", alt: ["glow-up", "glowed up"] },
  { t: "era", g: "z", m: "A phase of life (“in my ___ era”).", std: "phase", ex: "I'm in my gym era.", o: "Popularised by Taylor Swift's Eras Tour.", p: ["TikTok", "Instagram"], h: 62, r: "common", e: "📅", re: "in (?:my|his|her|their|our|your) \\w+ era" },
  { t: "slaps", g: "z", m: "Is excellent — usually music.", std: "is excellent", ex: "This playlist slaps.", o: "West Coast hip-hop.", p: ["TikTok", "Spotify"], h: 47, r: "common", e: "🎧", re: "slaps(?![\\w])" },
  { t: "it's so over", g: "z", m: "Things are hopeless (dramatic, jokey).", std: "it's hopeless", ex: "Exam's tomorrow and I haven't started. It's so over.", o: "X / TikTok, paired with “we're so back”.", p: ["X", "TikTok"], h: 59, r: "rare", e: "🫠", alt: ["we're so back"] },
  { t: "very demure", g: "z", m: "Modest, polite, low-key classy (often ironic).", std: "modest and polite", ex: "Wearing a cardigan to the meeting — very mindful, very demure.", o: "TikTok, 2024.", p: ["TikTok"], h: 44, r: "common", e: "🎀", alt: ["demure"] },
  { t: "deadass", g: "z", m: "Seriously; I mean it.", std: "seriously", ex: "Deadass, I'm leaving at 5.", o: "New York City slang.", p: ["X", "Texting"], h: 46, r: "common", e: "😑", note: "NYC origin; a bit crude for formal settings." },
  { t: "simp", g: "z", m: "Someone overly eager to please a crush.", std: "someone trying too hard to impress", ex: "Buying her three coffees? Simp behaviour.", o: "Hip-hop, then streaming.", p: ["Twitch", "TikTok"], h: 43, r: "common", e: "🥺" },
  { t: "extra", g: "z", m: "Over the top, dramatic.", std: "over the top", ex: "A fog machine for a birthday? So extra.", o: "Mainstream since the 2000s.", p: ["Texting"], h: 40, r: "common", e: "🎭", re: "(?<=(?:so|too|being|is|was) )extra(?=\\s*[.!,?]|\\s*$)" },
  { t: "clock it", g: "z", m: "To notice or call something out.", std: "notice it", ex: "I clocked that fake smile instantly.", o: "Ballroom culture.", p: ["TikTok"], h: 50, r: "common", e: "⏰", alt: ["clocked"] },

  // ───────────── SHARED ─────────────
  { t: "rizz", g: "b", m: "Charm or flirting skill.", std: "charm", ex: "He talked to her for five minutes — unspoken rizz.", o: "Streamer Kai Cenat; Oxford Word of the Year 2023.", p: ["Twitch", "TikTok", "YouTube"], h: 88, r: "holo", e: "😏", alt: ["rizzed"] },
  { t: "sus", g: "b", m: "Suspicious, shady.", std: "suspicious", ex: "You ate the last cookie? Sus.", o: "Older slang, supercharged by the game Among Us.", p: ["Gaming", "TikTok"], h: 65, r: "common", e: "🕵️" },
  { t: "fr", g: "b", m: "For real; seriously.", std: "seriously", ex: "This homework is long fr.", o: "Texting abbreviation.", p: ["Texting", "TikTok"], h: 71, r: "common", e: "💯", alt: ["fr fr", "for real for real"] },
  { t: "ong", g: "b", m: "On God — I swear.", std: "I swear", ex: "I didn't touch it, ong.", o: "AAVE.", p: ["Texting", "TikTok"], h: 60, r: "common", e: "🙏" },
  { t: "W", g: "b", m: "A win; something great.", std: "a win", ex: "Free period? Huge W.", o: "Gaming and sports.", p: ["Gaming", "Twitch"], h: 73, r: "common", e: "🏆", cs: true },
  { t: "L", g: "b", m: "A loss; something bad.", std: "a loss", ex: "Rain on sports day — massive L.", o: "Gaming and sports.", p: ["Gaming", "Twitch"], h: 67, r: "common", e: "📉", cs: true },
  { t: "GOAT", g: "b", m: "Greatest Of All Time.", std: "the greatest of all time", ex: "Mum's sambal is the GOAT.", o: "Sports slang.", p: ["Sports", "X"], h: 64, r: "rare", e: "🐐", alt: ["goated"] },
  { t: "touch grass", g: "b", m: "Go outside and take a break from the internet.", std: "go outside and take a break", ex: "You've been online 9 hours — touch grass.", o: "Gaming and X.", p: ["X", "Gaming"], h: 57, r: "common", e: "🌱" },
  { t: "NPC", g: "b", m: "Someone acting on autopilot, without original thoughts.", std: "someone acting on autopilot", ex: "He just repeats what everyone says — total NPC.", o: "Video games (non-player character).", p: ["Gaming", "TikTok"], h: 62, r: "rare", e: "🤖", cs: true },
  { t: "cooked", g: "b", m: "Doomed; in big trouble.", std: "doomed", ex: "Test in 10 minutes and I didn't study. I'm cooked.", o: "Internet slang, 2023–24.", p: ["TikTok", "YouTube"], h: 82, r: "rare", e: "🍳", note: "Opposite of “let him cook”.", re: "(?<=(?:i['’]?m|we['’]?re|you['’]?re|he['’]?s|she['’]?s|they['’]?re|so|is|are|get|be|totally|actually) )cooked" },
  { t: "let him cook", g: "b", m: "Let them keep going — they're onto something good.", std: "let them keep going", ex: "Weird strategy, but let him cook.", o: "Sports and streaming.", p: ["Twitch", "TikTok"], h: 70, r: "rare", e: "👨‍🍳", alt: ["let her cook", "let them cook", "let me cook"] },
  { t: "crash out", g: "b", m: "Lose your temper or make a reckless decision.", std: "lose control", ex: "Don't crash out over one bad grade.", o: "AAVE; huge in 2024–25.", p: ["TikTok", "YouTube"], h: 79, r: "rare", e: "💢", alt: ["crashed out", "crashing out", "crashout"] },
  { t: "lock in", g: "b", m: "Focus seriously.", std: "focus", ex: "Exams next week — time to lock in.", o: "Sports, then TikTok.", p: ["TikTok", "Gaming"], h: 72, r: "common", e: "🔒", alt: ["locked in", "locking in"] },
  { t: "brainrot", g: "b", m: "Mindless, addictive internet content — and its effect on you.", std: "mindless internet content", ex: "I watched brainrot for three hours.", o: "Oxford Word of the Year 2024.", p: ["TikTok", "YouTube Shorts"], h: 83, r: "holo", e: "🧠", alt: ["brain rot"] },
  { t: "fire", g: "b", m: "Excellent, amazing.", std: "excellent", ex: "These shoes are fire.", o: "Hip-hop slang.", p: ["TikTok", "Instagram"], h: 55, r: "common", e: "🔥", re: "(?<=(?:is|are|was|so|looks?|that['’]?s|straight|lowkey|kinda) )fire" },
  { t: "tweaking", g: "b", m: "Acting irrational or overreacting.", std: "overreacting", ex: "You think I'm mad? You're tweaking.", o: "AAVE.", p: ["TikTok"], h: 61, r: "common", e: "🌀", alt: ["tweakin"] },
  { t: "sheesh", g: "b", m: "Wow — said when impressed.", std: "wow", ex: "Full marks? Sheeeesh.", o: "Hip-hop / streamers.", p: ["TikTok", "Twitch"], h: 49, r: "common", e: "😮", alt: ["sheeesh", "sheeeesh"] },

  // ───────────── GEN ALPHA ─────────────
  { t: "skibidi", g: "a", m: "A nonsense word: can mean cool, bad or weird depending on context.", std: "weird", ex: "Why is your drawing so skibidi?", o: "YouTube series “Skibidi Toilet” (2023).", p: ["YouTube Shorts", "Roblox"], h: 85, r: "holo", e: "🌀", note: "Meaning flips with context — often used just to be silly." },
  { t: "sigma", g: "a", m: "Cool, independent, doing their own thing (often ironic).", std: "cool and independent", ex: "He ate lunch alone reading a book — sigma.", o: "Internet memes, 2022–23.", p: ["YouTube Shorts", "TikTok"], h: 80, r: "rare", e: "🐺" },
  { t: "Ohio", g: "a", m: "Weird, cursed, bizarre (“only in Ohio”).", std: "really weird", ex: "A cat driving a scooter? That's so Ohio.", o: "“Only in Ohio” memes, 2022.", p: ["TikTok", "YouTube Shorts"], h: 66, r: "common", e: "🌽", note: "A meme — not about the real US state.", re: "(?:so|very|only in|how|kinda|lowkey|that['’]?s) Ohio|Ohio (?:ahh|vibes|moment|energy)" },
  { t: "aura", g: "a", m: "Cool points — you gain or lose them (“+1000 aura”).", std: "cool points", ex: "Tripped in front of the class: −500 aura.", o: "TikTok, 2024.", p: ["TikTok", "YouTube Shorts"], h: 90, r: "holo", e: "🌈", alt: ["\\+\\d+ aura", "-\\d+ aura", "−\\d+ aura"] },
  { t: "aura farming", g: "a", m: "Deliberately acting cool to look good.", std: "showing off to look cool", ex: "Sunglasses indoors? He's aura farming.", o: "Viral boat-racing kid clip, 2025.", p: ["TikTok", "YouTube Shorts"], h: 87, r: "holo", e: "🚣" },
  { t: "fanum tax", g: "a", m: "Taking a bite of someone else's food.", std: "taking some of your food", ex: "I'm taking a fry — fanum tax.", o: "Streamer Fanum (AMP).", p: ["Twitch", "TikTok"], h: 70, r: "rare", e: "🍟", alt: ["fanum taxed"] },
  { t: "mewing", g: "a", m: "A jawline trend; also the “shh” gesture meaning “can't talk right now”.", std: "staying quiet", ex: "Teacher asked him a question but he was mewing.", o: "Jawline-posture videos on TikTok.", p: ["TikTok", "YouTube Shorts"], h: 63, r: "common", e: "🤫" },
  { t: "mogging", g: "a", m: "Outshining someone (in looks or status).", std: "outshining", ex: "His new haircut is mogging everyone.", o: "Online looks culture.", p: ["TikTok"], h: 60, r: "common", e: "🦁", alt: ["mog", "mogged", "mogs"] },
  { t: "glazing", g: "a", m: "Over-praising someone.", std: "over-praising", ex: "Stop glazing the teacher, bro.", o: "Streaming slang, 2024.", p: ["Twitch", "TikTok"], h: 77, r: "rare", e: "🍩", re: "glaz(?:ing|e|ed)(?= (?:the|him|her|them|me|you|us|it)|\\s*[.!,?]|\\s*$)" },
  { t: "chat", g: "a", m: "Talking to everyone like a streamer talks to their live chat.", std: "everyone", ex: "Chat, is this real?", o: "Twitch / livestream culture.", p: ["Twitch", "YouTube"], h: 75, r: "rare", e: "💬", re: "chat is this real|^chat(?=,)|(?<=[.!?] )chat(?=,)" },
  { t: "6 7", g: "a", m: "A viral chant with a hand-juggle gesture — no real meaning.", std: "(a random meme — no real meaning)", ex: "“What's your score?” “6 7!” 🤷", o: "Skrilla's song “Doot Doot (6 7)” + basketball edits; Dictionary.com Word of the Year 2025.", p: ["TikTok", "YouTube Shorts", "School"], h: 95, r: "holo", e: "🤹", re: "6 ?7(?! ?\\d)|six seven|6-7(?!\\d)" },
  { t: "tuff", g: "a", m: "Cool or impressive.", std: "impressive", ex: "That skateboard trick was tuff.", o: "Alt spelling of “tough”.", p: ["TikTok", "Roblox"], h: 68, r: "common", e: "🛹" },
  { t: "chopped", g: "a", m: "Unattractive, or ruined.", std: "not good-looking", ex: "My haircut came out chopped.", o: "AAVE; viral 2025.", p: ["TikTok"], h: 74, r: "common", e: "✂️", note: "Can be hurtful — better used about things than people.", re: "(?<=(?:is|are|was|so|looks?|came out|lowkey|kinda|got) )chopped" },
  { t: "bombastic side eye", g: "a", m: "A dramatic, judgy look.", std: "a judgmental look", ex: "When the teacher says “group project”: bombastic side eye.", o: "TikTok sound, 2023.", p: ["TikTok"], h: 52, r: "common", e: "👀" },
  { t: "goofy ahh", g: "a", m: "Silly or ridiculous.", std: "ridiculous", ex: "That goofy ahh dance had me crying.", o: "AAVE-influenced meme phrase.", p: ["TikTok", "YouTube Shorts"], h: 64, r: "common", e: "🤪", note: "“Ahh” stands in for a swear word — mildly crude." },
  { t: "rizzler", g: "a", m: "Someone with loads of charm.", std: "a smooth charmer", ex: "He's the rizzler of our class.", o: "From “rizz”.", p: ["TikTok", "Roblox"], h: 66, r: "rare", e: "🕺" },
  { t: "unc", g: "a", m: "Someone acting old or out of touch.", std: "someone acting old", ex: "You don't know what 6 7 means? Okay unc.", o: "AAVE (“uncle”), viral 2025.", p: ["TikTok"], h: 76, r: "rare", e: "👴", alt: ["unc status"] },
  { t: "skill issue", g: "a", m: "Your failure is just a lack of skill.", std: "you just need more practice", ex: "Lost again? Skill issue.", o: "Gaming trash-talk.", p: ["Gaming", "Roblox"], h: 62, r: "common", e: "🎮" },
  { t: "Italian brainrot", g: "a", m: "Absurd AI-made meme characters with fake-Italian names.", std: "(absurd meme characters)", ex: "My brother only talks in Italian brainrot now.", o: "TikTok, 2025 (“Tung Tung Tung Sahur”, “Ballerina Cappuccina”).", p: ["TikTok", "Roblox"], h: 84, r: "holo", e: "🍝", alt: ["tung tung tung sahur", "tralalero tralala", "ballerina cappuccina"] },
  { t: "bruh", g: "a", m: "Disbelief or disappointment.", std: "seriously?", ex: "Bruh, the Wi-Fi died again.", o: "Older slang, meme-revived.", p: ["YouTube", "Gaming"], h: 58, r: "common", e: "😩", alt: ["bruhh"] },

  // ───────────── SET 2 (v1.1) ─────────────
  { t: "ngl", g: "z", m: "Not gonna lie — honestly.", std: "honestly", ex: "Ngl, this homework is kinda fun.", o: "Texting acronym.", p: ["Texting", "TikTok"], h: 72, r: "common", e: "🫢" },
  { t: "tbh", g: "z", m: "To be honest.", std: "to be honest", ex: "Tbh I liked the first season more.", o: "Texting acronym.", p: ["Texting", "Instagram"], h: 55, r: "common", e: "🗣️" },
  { t: "it's the ___ for me", g: "z", m: "Pointing out the one detail that stands out (good or bad).", std: "what stands out to me is", ex: "It's the confidence for me.", o: "AAVE / Black Twitter.", p: ["X", "TikTok"], h: 52, r: "common", e: "👉", re: "it['’]?s the [\\w' ]{1,25} for me" },
  { t: "pick me", g: "z", m: "Someone who seeks approval by putting others down.", std: "an approval seeker", ex: "“I'm not like other girls” — pick me energy.", o: "TikTok, 2020.", p: ["TikTok"], h: 48, r: "common", e: "🙋", re: "pick[- ]me(?= girl| boy| energy|\\s*[.!,?]|\\s*$)" },
  { t: "gatekeep", g: "z", m: "Keeping something (a café, a song) to yourself so it stays exclusive.", std: "keep it to yourself", ex: "Don't gatekeep — where'd you get that bag?", o: "Internet slang.", p: ["TikTok", "Instagram"], h: 54, r: "common", e: "🚧", re: "gatekeep(?:ing|ed|s)?" },
  { t: "red flag", g: "z", m: "A warning sign about someone.", std: "a warning sign", ex: "He was rude to the waiter — red flag.", o: "Old idiom, huge in dating TikTok.", p: ["TikTok", "X"], h: 66, r: "common", e: "🚩", alt: ["red flags"] },
  { t: "green flag", g: "z", m: "A good sign about someone.", std: "a good sign", ex: "She remembers your birthday — green flag.", o: "Opposite of “red flag”.", p: ["TikTok"], h: 58, r: "common", e: "✅", alt: ["green flags"] },
  { t: "beige flag", g: "z", m: "A quirky, harmless trait — not good, not bad.", std: "a harmless quirk", ex: "He names every houseplant — beige flag.", o: "TikTok, 2023.", p: ["TikTok"], h: 41, r: "rare", e: "🏳️", alt: ["beige flags"] },
  { t: "caught in 4K", g: "z", m: "Caught red-handed — with proof.", std: "caught red-handed", ex: "Said you were sick, then posted from the beach? Caught in 4K.", o: "Internet slang, 2019.", p: ["X", "TikTok"], h: 56, r: "rare", e: "📸" },
  { t: "sending me", g: "z", m: "Making me laugh really hard.", std: "making me laugh so hard", ex: "This cat video is sending me.", o: "AAVE / Black Twitter.", p: ["X", "TikTok"], h: 53, r: "common", e: "🚀" },
  { t: "I'm dead", g: "z", m: "That's hilarious.", std: "that's hilarious", ex: "He walked into the glass door — I'm dead 💀", o: "Internet slang; often just “💀”.", p: ["Texting", "TikTok"], h: 60, r: "common", e: "💀", re: "i['’]?m dead|im dead|i'm deceased" },
  { t: "yeet", g: "z", m: "To throw something hard — or a hype shout.", std: "throw", ex: "He yeeted his phone onto the bed.", o: "Vine, 2014.", p: ["Vine", "TikTok"], h: 38, r: "common", e: "🫳", alt: ["yeeted", "yeeting"] },
  { t: "finna", g: "z", m: "Going to; about to.", std: "about to", ex: "I'm finna sleep after this.", o: "AAVE (“fixing to”).", p: ["X", "Texting"], h: 44, r: "common", e: "⏩" },
  { t: "snatched", g: "z", m: "Looking amazing; perfectly styled.", std: "looking amazing", ex: "Your outfit is snatched.", o: "Drag / ballroom culture.", p: ["Instagram", "TikTok"], h: 42, r: "common", e: "💃", re: "(?<=(?:is|was|looks?|so|looking|lowkey) )snatched" },
  { t: "shook", g: "z", m: "Shocked or shaken up.", std: "shocked", ex: "That plot twist? I'm shook.", o: "Mainstream internet slang.", p: ["X", "TikTok"], h: 40, r: "common", e: "😳", re: "(?<=(?:i['’]?m|so|was|got|i am|we['’]?re|still|lowkey) )shook" },
  { t: "Roman Empire", g: "z", m: "Something you think about constantly for no reason.", std: "something I think about all the time", ex: "That awkward thing I said in Sec 2 is my Roman Empire.", o: "TikTok trend, 2023.", p: ["TikTok", "Instagram"], h: 57, r: "rare", e: "🏛️", re: "(?:my|your|his|her|their|our|daily|personal) roman empire" },
  { t: "soft launch", g: "z", m: "Hinting at a new relationship online without showing their face.", std: "hinting at a new relationship", ex: "Two coffee cups in her story? Soft launch.", o: "Instagram culture.", p: ["Instagram", "TikTok"], h: 47, r: "common", e: "☕", re: "soft[- ]launch(?:ed|ing)?|hard[- ]launch(?:ed|ing)?" },
  { t: "-core", g: "z", m: "An aesthetic or vibe (cottagecore, gorpcore, blokecore…).", std: "style", ex: "Her room is full cottagecore.", o: "Tumblr, then TikTok.", p: ["TikTok", "Pinterest"], h: 46, r: "common", e: "🧺", re: "(?:cottage|goblin|gorp|bloke|fairy|barbie|norm|coquette|grandma|office)core" },
  { t: "pookie", g: "b", m: "A cute nickname for someone you love.", std: "sweetheart", ex: "Good morning, pookie!", o: "Older pet name, viral 2023.", p: ["TikTok", "Texting"], h: 59, r: "common", e: "🧸", alt: ["pookie bear"] },
  { t: "opp", g: "b", m: "An opponent or rival (often jokey).", std: "rival", ex: "The class next door? Opps.", o: "Chicago drill / AAVE.", p: ["TikTok", "YouTube"], h: 55, r: "common", e: "🥷", alt: ["opps"] },
  { t: "side quest", g: "b", m: "A random detour from your actual plans.", std: "a random detour", ex: "We went to buy milk and ended up on a side quest to the beach.", o: "Video-game term.", p: ["TikTok", "Gaming"], h: 63, r: "rare", e: "🗺️", alt: ["side quests"] },
  { t: "GG", g: "b", m: "Good game — or “it's over”.", std: "it's over", ex: "Forgot my homework at home. GG.", o: "Online gaming etiquette.", p: ["Gaming", "Twitch"], h: 61, r: "common", e: "🎮", cs: true },
  { t: "AFK", g: "b", m: "Away from keyboard — zoned out or gone.", std: "away", ex: "Sorry, I was AFK — what did the teacher say?", o: "Online gaming.", p: ["Gaming", "Discord"], h: 50, r: "common", e: "💤", cs: true },
  { t: "blud", g: "b", m: "Bro / mate — and “blud thinks…” to tease someone.", std: "bro", ex: "Blud thinks he's the main character.", o: "London (UK) slang.", p: ["TikTok", "YouTube"], h: 69, r: "rare", e: "🇬🇧", note: "UK origin — sounds different in Singapore or the US." },
  { t: "peak", g: "b", m: "The best it can be (“this is peak”).", std: "the best", ex: "This new album is peak.", o: "Internet slang, 2024.", p: ["TikTok", "X"], h: 71, r: "common", e: "⛰️", re: "(?<=(?:is|so|that['’]?s|was|lowkey|absolute|pure) )peak(?=\\s*[.!,?]|\\s*$)|peak (?:fiction|content)" },
  { t: "yap", g: "b", m: "To talk a lot — usually about nothing.", std: "talk too much", ex: "He's been yapping for 20 minutes.", o: "Old word, revived 2023–24.", p: ["TikTok", "YouTube"], h: 78, r: "rare", e: "🗯️", alt: ["yapping", "yapper", "yapped", "yapathon"] },
  { t: "fumble", g: "b", m: "To blow a great opportunity (“fumbled the bag”).", std: "waste a great chance", ex: "He had her number and never texted? Fumbled.", o: "American football → hip-hop.", p: ["TikTok", "X"], h: 64, r: "common", e: "🏈", re: "fumbl(?:e|ed|ing)(?: the bag)?" },
  { t: "rage bait", g: "b", m: "Content made on purpose to make you angry so you engage.", std: "content made to make you angry", ex: "Don't reply — that post is rage bait.", o: "Oxford Word of the Year 2025.", p: ["X", "TikTok", "YouTube"], h: 86, r: "holo", e: "🎣", re: "rage ?bait(?:ing|ed)?" },
  { t: "maxxing", g: "a", m: "Maximising something (sleepmaxxing, looksmaxxing).", std: "optimising", ex: "No phone after 10pm — I'm sleepmaxxing.", o: "Online self-improvement forums.", p: ["TikTok", "YouTube Shorts"], h: 73, r: "rare", e: "📈", re: "\\w+maxx(?:ing|ed)|maxxing" },
  { t: "hit the griddy", g: "a", m: "Do the Griddy celebration dance.", std: "do a celebration dance", ex: "He scored and hit the griddy.", o: "American football, then Fortnite.", p: ["Fortnite", "TikTok"], h: 51, r: "common", e: "🕺", re: "(?:hit|hitting|hits|hitted) the griddy|griddy" },
  { t: "bro thinks he's", g: "a", m: "Teasing someone acting like something they're not.", std: "he thinks he's", ex: "Bro thinks he's a pro chef because he made instant noodles.", o: "Meme captions, 2023.", p: ["TikTok", "YouTube Shorts"], h: 67, r: "common", e: "🤨", re: "(?:bro|blud) (?:really )?thinks (?:he|she)['’]?s" },
  { t: "jit", g: "a", m: "A young kid.", std: "kid", ex: "That jit is better at Fortnite than me.", o: "Florida / AAVE slang.", p: ["TikTok", "Gaming"], h: 49, r: "common", e: "🧒" },
  { t: "lore", g: "a", m: "Someone's backstory (“what's his lore?”).", std: "backstory", ex: "Why does he hate pineapples? Need the lore.", o: "Gaming and fandoms.", p: ["TikTok", "YouTube"], h: 65, r: "common", e: "📜" },
  { t: "final boss", g: "a", m: "The ultimate, most extreme version of something.", std: "the ultimate version", ex: "My grandma bargaining at the market is the final boss.", o: "Video games.", p: ["TikTok", "Gaming"], h: 62, r: "rare", e: "👹" },
  { t: "speedrun", g: "a", m: "Doing something really fast (on purpose or not).", std: "rush through", ex: "He speedran his homework in 10 minutes.", o: "Gaming speedrunning.", p: ["YouTube", "Twitch"], h: 54, r: "common", e: "⏱️", alt: ["speedran", "speedrunning", "speed run", "speed running"] },
  { t: "buff", g: "a", m: "Make something stronger (gaming).", std: "boost", ex: "Free snacks? The canteen got a buff.", o: "Game balance patches.", p: ["Gaming", "Roblox"], h: 45, r: "common", e: "💪", re: "(?:needs? a|got a|got|huge|massive|such a) buff|buffed(?! up)" },
  { t: "nerf", g: "a", m: "Make something weaker (gaming).", std: "weaken", ex: "They nerfed recess to 15 minutes.", o: "Game balance patches.", p: ["Gaming", "Roblox"], h: 47, r: "common", e: "🔻", alt: ["nerfed", "nerfing"] },
  { t: "noob", g: "a", m: "A beginner — or someone who's bad at something.", std: "beginner", ex: "I'm a noob at chess.", o: "Gaming (from “newbie”).", p: ["Roblox", "Minecraft"], h: 52, r: "common", e: "🐣", alt: ["noobs", "newb"] },
  { t: "sweaty", g: "a", m: "Trying way too hard (in a game or anything).", std: "trying too hard", ex: "This lobby is so sweaty.", o: "Gaming slang.", p: ["Fortnite", "Roblox"], h: 50, r: "common", e: "😓", re: "(?:so|such a|total|bunch of|these) sweat(?:y|s)?(?= lobby| players?| team|\\s*[.!,?]|\\s*$)|sweaty (?:lobby|player|team)" },
  { t: "absolute cinema", g: "a", m: "Something so dramatic or epic it feels like a movie.", std: "epic", ex: "The last-second goal? Absolute cinema.", o: "Meme of director Martin Scorsese, 2024.", p: ["TikTok", "X"], h: 75, r: "rare", e: "🎞️", alt: ["peak cinema"] },
  { t: "clanker", g: "a", m: "A jokey insult for a robot or AI.", std: "robot", ex: "The self-checkout froze again — useless clanker.", o: "Star Wars, viral again 2025.", p: ["TikTok", "X"], h: 80, r: "holo", e: "🤖", alt: ["clankers"] },
];

SLANG.forEach((s, i) => {
  s.id = s.t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x" + i;
  s.no = i + 1;
});

const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function rxFor(s) {
  if (s.re) return new RegExp("(?<![\\w])(?:" + s.re + ")(?![\\w])", s.cs ? "gm" : "gim");
  const forms = [s.t, ...(s.alt || [])].sort((a, b) => b.length - a.length);
  const parts = forms.map((f) => (/[\\*]/.test(f) ? f : esc(f).replace(/'/g, "['’]?")));
  return new RegExp("(?<![\\w])(?:" + parts.join("|") + ")(?![\\w])", s.cs ? "g" : "gi");
}
SLANG.forEach((s) => (s.rx = rxFor(s)));

export const GEN = {
  standard: { label: "Standard", short: "STD", emoji: "📘" },
  genz: { label: "Gen Z", short: "Z", emoji: "⚡" },
  genalpha: { label: "Gen Alpha", short: "α", emoji: "🌀" },
};
const genKey = (g) => (g === "z" ? "genz" : g === "a" ? "genalpha" : "both");

// Find slang terms in a text. Returns [{s, index, length}] without overlaps.
export function findSlang(text, only) {
  const hits = [];
  const list = [...SLANG].sort((a, b) => b.t.length - a.t.length);
  for (const s of list) {
    if (only && !(s.g === "b" || genKey(s.g) === only)) continue;
    s.rx.lastIndex = 0;
    let m;
    while ((m = s.rx.exec(text))) {
      const a = m.index, b = a + m[0].length;
      if (!hits.some((h) => a < h.index + h.length && b > h.index)) hits.push({ s, index: a, length: m[0].length, text: m[0] });
      if (m[0].length === 0) s.rx.lastIndex++;
    }
  }
  return hits.sort((x, y) => x.index - y.index);
}

// Auto-detect the source dialect. "ambiguous" means we must ask the user.
export function detect(text) {
  const hits = findSlang(text);
  let z = 0, a = 0, both = 0;
  for (const h of hits) {
    h.s.g === "z" ? z++ : h.s.g === "a" ? a++ : both++;
  }
  let guess;
  if (!z && !a && !both) guess = "standard";
  else if (z > a) guess = "genz";
  else if (a > z) guess = "genalpha";
  else guess = "ambiguous";
  return { guess, z, a, both, terms: hits.map((h) => h.s.id) };
}

export const words = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);

// ───────────── Offline (dictionary) translator ─────────────
// Used when the AI is unreachable. Simpler, but always works.

const ENCODE = [
  // [pattern, genz options, genalpha options, level]  level 1 = used even on Light
  [/\b(honestly|seriously|to be honest|for real|i'?m not lying|truly)\b/gi, ["no cap", "fr"], ["fr fr", "ong"], 1],
  [/\b(really|very|so|extremely) (good|tasty|delicious)\b/gi, ["bussin"], ["tuff"], 1],
  [/\b(amazing|awesome|excellent|fantastic|incredible|brilliant)\b/gi, ["fire", "elite"], ["tuff", "a W"], 1],
  [/\b(great|wonderful)\b/gi, ["fire"], ["W"], 2],
  [/\b(the best|the greatest)( of all time| ever)?\b/gi, ["the GOAT"], ["goated"], 1],
  [/\b(average|mediocre|so-so|nothing special|not that great|meh)\b/gi, ["mid"], ["mid"], 1],
  [/\b(terrible|awful|horrible|a disaster|a failure)\b/gi, ["an L", "so mid"], ["a massive L", "so Ohio"], 1],
  [/\b(weird|strange|bizarre|odd)\b/gi, ["unhinged"], ["so Ohio", "skibidi"], 1],
  [/\bsuspicious\b/gi, ["sus"], ["sus"], 1],
  [/\b(charm|charisma|flirting skills?)\b/gi, ["rizz"], ["rizz"], 1],
  [/\b(okay|ok|alright|sure|sounds good|deal)\b(?=[.!?,]|$)/gim, ["bet"], ["bet"], 2],
  [/\b(i agree|that'?s true|exactly|true)\b(?=[.!?,]|$)/gim, ["real", "facts"], ["real", "W take"], 2],
  [/\b(my )?(friend|buddy|pal)\b/gi, ["bestie"], ["bro"], 2],
  [/\b(delusional|unrealistic)\b/gi, ["delulu"], ["delulu"], 1],
  [/\b(did (really |very |so )?well|nailed it|did a great job|performed (really )?well)\b/gi, ["ate", "slayed"], ["cooked (in a good way)", "got +1000 aura"], 1],
  [/\b(confident|independent|cool)\b(?=[.!?,]|$)/gim, ["iconic"], ["sigma"], 2],
  [/\b(embarrassing|cringey|awkward)\b/gi, ["cringe"], ["−1000 aura"], 1],
  [/\b(in (big |so much )?trouble|doomed|done for)\b/gi, ["cooked"], ["cooked"], 1],
  [/\b(go outside|get some fresh air|take a break from (the internet|your phone|screens))\b/gi, ["touch grass"], ["touch grass"], 1],
  [/\b(lost (my|his|her|their) temper|freaked out|lost it)\b/gi, ["lost it"], ["crashed out"], 1],
  [/\b(flattering|sucking up to|over-praising|praising (him|her|them) too much)\b/gi, ["simping for"], ["glazing"], 1],
  [/\b(gossip|the news)\b/gi, ["the tea"], ["the lore"], 2],
  [/\b(focus|concentrate)\b/gi, ["lock in"], ["lock in"], 1],
  [/\b(kind of|sort of|a bit|somewhat|a little)\b/gi, ["lowkey"], ["lowkey"], 2],
  [/\bi can'?t stop thinking about ([^.!?,]+)/gi, ["$1 is living rent free in my head"], ["$1 is living in my head rent free"], 1],
  [/\b(jealous|bitter|upset)\b/gi, ["salty"], ["tweaking"], 2],
  [/\b(everyone|everybody|you guys|guys)\b/gi, ["y'all"], ["chat"], 2],
  [/\b(impressive|stylish|looks great)\b/gi, ["giving main character"], ["has aura"], 2],
  [/\b(wow)\b/gi, ["sheesh"], ["sheesh"], 2],
  [/\b(i understand|understood|got it)\b/gi, ["say less"], ["bet"], 2],
  [/\b(a win|a victory)\b/gi, ["a W"], ["a W"], 1],
];

const FLOURISH = {
  genz: { casual: [], funny: ["💀", "i'm crying 😭"], hype: ["LET'S GOOO 🔥", "we're so back ✨"], chaotic: ["no thoughts just vibes 🌀", "fr fr 💀😭"], wholesome: ["love that for you bestie 🫶", "✨"] },
  genalpha: { casual: [], funny: ["💀", "goofy ahh moment"], hype: ["+1000 aura 🔥", "chat this is a W"], chaotic: ["6 7 🤹", "chat is this real 💀"], wholesome: ["W human 🫶", "+100 aura for being nice"] },
};

function pick(arr, seed) { return arr[Math.abs(seed) % arr.length]; }
function hash(s) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; }
function tidy(t) {
  return t.replace(/\s+([.,!?])/g, "$1").replace(/\s{2,}/g, " ").replace(/\ban ([^aeiou\s])/gi, "a $1").trim();
}
function capFirst(t) { return t.replace(/(^\s*|[.!?]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase()); }

export function decode(text) {
  let out = text;
  const used = [];
  for (const h of findSlang(text).reverse()) {
    used.push(h.s);
    out = out.slice(0, h.index) + h.s.std + out.slice(h.index + h.length);
  }
  out = out.replace(/\b(one|an?|the|massive|huge|big|another|such) a (loss|win)\b/gi, "$1 $2")
    .replace(/\b(he|she|they|i|we|you)( just)? lose control\b/gi, "$1$2 lost control")
    .replace(/[💀😭🔥✨🫶🤹🌀]/gu, "").replace(/\s{2,}/g, " ");
  return { text: capFirst(tidy(out)), used: used.reverse() };
}

export function encode(text, to, intensity = "standard", vibe = "casual") {
  const seed = hash(text);
  let out = text, applied = 0;
  for (const [rx, zo, ao, lvl] of ENCODE) {
    if (intensity === "light" && (lvl > 1 || applied >= 2)) continue;
    out = out.replace(rx, (...args) => { applied++; return pick(to === "genz" ? zo : ao, seed + applied).replace(/\$(\d)/g, (_, n) => args[+n] || ""); });
  }
  if (to === "genz" && intensity !== "light") out = out.replace(/\.(\s|$)/g, (m, s) => (intensity === "chaos" ? s : "." + s));
  const fl = FLOURISH[to][vibe] || [];
  if (intensity !== "light" && fl.length) out = out.replace(/\s*$/, " " + pick(fl, seed));
  if (intensity === "chaos") {
    out = (to === "genz" ? "ngl " : "chat, ") + out.charAt(0).toLowerCase() + out.slice(1);
    if (fl.length > 1) out += " " + pick(fl, seed + 1);
    if (to === "genz") out = out.toLowerCase().replace(/\bgoat\b/g, "GOAT").replace(/\bw\b/g, "W").replace(/\bl\b/g, "L");
  }
  return tidy(out);
}

export function offlineTranslate(text, from, to, intensity, vibe) {
  let base = text, decoded = [];
  if (from !== "standard") { const d = decode(text); base = d.text; decoded = d.used; }
  const translation = to === "standard" ? base : encode(base, to, intensity, vibe);
  const terms = to === "standard" ? decoded : findSlang(translation).map((h) => h.s);
  const seen = new Set();
  const slang = terms.filter((s) => !seen.has(s.id) && seen.add(s.id)).map((s) => ({ term: s.t, meaning: s.m }));
  return { translation, slang, note: "", engine: "offline" };
}
