// ===========================================================
// Splatoon OC data — English
//
// One entry per character, keyed by the character id from
// data/oc-splatoon-common.js (color and type live there).
//
//   "Blade" : {
//       name: "Blade",
//       summary: ["paragraph one…", "paragraph two…"],
//       notes: ["…"],
//       relationships: [ {Axel: "…"} ],
//       variant: [ {casual: "…"} ]
//   }
//
// SUMMARIES are a list: each item is one paragraph. Paragraph
// spacing is added automatically — no <br> or <p> needed.
// (A single plain "text" summary still works too.)
//
// Relationship and variant ids stay the same in every language —
// only the text after the colon changes.
//
// LORE LINKS — [[title]] or [[title|shown text]] (see the
// lore helpers in oc-splatoon.js). How often to link:
//   - summary / notes: link the FIRST mention of each lore
//     entry in the whole section; later mentions stay plain.
//   - relationships: every relationship is its own paragraph,
//     so link the first mention IN EACH ONE, even if the same
//     word was already linked in another relationship.
//     Short forms count too: [[章魚軍團|軍團]], [[V8科研中心|V8]],
//     [[皇家同花順|RF]], [[Octarian Army|Army]].
//
// FALLBACK: any field (or whole character) left out here is
// shown from data/oc-splatoon-zhtw.js instead.
// ===========================================================

const SPLAT_CHARA_DATA_EN = {
    "Blade": {
        name: "Blade",
        summary: [
            "The protagonist of the main story in Splatoon 1. He moved to [[Inkopolis|Inkopolis City]] to live with his dad and sister due to family reasons. He was socially awkward and not very athletic, so he wasn't good at [[Splat Battle|splat games]] and never really fit in. The local teens saw him as the loser kid from out of town and often made fun of him by turning him into online memes. When Captain Cuttlefish secretly put him to the test, he showed quick thinking and resourcefulness and was chosen to become Agent 3 of the [[New Squidbeak Splatoon]]. He then found himself up against the [[Octarian Army]]. By the end of the adventure, he gained confidence and understood his own strengths. Later, he formed the splat team [[BBB]] with a few friends. And thanks to his success as an agent, he became an honorary member of [[OCTA]], and he often works with them as a volunteer.",
            "He gets nervous easily and isn't very brave, but he is a great leader with strong sense of justice. Overall, he's a pretty ordinary teenage boy. He's thoughtful and kind, and usually ends up being the peacemaker and the one who does all the hard work. He tends to have bad luck, so he's often seen facepalming or giving a \"why me\" look. After everything he's been through, he really values his friends and family. He apparently knows how to play a little guitar."
        ],
        notes: [
            "He represents the B button, which is why his name starts with B.",
            "He's about 14 y/o at the start of the Splatoon 1 main story (ME2015).",
            "His name was originally Brandon (from \"branch\"), meant to pair with his sister Hannah (from the Japanese \"hana\", meaning flower) because in Chinese, 花 (flower) + 枝 (branch) makes 花枝(squid). Later it was swapped for a name that felt more iconic.",
            "His first design was created in 2015 after Splatoon 1 was released. Back then, he was an edgy kid who tried very hard to act cool."
        ],
        relationships: [
            { Axel: "They met during the events in Splatoon 2, where a misunderstanding made them rivals for a while. They made up in the end and quickly became close friends." },
            { Edd: "They met during the events in the [[Deepsea Metro]]. Edd has never been very friendly and is hard to talk to, but they still help each other out, and Blade has always seen him as a friend." },
            { Yoni: "One of the few good friends he made around the time of Splatoon 1. Unlike most kids back then, Yoni never made fun of him. They get along really well and often hang out together." },
            { Xiu: "They met because of Axel. At first Blade wasn't used to how outgoing Xiu was, but they later became close friends. He often helps Xiu and Axel patch things up." },
            { Hannah: "His older sister. Since they lived apart for many years, he doesn't know her very well, and she seems to despise him for various reasons. He's never really known how to get along with her." },
            { Lance: "They met once when Lance came over to see Hannah, but didn't interact much. After seeing Lance play in matches, Blade came to really look up to him, and gets so nervous around him that he can't talk normally." },
            { Noir: "A boy he met while helping [[Octarians]] escape from underground. Seeing that Noir was very wary and had nowhere to go, Blade took him in and helped him adjust to life on the surface. They became good friends and are like family now, though Blade sometimes accidentally treats him like a pet." },
            { Cuttlefish: "At first Blade thought he was a weird old geezer with strange behavior, but after a few years of agent work, he slowly realized the Captain had been helping him grow the whole time. He cares about him a lot and sees him as family." }
        ],
        variant: [
            { casual: "Casual" },
            { agent3: "Agent 3" },
            { captain: "Captain" }
        ]
    },
    "Axel": {
        name: "Axel",
        summary: [
            "The protagonist of the main story in Splatoon 2. At the beginning, he was hanging out with the wrong crowd, and things got tense between him and his family. After a certain chain of events, he saw Blade as an enemy and chased after him and even agreed to work as Agent 4 of the [[New Squidbeak Splatoon]] just to catch him. Along the way, he ended up fighting the [[Octarian Army]]. The journey eventually made him rethink the way he had been acting. In the end, he cut ties with his previous friends, cleared things up with Blade, and made peace with his family. Later, he formed the team [[BBB]] with Blade and a few other friends. His family runs a Hawaiian-style restaurant. He helps out sometimes, but usually tries to sneak off.",
            "He's a loud, rowdy punk who's hot-headed and simple-minded. He gets into fights over the smallest things, so he usually has a bruise or two on his face. Still, he's loyal to his friends, always plays fair, and hates dirty tricks. Deep down, he's a good kid and he especially cares about his grandma. Whenever he gets hurt in a fight, he stays at a friend's place so his grandma doesn't have to see his injuries."
        ],
        notes: [
            "He represents the A button, which is why his name starts with A.",
            "He's about 15 y/o at the start of the Splatoon 2 main story (ME2017).",
            "His family is loosely based on Hawaiian culture, and conceptually, he is part Asian."
        ],
        relationships: [
            { Blade: "They met during the events in Splatoon 2, where a misunderstanding made them rivals for a while. They made up in the end and quickly became close friends. Axel often calls him 'B'." },
            { Xiu: "One of the bad friends who led Axel down the wrong path. Xiu has apologized, but Axel has never fully forgiven him, so things between them are still a bit awkward." },
            { Edd: "Axel barely counts him as a friend. Their personalities clash, so they butt heads a lot, and Axel especially hates how rude Edd is to Blade." },
            { Viper: "They met as enemies during the events in Splatoon 2. Both are stubborn and hate losing, so they argue nonstop whenever they run into each other. Axel thinks Viper is just a loudmouthed [[Octarian Army|Octarian]] who needs his ass kicked." },
            { Elise: "His younger sister. They grew up together and bicker all the time. She's always nagging him and smacking him on the head but they care about each other a lot." },
            { Marie: "They met during the events in Splatoon 2. He found her bossy, naggy and annoying, but they slowly became friends. He often calls her \"granny\" and has taken plenty of hits from her wagasa parasol for it." }
        ],
        variant: [
            { casual: "Casual" },
            { agent4: "Agent 4" }
        ]
    },
    "Yoni": {
        name: "Yoni",
        summary: [
            "First appeared in the main story of Splatoon 1. He was the only friend Blade had around that time, and he is always excited to hang out with Blade. When Blade lost his morale due to the hardship he faced in agent work, Yoni tried to cheer him up by showing him around the city. Yoni seems to know all the best places in [[Inkopolis Plaza|Inkopolis]]. He got a job at [[Bar‘N’Arcades]] during the events of Splatoon 1.",
            "He is an outgoing and chaotic guy, always goofing around without a care in the world. He is constantly looking for fun and seems to have trouble sitting still. He is usually the comic relief of the group, often blurting out random jokes or memes that no one gets. He often speaks without thinking and will burst out laughing even at the most inappropriate moments.",
            "Apparently, he comes from a big family with lots of cousins."
        ],
        notes: [
            "He represents the Y button, which is why his name starts with Y.",
            "He's the same age as Blade.",
            "Conceptually, he is Latino."
        ],
        relationships: [
            { Blade: "They met during the main story in Splatoon 1. Yoni thought the new kid needed some fun, so he showed him around [[Inkopolis|Inkopolis City]]. Ever since they became friends, he tags along with Blade everywhere." },
            { Lance: "His older brother, who always looked out for him growing up. They seemed close, but something later came between them." },
            { Paul: "They met during an incident at [[Bar‘N’Arcades]]. They're both money-hungry dudes, so they get along great. Yoni loves hanging out at his pawnshop." }
        ]
    },
        "Xiu" : { 
            name: "Xiu",
            summary: [
                "First appeared in the main story of Splatoon 2. He has known Axel for a long time, and back then, he was one of the bad kids who led Axel down the wrong path. After Axel cut ties with the group, Xiu left too, just so he could make up with him. He eventually managed to squeeze his way into Axel's new circle of friends.",
                "He's an attention-seeking social butterfly who's never afraid to show himself off. He tends to like high-class and fancy things, but he's really just a regular teenager who wants to impress the cool kids. He's a bit of a drama queen and can be pretty flirtatious. He's also extremely online. He's very active on social media and will jump on every trend for attention, he even managed to injure his own eye in one of the livestream challenges. He lives close to [[Inkopolis Square]] and works part-time at a beauty store in Arowana Mall, and he seems to have a knack for makeup and fashion.",
                "His favorite food is tiramisu."
            ],
            notes: [
                "He represents the X button, which is why his name starts with X.",
                "He's a year older than Blade.",
                "Conceptually, he is somewhat of a New Yorker."
            ],
            relationships: [
                { Axel: "They used to be close but Xiu and some others led Axel down the wrong path, and they nearly fell out for good. Xiu has been trying to make up with him ever since, but Axel has never fully forgiven him, so things between them are still a bit awkward." },
                { Elise: "He met Elise while hanging out with her brother Axel, they became good friends and they would text each other often, usually talking about Axel." },
                { Blade: "At first, he got close to Blade just to have more chances to be around Axel, but over time they became real friends." }
            ],
            variant: []
        },
        "Edd" : { 
            name: "Edd",
            summary: [
                "The protagonist of the story in Octo Expansion. He used to be a member of the [[Octarian Army]]. Growing up there gave him a solid background in mechanical engineering, and he specialized in vehicle-related technology. He never aligned with the Army's ideals, and while at the Octarian Army Academy, he secretly worked with a group of students who wanted change. Just before he could leave the underground, he got caught up in the [[Deepsea Metro Testing Procedure]] and lost his memory. In the end, he  remembered his past and escaped to the surface. To repay the [[New Squidbeak Splatoon]] for their help, he joined them as Agent 8.",
                "He is a proud, edgy loner who always looks unfriendly and skeptical. He's stubborn and never shows how he really feels. Even when he wants to help, he won't say it out loud, which makes him hard to get along with. He seems to have some trust issue and tends to keep his distance from others, but his old comrades from the Army say that \"he wasn't always like this\".",
                "He seems to like the scenery on the surface."
            ],
            notes: [
                "He represents the + button, and his name is derived from ‘Add’.",
                "His name also comes from \"Eight\".",
                "He's about 18 y/o at the start of the Splatoon 2 main story (ME2017)."
            ],
            relationships: [
                { Minerva: "His twin sister. They have opposite views and beliefs, but they got along fine back in the [[Octarian Army|Army]]. A chain of events later left Edd with a lot of resentment toward her. There seems to be a misunderstanding between them that has yet to be cleared up." },
                { Blade: "Back in the [[Octarian Army|Army]], Edd was aware of Agent 3's infiltration and was skeptical of his skills and motives. During the events in the [[Deepsea Metro]], Edd's memory loss caused more conflict between them, but they made peace in the end. He isn't very friendly to Blade but he does stick around with Blade's team and help him out from time to time." },
                { Axel: "Their personalities clash, so they butt heads a lot. Edd thinks Axel is a naive Inkling brat who's never experienced hardships." },
                { Dorothy: "They met because of [[OCTA]]. Edd thinks she is a brilliant woman, and she is particularly caring for him." },
                { Marina: "They met during the events in the [[Deepsea Metro]]. Both are former [[Octarians]] with an engineering background, so they get along fairly well. He's grateful for all the help she offered him, but he really doesn't want to keep owing her favors." }
            ],
            variant: [
                { agent8: "Agent 8" },
                { casual: "Casual" }
            ]
        },
        "Wade" : { 
            name: "Wade",
            summary: [
                "The protagonist of the main story in Splatoon 3, who grew up in [[Splatsville]]. He's socially awkward and doesn't have any real talents, which made him a laughingstock among the local teens. He started avoiding splat battles and spent most of his time at home playing video games. One day, he came across [[Wade's Smallfry|a starving Smallfry]] and took it in, which started a chain of events related to the research of Alterna. This ultimately made him join the [[New Squidbeak Splatoon]] as the new Agent 3.",
                "He's timid but kind-hearted. He may hesitate when he sees someone in trouble, but he always ends up helping in the end. He can be pretty lazy and whiny sometimes, especially when things don't go his way. The only thing he seems to be good at is video games, and he occasionally livestreams on his channel, even though it doesn't have many subscribers.",
                "-- Wade's bio is currently WIP, more changes are on the way --"
            ],
            notes: [
                "He represents the ◀ button, and his name is derived from \"West\"."
            ],
            relationships: [
                { Blade: "They met because of the [[New Squidbeak Splatoon]]. Wade thinks he is a capable and experienced agent and looks up to him." },
                { Susie: "They met because of his [[Wade's Smallfry|Smallfry]]. He thinks of her as a strong-willed, dependable little girl who is good at everything. He finds her annoying sometimes, but they actually get along pretty well." }
            ],
            variant: [
                { casual: "Casual" },
                { agent3: "Agent 3" }
            ]                 
        },
        "Hannah" : { 
            name: "Hannah",
            summary: [
                "Soon after [[Inkopolis Tower]] opened for [[Splat Battle|splat battles]], she became a well-known top-ranked player with a violent close-range playstyle. She was then scouted by a shady duo to fight against the [[Octarians]], she carried out one mission for them then quit right after to focus on competitive games. As ordinary battles eventually stopped being enough for her, she later accepted a fan's offer to help her put [[Royal Flush|a team]] together. This allowed her to play in many official tournaments, crushing opponents one after another with her team. Late in the story, she went missing, apparently fighting in some kind of illegal underground matches.",
                "She is a tough, grumpy and aggressive individual who has a harsh attitude toward everything. She always looks unimpressed and annoyed. The only thing that will get her fired up or make her feel any sort of enjoyment is splat battles. She has a sharp tongue and a mean mouth. She is never friendly to anyone and she especially cannot stand wimps or anything remotely sentimental. She also seems to have trouble saying simple things like \"thanks\".",
                "She chugs down several cans of energy drinks on a daily basis."
            ],
            notes: [
                "She represents the HOME button, which is why her name starts with H.",
                "In Royal Flush, she represents the Ace.",
                "She's two years older than Blade.",
                "Her name comes from the Japanese \"hana\", meaning flower. It was meant to pair with her brother Blade's original name, Brandon (from \"branch\"), because in Chinese, 花 (flower) + 枝 (branch) makes 花枝 (squid).",
                "Her name was originally going to be something like Homura (ホムラ) to match the HOME button, but the idea was dropped."
            ],
            relationships: [
                { Lance: "They've known each other for a long time and often teamed up in pair League Battles before [[Royal Flush]] was formed. Their conversations are usually short, but she trusts him a lot. There's an unspoken understanding between them." },
                { Minerva: "They met during Hannah's one and only agent mission. Hannah thought she was a fair opponent and acknowledged her skills. After Minerva joined [[Royal Flush]], they became teammates and friends, and they're also roommates." },
                { Amy: "She sees Amy as a wimpy manager and a fangirl. She isn't too mean to her, but she does tend to dump all the team-related chores on her." },                
                { Roy: "To Hannah he is someone Lance and Amy picked for the team. She has no problem with his skills, but she finds him difficult to work with, and never knows what to do with him. She will not talk to him unless she has to." },
                { Blade: "Her younger brother. They lived apart for many years, and because of their personalities and family reasons, she despises him. She has no interest in getting along with him and can't stand being in the same room with him." }
            ],
            variant: [
                { casual: "Casual" },
                { casual2: "Mission Zero" }
            ]         
        },
        "Lance" : { 
            name: "Lance",
            summary: [
                "A longtime friend of Hannah's. Like her, he became a well-known top-ranked player soon after [[Inkopolis Tower]] opened for [[Splat Battle|splat battles]]. After [[Royal Flush]] was formed, he became one of the team's key players. He went to the police academy a few years later. He appears as a police officer later in the story and seems to be very busy on a big case.",
                "He is a brave, honest and noble guy of few words. He always looks serious and never shows much emotion, but he is very kind and will always be there when help is needed. He is very well-built, and lifting a person is no big deal for him, so he's often the one to step in when things get out of hand. Troublemakers often turn around to find him suddenly standing right behind them. He also has an exceptionally sharp eye for detail and tends to pick up on things no one else notices.",
                "Apparently, he comes from a big family with lots of cousins."
            ],
            notes: [
                "He represents the L button, which is why his name starts with L.",
                "In Royal Flush, he represents the King.",
                "He's a year older than Hannah.",
                "Conceptually, he is Latino."
            ],
            relationships: [
                { Yoni: "His younger brother. Yoni was always full of energy as a kid, so Lance often had to keep an eye on him. He has always cared about Yoni, and they seemed close, but something later came between them." },
                { Hannah: "They've known each other for a long time and often teamed up in pair League Battles. There's an unspoken understanding between them." },
                { Amy: "They met when [[Royal Flush]] was formed, and she's the team's manager. Something about her keeps catching his attention, whether it's small details that don't quite add up or the way she always seems to be working hard all by herself. He tends to look out for her more than anyone else." },
                { Roy: "They met when [[Royal Flush]] was formed. He isn't sure why Roy keeps picking on him, but he still sees him as a teammate and a friend. He's often the one who has to hold Roy back when he gets too worked up." },
                { Minerva: "They met when [[Royal Flush]] was formed, and they work really well together in battle. Late in the story, they became fellow police officers." }
            ],
            variant: [
                { casual: "Casual" },
                { hatoff: "w/o Hat" }
            ]              
        },
        "Minerva" : { 
            name: "Minerva",
            summary: [
                "Edd's twin sister, and once an [[Elite Octoling Soldier]] in the [[Octarian Army]]. She was the top of her class and a classic model student, loyal to the Army and hoping to serve for life. When Hannah infiltrated the Army while briefly acting as Agent 3, she defeated Minerva and told her she was \"wasting talent in a shitty place\". Minerva did not take the loss well, and with her brother's influence, she finally decided to join the wave of [[Octarians]] leaving the Army after Octavio was defeated. After moving to the surface, she tracked down Hannah for a rematch, and later joined [[Royal Flush|her team]]. A few years later, she went to the police academy, and she appears as a police officer later in the story.",
                "She is a hardworking, disciplined and very by-the-book girl. She is not very outspoken and tends to keep complaints to herself. She thinks about life in the Army a lot, but the surface still amazes her, and every now and then her girly, starry-eyed side comes out, especially when she sees something cute or dashing. She has great focus, and once she gets in the zone on the battlefield, she's very hard to defeat.", 
                "She is very fond of sparkling drinks."
            ],
            notes: [
                "She represents the - button, and her name is derived from ‘Minus’.",
                "In Royal Flush, she represents the Queen."
            ],
            relationships: [
                { Edd: "Her twin brother. They have opposite views and beliefs, but they got along fine back in the [[Octarian Army|Army]]. She was shocked when he suddenly started lashing out at her and pushing her away. There seems to be a misunderstanding between them that has yet to be cleared up." },
                { Hannah: "They met when Hannah infiltrated the [[Octarian Army|Army]] as Agent 3. Losing to her stuck with Minerva for a long time, so after leaving the underground, she challenged Hannah to a rematch. They later became teammates, friends, and even roommates. She cares about Hannah a lot and always looks after her." },
                { Amy: "They met when [[Royal Flush]] was formed, and Amy is the team's manager. Minerva thinks she's very sweet, and can't help going into snuggly mode when Amy is around." },
                { Lance: "They met as teammates in [[Royal Flush]] and work really well together in battle. She admires him and wants to be friends, but she always struggles to find something to talk about. Late in the story, they became fellow police officers." },
                { Roy: "They met as teammates in [[Royal Flush]]. Despite struggling to get along with him, she continues to try to understand him and become his friend. So far, her efforts haven't gotten her very far." },
                { Dorothy: "They met because of [[OCTA]], and Dorothy takes good care of her. Minerva really enjoys her company and always ends up spending a lot of time with her whenever she visits the OCTA HQ." }
            ],
            variant: [
                { casual: "Casual" },
                { octarian: "Octarian" }
            ]
        },
        "Roy" : { 
            name: "Roy",
            summary: [
                "A boy who occasionally showed up on the [[Inkopolis Tower]] leaderboard. One day, he started harassing Amy on the street until Lance stepped in. The two agreed to settle it with a few rounds of splat battles, and Roy's skills shown in the games earned him a spot in [[Royal Flush]]. As the team's long-range player, he has an aim so cold and precise that it can be a little unsettling to watch. He often skips practice without telling anyone.",
                "He barely talks or shows any expression, and he always looks uninterested at team get-togethers. Whenever he does speak, it's usually something very rude and offensive. Other people's feelings mean very little to him, and he constantly looks like he is going to throw a punch or draw a knife at anyone who attempts to mess with him. Apparently, he has a sweet tooth and is often seen snacking or drinking something sugary. He seems to work part-time at a pawnshop in [[Inkopolis|Inkopolis City]], where he helps with repairs in the used weapons section."
            ],
            notes: [
                "He represents the R button, which is why his name starts with R.",
                "In Royal Flush, he represents the Jack.",
                "He's two years younger than Lance and Amy.",
                "The white patches on his skin are caused by vitiligo."
            ],
            relationships: [
                { Amy: "They didn't seem to know each other before [[Royal Flush]] was formed. For some reason, he won't stop making snide remarks about her, and yet he will do whatever she says without putting up much of a fight." },
                { Lance: "Picking a fight with Lance is how Roy ended up in [[Royal Flush]]. He's always messing with Lance, turning everything into a competition between them, and he seems to be enjoying it a little too much."},
                { Paul: "The owner of the pawnshop and his boss. Roy mostly just does whatever Paul asks, but he finds it annoying when Paul acts all buddy-buddy with him like ruffling his hair every time he comes in to work." }
            ],
            variant:[
                { casual: "Casual" },
                { shop: "Pawnshop Job" }
            ]            
        },
        "Amy" : { 
            name: "Amy",
            summary: [
                "The manager of [[Royal Flush]]. She seems to be a longtime fan of Hannah and Lance, she showed up one day and offered to help them build a team; she is also the one who came up with its name. As the team's manager, she handles all the important work, from schedules to tournament sign-ups, and she's surprisingly good at it for someone who seems so timid and clumsy. She states she has no talent for splat battles and has never played much, though she once reacted faster than any ordinary person could…",
                "She is a shy and timid nerdy girl. She is gentle, humble and soft-spoken. She is also rather introverted and tends to do things alone, but she is very sweet and attentive to the members of [[Royal Flush]]. She's always busy with the team-related chores Hannah shoves onto her. Her taste can be a little unusual, she's got quite a collection of books, t-shirts, and merch that are dark and creepy. She can often be seen working at an old-fashioned used bookstore in [[Inkopolis|Inkopolis City]]."
            ],
            notes: [
                "She represents the volume down button. The A in her name can be flipped upside down to become a V (for volume) and a ‘-’.",
                "In Royal Flush, she represents the 10.",
                "She's the same age as Lance.",
                "One day, she suddenly showed up with a bandage on her neck."
            ],
            relationships: [
                { Hannah: "Amy knows her strength very well and seems to be a big fan of hers. She doesn't really mind being bossed around by Hannah." },
                { Lance: "Amy knows his strength very well and seems to be a big fan of his. She's never quite sure what to make of all the attention he gives her." },
                { Minerva: "She sees Minerva as a reliable teammate and doesn't mind her snuggles." },
                { Roy: "They didn't seem to know each other before [[Royal Flush]] was formed. She finds his constant snide remarks a bit troublesome." }
            ],
            variant:[
                {casual: "Casual"},
                {glassesoff: "w/o Glasses"}
            ]            
        },
        "Elise" : { 
            name: "Elise",
            summary: [
                "Axel's younger sister. They grew up together, and she's very close with her family. She got into [[Splat Battle|splat battles]] because everyone around her was playing, and she loves taking part in Splatfests. She has always been a little jealous that her brother has a regular [[BBB|team]] to hang out with. One day, she accidentally found out that Axel was working for [[New Squidbeak Splatoon]] and ended up getting involved too. Now she sometimes fills in for him as Agent 4.  Her family runs a Hawaiian-style restaurant, and she can often be found helping out there.",
                "She's a cheerful, energetic tomboy who gets along with just about anyone. She's attentive to her friends and never hesitates to speak up when something isn't right. Like Axel, she's very loyal to people she cares about. She's also a bit nosy and loves a good piece of gossip, so she's not the best person to tell a secret to."
            ],
            notes: [
                "She represents the ▶ button, and her name is derived from \"East\".",
                "She's one year younger than Axel.",
                "Her family is loosely based on Hawaiian culture, and conceptually, she is part Asian."
            ],
            relationships: [
                { Axel: "Her older brother. They grew up playing together and bicker all the time, and she's always nagging him and smacking him on the head. Still, they're very close. She worries about him a lot and gets anxious whenever she can't reach him." },
                { Xiu: "She met Xiu while he was hanging out with Axel, they became good friends and they would text each other often, usually talking about Axel.." },
                { Blade: "They met after Axel formed [[BBB]]. She thinks he's a great guy. She looks up to him and will get a little nervous whenever they get to hang out together." }
            ],
            variant: [
                { casual: "Casual" },
                { agent4: "Agent 4" }
            ]                   
        },
        "Viper" : { 
            name: "Viper",
            summary: [
                "A recurring enemy in the main stories of Splatoon 1 and 2. Born and raised in the [[Octarian Army]], he was a robotics prodigy who was already building his own drones when he was very young. He later became Octavio's personal engineer and designed many weapons specifically for him. He was even given his own lab to develop his machinery. In the main stories, he kept showing up with his latest creations to get in the heroes' way. After the Army fell apart, he got to join [[Vector 8 Research Institute]] with a few other engineers and researchers in the Army, and he is now the lead developer of the Mechanical Engineering Department.",
                "He is a cocky, arrogant octoling who is extremely proud of his robots and weapons, and he loves to brag about them. He likes to work alone and rarely leaves his personal lab. He almost never teams up with anyone, since he'd much rather spend his time with his robots. He's also incredibly stubborn and never knows when to quit. When his plans fail, he always comes back with more. He is convinced that there's no hero he can't beat and no bug he can't fix."
            ],
            notes: [
                "He represents the volume up button. The V in his name stands for volume, and the p stands for plus.",
                "He's the same age as Blade.",
                "His personality was inspired by Jack Spicer from Xiaolin Showdown, Dr. Doofenshmirtz from Phineas and Ferb, and Dr. Eggman from the Sonic series."
            ],
            relationships: [
                { Octavio: "His boss and his role model in both work and life. Viper has idolized him since he was a kid and follows his orders without a second thought. Ever since becoming his personal engineer, he's always trying to impress him." },
                { Blade: "They met as enemies during the main story in Splatoon 1. Blade never seemed that strong, yet Viper could never beat him, feeling salty about this, he declared Blade his lifelong rival. After facing each other so many times, they've developed an odd kind of friendship, though Viper would never admit to it." },
                { Axel: "They met as enemies during the main story in Splatoon 2. Both are stubborn and hate losing, so they argue nonstop whenever they run into each other. Viper thinks of him as a cheap knockoff of Agent 3." },
                { Tighe: "They've known each other since their [[Octarian Army|Army]] days and now work in different departments at [[Vector 8 Research Institute|V8]], so they often end up in the same meetings. Maybe it's because they're both elite engineers, they get along surprisingly well." }
            ],
            variant: [
                { v8: "V8 Uniform" },
                { octarian: "Octarian" }
            ]
        },
        "Tighe" : { 
            name: "Tighe",
            summary: [
                "First appeared in the Side Order story. Born and raised in the [[Octarian Army]], he showed outstanding skills in data science and software engineering, which later earned him a seat on the Army Committee as its youngest member. Compared to the others, he seemed much more open to new things and ideas. As the Army fell apart, he founded the [[Vector 8 Research Institute]] with a few other major researchers in the Army. He was originally part of Dr. Lapis's team, but when the AI & Data Modeling department was set up, he was appointed as its lead developer and advisor. He was also closely involved in the development the Memverse Project.",
                "He is a brilliant software engineer and a logic genius who can code in just about any language. He works fast, rarely makes mistakes and can untangle almost any problem thrown at him. He has a way with words, which makes him great at winning over investors. He's not exactly modest, and his faith in capitalism can go a little too far sometimes. Still, he's always friendly and gentlemanly, and he's hardly ever seen without his polite smile."
            ],
            notes: [
                "His name is roughly based on 'Tegra' from Nvidia Tegra X1, the chip inside the Nintendo Switch.",
                "There's also another Easter egg in his name.",
                "Some people call him Ty for short.",
                "He wears blue-light glasses."
            ],
            relationships: [
                { Maxwell: "They met a couple times back in the [[Octarian Army|Army]], and later became coworkers in different departments at [[Vector 8 Research Institute|V8]]. They're close friends and often have lunch together at work. Tighe is always telling him to relax more and often asks him to hang out on weekends." },
                { Viper: "They've known each other since their [[Octarian Army|Army]] days and now work in different departments at [[Vector 8 Research Institute|V8]], so they often end up in the same meetings. Maybe it's because they're both elite engineers, but they get along surprisingly well." },
                { Candice: "They met at [[Vector 8 Research Institute|V8]]. He finds her easy to get along with, and they've become friends over time. Every now and then, he invites her to join him and Maxwell for lunch." },
                { "Dr. Lapis": "They've known each other since his [[Octarian Army|Army]] days, and she has been something of a mentor to him, always believing in his talent. They later founded [[Vector 8 Research Institute|V8]] together. She often teases him like family, but he just laughs it off and still has a lot of respect for her." }
            ],
            variant: [
                { v8: "V8 Uniform" },
                { committee: "Army Committee" }
            ]
        },
        "Candice" : { 
            name: "Candice",
            summary: [
                "First appeared in the main story of Splatoon 1 and the Side Order story. Born and raised in the [[Octarian Army]], she found Army life boring, and while at the Octarian Army Academy, she secretly joined a group of students who wanted change. She was never much of a soldier. What she really loved were the old electronic games and gadgets humans left behind in Octarian bases, and they're what got her into software engineering. After the Army fell apart, she landed a job at the [[Vector 8 Research Institute]], and she has now became one of the lead developer in the VR & Digital Entertainment department, working on games and VR technology. She was also closely involved in developing the Memverse.",
                "She is a bright, quirky and outgoing girl, she is kind of chaotic and always says exactly what's on her mind. She has endless energy and is always bouncing around. She's a huge video game buff and she loves dropping gaming memes into conversations. She often forgets to take off her motion-capture markers before rushing into meetings."
            ],
            notes: [
                "Her nickname is Candy.",
                "Her name comes from \"card\" and \"cartridge\", after the game cards used by the Nintendo Switch."
            ],
            relationships: [
                { Edd: "They were classmates back in the [[Octarian Army|Army]]. She thought what he was doing was amazing, so she followed him everywhere and called him 'senpai'. They lost contact after the events in the Deepsea Metro, and when they finally met again, she was shocked to find that he wanted nothing to do with her." },
                { Viper: "She knows he was Octavio's personal engineer and really admires him. She keeps trying to talk robots with him, but he always shuts her out. Though that doesn't stop her from trying. One of the things on her bucket list is developing a video game with him." },
                { Maxwell: "She had seen him around back in the [[Octarian Army|Army]], but they never really talked. They later became coworkers in different departments at [[Vector 8 Research Institute|V8]]. She thinks his work is really impressive and wants to be friends, so she's always coming up to him to chat and say hi. She calls him \"Maxie\"." },
                { Tighe: "She had heard of him back in the [[Octarian Army|Army]], but they didn't actually meet until she started working at [[Vector 8 Research Institute|V8]]. They became friends after her department was set up, and she often joins in on his hangouts with Maxwell. She thinks Tighe is the MVP of V8." }
            ],
            variant: [
                { v8: "V8 Uniform" },
                { octarian: "Octarian" }
            ]
        },
        "Maxwell" : { 
            name: "Maxwell",
            summary: [
                "First appeared in the Side Order story. Born and raised in the [[Octarian Army]], he didn't stand out in technical subjects, so he was assigned to security work. Later, some of the people he once knew were sanitized and killed in the [[Deepsea Metro Testing Procedure]]. Seeing what happened to them left a mark on him. Determined to find a way to treat them, he began studying chemistry and medicine. After the Army fell apart, he went on to continue his work at the [[Vector 8 Research Institute]], where he became one of the lead researchers of the Clinical Care & Chemical Treatment Research department. He has been leading the department in cleaning up the damage left behind by Kamabo Corporation.",
                "He is a calm, serious and quiet man. He's extremely dedicated to his work and always does it thoroughly. He's very organized and a bit of a neat freak, so both his room and his office are always spotless. He's also a workaholic and often stays late at work without being asked to. However, he isn't good at expressing his feelings or socializing, and he tends to look a little lost at social gatherings."
            ],
            notes: [
                "Most people call him Max.",
                "His name comes from Nvidia's Maxwell architecture, used in the graphics chip of the Nintendo Switch."
            ],
            relationships: [
                { Tighe: "They had crossed paths back in the [[Octarian Army|Army]], and later became coworkers in different departments at [[Vector 8 Research Institute|V8]]. They often have lunch together at work. He values their friendship a lot, and Tighe’s support helps take some of the weight off his shoulders." },
                { Candice: "He had seen her around back in the [[Octarian Army|Army]], but never really talked. They later became coworkers in different departments at [[Vector 8 Research Institute|V8]]. She's always coming up to him to chat, and he can't help wondering where all her energy comes from." },
                { "Dr. Lapis": "She used to be his teacher. While studying chemistry and medicine, he read many of her books and research papers, and she gave him a lot of guidance and help with his academic endeavors. He deeply respects her and is very grateful to her." }
            ]   
        },
        "Dr. Lapis" : { 
            name: "Dr. Lapis",
            summary: [
                "First appeared in the Side Order story. She is one of the founders of the [[Vector 8 Research Institute]], and her full name is Delphine Shinomiya. Born and raised in the [[Octarian Army]], she excelled in every science subject, so unlike most girls, she was never assigned to be a soldier. She specializes in biology, chemistry and medicine. After graduating, she taught science in the Army while continuing her research. As the Army was falling apart, she led a small group in founding V8, and she is now the lead researcher of the Neuropsychology & Memory Processing department. After Kamabo Co. collapsed, she led a research project called [[Project Lapis Lazuli]]. Its success made her a name around the company, and some employees started calling her \"Dr. Lapis\", a nickname she seems to quite like. She was also closely involved in developing the Memverse.",
                "She looks like a refined, intellectual lady, but she often shows a playful, childlike side. She loves to joke around and mess with her coworkers, and when she chats, she gossips like a neighborhood mom. She is cheerful and easygoing, and she is always happy to guide her students. She can make any conversation feel relaxed, and she has a way of putting everyone at ease."
            ],
            notes: [
                "Her full name is written as シノミヤ＝デルフィーヌ in Japanese, in the same style as Marina's and Acht's Japanese names.",
                "Her name comes from the LPDDR4 memory in the Nintendo Switch, a fitting source for someone who researches memories. The letters can be rearranged into \"DRLP\" (Dr. Lapis) and \"4D\" (the 4 for the 四 in 四宮 Shinomiya, the D for Delphine)"
            ],
            relationships: [
                { Betty: "They've been fellow researchers since their [[Octarian Army|Army]] days and have known each other for a long time. They're very close, like sisters, and are often seen chatting in the hallways or the break room at [[Vector 8 Research Institute|V8]]." },
                { Tighe: "Back in the [[Octarian Army|Army]], she saw great promise in his talent and ideas, and did everything she could to give him the resources and opportunities to grow. She later brought him on board to found the [[Vector 8 Research Institute]]." },
                { Maxwell: "A student she met during the later days of the [[Octarian Army|Army]]. Seeing how eager he was to learn about medicine, she set aside a lot of her time to tutor him personally. She thinks of him as a hardworking, good kid." },
                { Ollie: "They only became close after working together at [[Vector 8 Research Institute|V8]]. They mostly chat about things that have nothing to do with work, and they talk as if there's no age gap between them. They're often complaining to each other or asking each other for favors." },
                { Marina: "One of the students she took under her wing. She's very supportive of Marina's music career. The two are totally on the same wavelength and can talk for ages, even about things unrelated to work. Their phone calls always last for hours." },
                { Mei: "An intern who joined after [[Vector 8 Research Institute|V8]] was founded. Seeing her potential, Dr. Lapis later made Mei her assistant. She dotes on her a lot, but never misses a chance to tease her." },
                { "Father Chelon": "Since he's the biggest investor in [[Vector 8 Research Institute|V8]], she jokingly calls him \"our big spender\". She's always happy to see him, and they seem to get along well, often inviting each other to galas." }
            ]  
        },
        "Betty" : { 
            name: "Betty",
            summary: [
                "First appeared in the main story of Splatoon 3. She is one of the founders and lead researchers of the [[Vector 8 Research Institute]]. Born and raised in the [[Octarian Army]], she has long specialized in the Army's energy technology, helping research, design and manage its energy-related facilities and devices. As the Army fell apart, she helped found V8 with her best friend, Dr. Lapis, and a few others. She now works in the Energy Source Development department. She has a habit of grabbing electric creatures with her bare hands, which often made her team on edge.",
                "She is an easygoing, gentle and approachable woman with a warm, motherly aura. She never loses her composure. No matter how chaotic things get, she just smiles and says, \"My, my~\". Although she's very friendly, she also values order. Anyone who enters her department has to follow her rules, and anyone who breaks them will get a gentle but long earful. She loves sunflowers, and sunflower-themed items can be found all over her office and home.",
                "-- Betty's bio is currently WIP, more details coming soon --"
            ],
            notes: [
                "Her name comes from \"battery\", one of the Nintendo Switch's internal parts."
            ],
            relationships: [
                { "Dr. Lapis": "They've been fellow researchers since their [[Octarian Army|Army]] days and have known each other for a long time. They're very close, like sisters, and are often seen chatting in the hallways or the break room at [[Vector 8 Research Institute|V8]]." },
                { Zoelle: "They met when Betty was helping the Archaeology department on a mission. She was impressed by how driven Zoelle was, and when she heard Zoelle was going through a hard time at home, she decided to take her in. They still live together and she cares for Zoelle like her own daughter." },
                { Ollie: "They met while working at [[Vector 8 Research Institute|V8]]. She enjoys chatting with him, and it feels a bit like having a heart-to-heart with her own son. Whenever she walks by while he's gossiping, she can't help getting caught up in listening." }
            ]
        },
        "Ollie" : { 
            name: "Ollie",
            summary: [
                "A member of the [[Vector 8 Research Institute]]. Despite being born and raised in the [[Octarian Army]], he was never athletic and had no interest in studying, and he always tried to do the bare minimum with as little effort as possible. He later joined V8's Resource Management department, where he handles HR-related work. He can often be seen at the front desk of the V8 building, answering and making calls looking dead inside. He shows zero passion for his job, but he doesn't seem worried about getting fired at all, since he knows that this department is very short-staffed.",
                "He is a very laid-back person with a \"whatever\" attitude, always looks bored, and has no problem saying what everyone else is only thinking. The only time he gets excited is when there's gossip. He's surprisingly perceptive about people, and somehow he always knows everyone's relationship status at V8. He's basically a walking social map in the company. He also has a bit of a chatty, girly way of talking."
            ],
            notes: [
                "His name comes from the OLED screen of the Nintendo Switch OLED model.",
                "His name was originally going to be Oleander, which fits the letters O-L-E-D and is also the name of a flower, but it felt too clunky a name so the shorter version stayed.",
                "His personality was inspired by Gina Linetti from Brooklyn Nine-Nine."
            ],
            relationships: [
                { "Dr. Lapis": "They only became close after he started working at [[Vector 8 Research Institute|V8]]. They mostly chat about things that have nothing to do with work, but they talk like there's no age gap at all, almost like best friends, always complaining to each other or asking each other for favors." },
                { Betty: "They met while working at [[Vector 8 Research Institute|V8]]. Whenever she wants to chat, he's happy to keep the conversation going, and he sees her as kind of like his own auntie." }
            ]
        },
        "Angelica" : { 
            name: "Angelica",
            summary: [
                "One of the Godfather's Acolytes and his most trusted subordinates. She was born into a religious community in the deep sea district, where she was said to be able to speak with the Gods and was treated as the Chosen Child. After a horrific incident at the town's church school, the Godfather took her in, raised her and trained her for years. Feeling that her fate had been rewritten for the better, she takes her new life and duties very seriously. The Godfather eventually appointed her as a leader, and she now leads a small team that oversees his operations in [[Inkadia]].",
                "Her signature weapon is an antique syringe, but she also uses needles, blades and even ancient torture devices. Her knowledge of chemistry makes her an expert with poisons and drugs, and the Godfather relies on her whenever a job involves them. She often carries out missions with poisoned ink and solvents.",
                "She comes across as a gloomy and mysterious lady. She rarely shows any expression other than a frown, but she always carries herself with elegance and good manners. She is very intelligent and quick to read a situation, which makes her a reliable leader for her subordinates. She plans every mission carefully and takes great pride in her work. Going undercover is one of her specialties. She has created several identities along with their backstories and outfits."
            ],
            notes: [
                "She represents the volume down button. The A in her name can be flipped upside down to become a V (for volume) and a '-'.",
                "Her nickname is Angel.",
                "She has a noticeable Australian accent.",
                "She's the same age as Lance."
            ],
            relationships: [
                { "Father Chelon": "The man who gave her a new life. She has sworn eternal loyalty to him. She admires and respects him deeply. Sometimes she shows a sweeter side when she is with him. She calls him \"Father\" or \"Papa\"."},
                { Lucian: "They met on a job where they were working against each other. They nearly killed each other before the Godfather called it off. Later, the two were put on the same team, where he became her subordinate. He's always teasing her, and he's one of the rare people who can get a reaction out of her." },
                { RJ: "They've known each other since their school days in the deep sea district, and both were later trained by the Godfather in his line of work. Over the years, he's become something close to family, and she knows him better than anyone. He currently operates as her subordinate." },
                { Lance: "She is always wondering whether he has seen through her disguises. She knows very well that he will one day become her enemy, yet during her time undercover, she has grown a soft spot for him. This man seems to stir up feelings she'd rather not have."},
                { Damian: "A newcomer the Godfather assigned to her. She does her best to guide him and make sure he doesn't mess up. He's on her team, and sometimes she can't help worrying about him." },
                // { Leon: "Her work sometimes requires her to meet him at the casino. At first she found him annoying, but over time she realized he's one of the few people she can open up to, and she sometimes lets him see her more vulnerable side. There's always more to their conversations than what's said out loud." }
            ],
            variant: [
                { work: "Work" }
            ]
        },
        "Lucian" : { 
            name: "Lucian",
            summary: [
                "One of the Godfather's Acolytes, operating in [[Inkadia]]. Born and raised in the [[Octarian Army]], he excelled in every area and became one of the Army's few male high-ranking officers, specializing in communications and network engineering. He first got to know the Godfather through a phone call, and after some negotiating, he became the Godfather's informant inside the Army, secretly gathering intel and steering events in his favor. He left the underground after [[Kamabo Co.]] was destroyed and was picked up by men the Godfather sent as part of the deal. He ended up choosing to keep working for him for many reasons, and he later became one of Angel's subordinates.",
                "His weapons range from burner phones and remote controls to ballpoint pens, lighters and wires. He is skilled at hacking, modifying and hijacking communication devices. Besides scouting, he is often in charge of taking over enemy electronics remotely, like shutting down spawners, changing Super Jump destinations or tampering with surveillance cameras. He has a habit of holding back on missions so Angel can shine more.",
                "He comes across as a polite, well-mannered gentleman who is always dressed in a sharp suit. He makes every job look effortless. He keeps a fairly straight face, but anyone who spends some time with him will notice his playful, curious side. He enjoys teasing his coworkers, and his boss, Angel, is his favorite target.",
            ],
            notes: [
                "He represents the Game Chat button on the Nintendo Switch 2. The C in his name also fits his skill with communications.",
                "He was called \"Phone Guy\" during early design stage because he was on the phone with the Godfather in every scene he appeared in.",
                "He speaks with a refined, polished English accent.",
            ],
            relationships: [
                { Angelica: "They met on a job where they were working against each other. They nearly killed each other before the Godfather called it off. Later, the two were put on the same team, with her as his boss. He never stops teasing her, but he faithfully follows every order she gives." },
                { "Father Chelon": "The man Lucian ultimately answers to. Their relationship is mostly a deal that pays off for both of them, but Lucian has also come to admire him, and he finds working for him far more interesting than serving the [[Octarian Army|Army]] ever was. He's more than happy to do whatever the Godfather asks." },
                { RJ: "A fellow Acolyte the Godfather assigned to work with him. He finds RJ easy to work with. Seeing how close RJ is to Angel only makes him more curious about them. He frequently follows him around asking all sorts of questions, nearly driving him up the wall." },
                { Damian: "A fellow Acolyte the Godfather assigned to work with him. Back in the [[Octarian Army|Army]], Lucian had to keep an eye on him for work, so he knows him better than most people do. He apparently also loves to tease him." },
            ],
            variant: [
                { work: "Work" },
            ],      
        },        
        "RJ" : { 
            name: "RJ",
            summary: [
                "A sniper working for the Godfather as one of his Acolytes. The Godfather found him in the slums when he was little and took him in. He grew up attending a church school in the deep sea district, and later started operating in [[Inkadia]]. The job is pretty much all he lives for. He rarely misses a shot and prefers to stay out of sight. Since he's terrible at negotiating, he's usually sent to do work that is more hands-on. He specializes in cleaning up after jobs and is known as the best cleaner the Godfather has. He trained alongside Angel under the Godfather, and he is now one of her subordinates.",
                "He regularly uses modified antique guns with ink-filled custom bullets. He keeps all his gear in good shape himself and knows antique guns inside and out.",
                "He comes across as cold and quiet, and he rarely shows any expression. He gets straight to the point in everything he does, whether it's a job or a conversation, which makes him efficient but also very rude. With little patience, little empathy and not much self-control, he's the last person anyone would send to negotiate."
            ],
            notes: [
                "He represents the R button, which is why his name starts with R.",
                "He's two years younger than Angel.",
                "He has a slight Australian accent.",
                "The white patches on his skin are caused by vitiligo."
            ],
            relationships: [
                { "Father Chelon": "The man who gave him a new life. RJ is extremely loyal to him and will do everything he can to complete any task he's given." },
                { Angelica: "They've known each other since their school days in the deep sea district, and both were later trained by the Godfather in his line of work. She is now his superior. No matter how annoyed he looks, he still does whatever she asks." },
                { Lucian: "They were suddenly put on the same team. He knows Lucian is very capable, but he doesn't really like him, and sometimes he just wants to punch him." },
                { Damian: "An unreliable newcomer who doesn't seem cut out for this line of work. He finds working with him a hassle." }
            ],
            variant: [
                { work: "Work" }
            ]
        },
        "Damian" : { 
            name: "Damian",
            summary: [
                "His life was turned upside down by an incident involving his family. With nowhere else to go, he took the help offered by the Godfather and officially became one of his Acolytes. He has been trying to get to the bottom of the incident ever since. He cut ties with his old friends and now lives in an RV, and he's also got a black motorcycle.",
                "He comes across as an edgy, stubborn loner. He's almost always glaring, looks annoyed at everything, and rarely thinks about anything other than the investigation.",
            ],
            notes: [
                "His name was given to him by Angel.",
                "He's two years younger than Angel.",
            ],
            relationships: [
                { Angelica: "His boss. He follows her orders and guidance, and he's amazed every time he sees her in action." },
                { Lucian: "A fellow Acolyte. Damian recognized him as someone from the [[Octarian Army|Army]] and finds him a little annoying." },
                { RJ: "A fellow Acolyte. They don't really get along and only interact when work requires it." },
                { "Father Chelon": "He only helps the Godfather for the sake of his investigation and has no intention of risking his life for him. He'd much rather take orders from Angel than from the Godfather himself." },
            ],
            variant: [
                { work: "Work" },
                { rider: "Biker" },
            ],
        },
        "Susie" : { 
            name: "Susie",
            summary: [
                "First appeared in the main story of Splatoon 3. She got caught up in a chain of events related to the research of Alterna along with Wade. Young as she is, Susie is a real go-getter, and her calendar is packed with outdoor activities and volunteer work every single week. As a star patrol leader in the Seagrove Scouts, she's very active and has no problem staying in the wild alone. She has also won the Squid Roll obstacle course championship more than once.",
                "She is brave, cheerful and full of energy, and she's always eager to help others. She never backs down from a challenge and isn't afraid of people or animals much bigger than her. She loves any creature and is especially close with [[Wade's Smallfry|Wade's pet Smallfry]]. She cares a lot about protecting nature and wildlife, and she often shares nature facts with the people around her.",
                "-- Susie's bio is currently WIP, more changes are on the way --"
            ],
            notes: [
                "She represents the ▼ button, and her name is derived from \"South\".",
                "The salmon accessory she wears is a handmade item from a charity sale hosted by the Seagrove Scouts. NOT A GRIZZCO MERCH!! Susie adviced everyone to standup against companies like Grizzco and never give them a single penny!"
            ],
            relationships: [
                { Wade: "They met because of his [[Wade's Smallfry|Smallfry]]. She's very curious about him, and since he can be a bit clumsy, she's always eager to help him out. They seem to get along pretty well." },
                { Scott: "Her older brother. She looks up to him a lot, though she sometimes thinks he's too uptight. They still get along well." },
                { Zoelle: "They met in the Seagrove Scouts, and Susie sees her as her biggest rival. They're always trying to outdo each other in scout activities." }
            ],
            variant: [
                { casual: "Casual" },
                { agent3: "Agent 3" },
                { scout: "Scout" }
            ]                                
        },
        "Scott" : { 
            name: "Scott",
            summary: [
                "First appeared in the main story of Splatoon 3. He is Susie's older brother, and he helped Susie and Wade when they got caught up in a chain of events related to the research of Alterna.",
                "He's sharp and clear-headed, but also quite condescending. He's sarcastic with just about everyone. His manners and taste seem a little too polished for an ordinary guy.",
                "He seems to work as a reporter at a TV station.",
                "-- More will be added once his story is worked out. --",
            ],
            notes: [
                "He represents the Capture button, which is why his name starts with Sc (for Screen Capture).",
            ],
            relationships: [
                { Susie: "His little sister. He can seem strict and is often snarky with her, but he actually cares about her a lot. He lets her go off on her adventures while quietly keeping an eye on her." },
                { Wade: "They met during the investigation on Alterna. He spends most of his time making sarcastic remarks at Wade, but he still steps in whenever Wade needs help. He knows a secret about Wade's family and has been quietly keeping an eye on him." },
            ],   
        },        
        "Zoelle" : { 
            name: "Zoelle",
            summary: [
                "First appeared in the main story of Splatoon 3. She grew up in [[Splatsville]] and is Susie's rival in the Seagrove Scouts, where she is an outstanding patrol leader just like Susie. She is passionate about archaeology and loves collecting all kinds of artifacts from the human era. Around the time of Splatoon 3, she was taken in by Betty, a researcher at the [[Vector 8 Research Institute]]. She was later recruited by V8 and began her internship in the Archaeology & Human Technology Restoration department.",
                "She is calm, independent and quietly determined. She doesn't talk much and tends to work and study everything on her own. She has great focus, and she rarely complains, even when things are hard.",
                "-- Zoelle's bio is currently WIP, more details coming soon --"
            ],
            notes: [
                "Her nickname is Zoey.",
                "She represents the ZL button, which is why her name contains these two letters."
            ],
            relationships: [
                { Susie: "They met in the Seagrove Scouts. She thinks Susie is really capable, and the two are always trying to outdo each other in scout activities." },
                { Zarah: "Her older sister. She knows Zarah has a rough life, but she still doesn't like the way she chooses to live. Even when she's worried about her, she doesn't know how to show it." },
                { Betty: "The kind lady who helped her and gave her a place to stay. Thanks to Betty, she was able to join [[Vector 8 Research Institute|V8]] and study archaeology. She's always grateful to her and is happy to do all the housework for her." }
            ],
            variant: [
                { v8: "V8 Uniform" },
                { casual: "Casual" },
                { scout: "Scout" }
            ]
        },
        "Zarah" : { 
            name: "Zarah",
            summary: [
                "Zoelle's older sister. She grew up in [[Splatsville]] with a mother who lived an irresponsible life, and since the family was also poor, she was often left on her own as a kid. She's never been happy with how her life turned out. Once she was old enough to live on her own, she started making money by conning people, and she's very good at it. She later went to work for the Godfather.",
                "She comes across as a rebellious, self-centered young woman who's a little jaded. Since she can hardly take care of herself, she doesn't see why she should bother with anyone else. She does whatever she feels like and doesn't regret a thing. She makes up for the emptiness inside with expensive things and a glamorous lifestyle.",
                " -- More will be added here once her story is worked out. --",
            ],
            notes: [
                "She represents the ZR button, which is why her name contains these two letters.",
            ],
            relationships: [
                { "Father Chelon": "Her boss. He's the one who gave her a job." },
                { Zoelle: "Her much younger sister. Zarah wants to take good care of her, but Zoelle doesn't seem to appreciate it." },
            ],
        },
        "Paul" : { 
            name: "Paul",
            summary: [
                "First appeared in the main story of Splatoon 1. He owns a pawnshop in [[Inkopolis|Inkopolis City]]. He supplied some of the prizes for an event at [[Bar‘N’Arcades]], It was Blade who helped him when the event went wrong. After everything was sorted out, Paul took a liking to Yoni and Blade and he let them hang out at the shop whenever they wanted. Later, he also let [[BBB]] use a corner of the shop for their meetings.",
                "He is a friendly, funny businessman who loves sharing what he knows, and he loves throwing riddles and trivia questions at the kids around the shop. He's also a big fan of dad jokes, which the local kids find cringe, but he still tries hard to keep up with what's popular among them. He's all for people playing more splat battles (after all, that's how his used weapons sell!). He's loud and easygoing, but every now and then, his stingy side slips out.",
            ],
            // notes: [
            //     "He represents the power button, and his name is derived from \"Power\".",
            // ],
            relationships: [
                { Yoni: "They met during the incident at [[Bar‘N’Arcades]]. They seem to get along great because they're both money-hungry. Paul loves showing him all kinds of cool and unusual stuff that comes through the shop." },
                { Blade: "A kid that helped him out at [[Bar‘N’Arcades]]. Paul treats him as one of his favorite regulars." },                
                { Roy: "The part-timer at his shop. Paul looks out for him a lot, and since Roy loves antique weapons, Paul often teaches him about antique mechanics and how to appraise them." },                
                { Leon: "They met when Leon came to the shop to pawn something and the two hit it off right away. They seem to be roasting each other constantly." },
            ],                     
        },
        "Leon" : { 
            name: "Leon",
            summary: [
                "An all-round employee at the Brine Springs Hotel & Casino. He mainly works as a dealer, but since he knows his way around most table games and is great with guests, he also covers shifts at the casino's lounge bar now and then. He's a big fan of pool, and he's often seen at the bar's pool table, playing a few rounds with guests while chatting them up.",
                "He's laid-back and always looks like he doesn't have a care in the world. He's a smooth talker who likes to flirt his way through a conversation, and he always manages to get guests to tell him what he wants to know. His charm has made him the casino's heartthrob.",
                "He has a smoking habit and has a hard time quitting."
            ],
            notes: [
                "He has a Scottish accent, which he tones down when talking to guests.",
            ],
            relationships: [
                { Paul: "They met when Leon went to Paul's shop to pawn something, and the two hit it off right away. They seem to be roasting each other constantly." },
            ],
        },        
        "Alan" : { 
            name: "Alan",
            summary: [
                "A staff member at the Brine Springs Hotel & Casino. His work mostly involves planning special events, looking after VIP guests and handling security, and he has also hosted a few auctions. He doesn't seem to be around very often, but whenever the hotel holds a special banquet, he's usually there directing and coordinating everything.",
                "He comes across as a serious young man who always keeps things professional, and he shows no interest in parties, small talk or having fun. When it comes to security, he never cuts corners, and he always makes sure all the rules are followed. He's also deeply chivalrous, like a true knight.",
            ],
            notes: [
                "He has a slight Australian accent.",
            ],
            relationships: [
                { "Father Chelon": "Alan seems to know that he's the important figure behind the hotel and respects him deeply." },
                { Leon: "A coworker at the casino. Alan doesn't want to waste his breath on him, but he can't help chewing him out all the time." },
                { Lance: "They know each other from the hotel's major events, where the [[Inkopolis|Inkopolis City]] police are sometimes called in to help with security. For some reason, Alan gets unusually nervous whenever their eyes meet." },
                { Minerva: "They know each other from the hotel's major events, where the [[Inkopolis|Inkopolis City]] police are sometimes called in to help with security. She keeps giving him starry-eyed looks, which he finds a bit troublesome." }
            ],          
        },
        "Dorothy" : { 
            name: "Dorothy",
            summary: [
                "One of the founders of [[OCTA]]. Born and raised in the [[Octarian Army]], she became an Octoling soldier, but after refusing to follow a certain order from the Army, she was exiled to the outer settlements. There, she took in a young Octarian boy who had escaped a gang conflict, and she befriended many other villagers who were unhappy with the Army. They quietly helped each other out while waiting for a chance to escape the Army's harsh society. After Octavio was defeated by Agent 3, she took advantage of the chaos and left [[Octo Valley]] with her friends. They set up camp on [[Mount Nantai]] and officially founded OCTA, opening up a path to the surface for other Octarians who wanted to leave the Army. Since then, she has dedicated herself to leading and running OCTA. She turned an abandoned Army camp on Mount Nantai into a lodge that serves as OCTA's headquarters, and she has been based there ever since.",
                "She is bold, brave and big-hearted, as well as hardworking and optimistic. She knows how to turn grief and anger into motivation, and once she's set on something, she won't back down. She's always the first to stand up for someone who's been treated unfairly, and she never stops encouraging and helping the people around her. She looks out for all the young Octarians who have escaped the Army, keeping an especially close eye on a few of them."
            ],
            notes: [
                "Her name comes from the dock of the Nintendo Switch.",
                "Her name is also a nod to Dorothy Vaughan, the African American mathematician."
            ],
            relationships: [
                { Moyer: "Her adopted son, whom she took in while she was exiled to the outer settlements. She raises him as her own, loves him dearly and often worries about him. He means the world to her." },
                { Ada: "A good friend and coworker at [[OCTA]]. It breaks her heart to see Ada work so hard yet always look down on herself, so she helps her out however she can. She has also taught her a lot about raising kids." },
                { Minerva: "They met when Minerva came to help out at [[OCTA]], and Dorothy took a real liking to her. She knows how hardworking Minerva is and how well she does, and she's very proud of her. She seems to pay special attention to how Minerva is doing." },
                { Edd: "They met when Edd came to help out at [[OCTA]], and she took a real liking to him. She can tell that behind his aloof exterior is a strong, upright heart. She seems to pay special attention to how he's doing." },
                { Blade: "The boy who indirectly made the founding of [[OCTA]] possible. She sees him as a shining little hero, is grateful for all his help, and quietly watches over him." },
                // { Leon: "She recognized him as a kid she once looked after in the [[Octarian Army|Army]] when she was young, and she has always been fond of him. The two seem to get along really well." }
            ],
            variant: [
                { octa: "Casual" },
                { farm: "Octarian" }
            ]                       
        },
        "Ada" : { 
            name: "Ada",
            summary: [
                "Her full name is Ada Asai, and she was born and raised in the [[Octarian Army]]. She met a girl while serving as a soldier, and the two became lifelong best friends. Sadly, Ada later lost her in an accident related to an illegal lab experiment in the Army. She ended up finding her late friend's child in the aftermath of the accident. Determined to give the child a better life, she volunteered to be transferred to the outer settlements. There, she joined a secret group planning to escape, and with their help, she finally made it to the surface and started a new life. The group went on to found [[OCTA]], and Ada has worked as a caretaker at the OCTA shelter ever since.",
                "She is pessimistic, introverted and timid, and she has a hard time making decisions. She always expects the worst, and back in the Army, she was constantly on edge because most of her grades were below average. It was only with her best friend by her side that she felt happiness for the first time. The loss of her friend weighed on her for years, until her adopted daughter slowly helped her move forward. She works hard, but she's never been the strict type, and the shelter kids hardly ever listen to her."
            ],
            notes: [
                "Her name is written アサイ＝エイダ in Japanese, in the same style as Marina's and Acht's Japanese names.",
                "Her name comes from the Nintendo Switch's charger (adapter).",
                "Her surname comes from the açaí berry."
            ],
            relationships: [
                { Mei: "Her best friend's daughter and her own adopted daughter. Ada swore she would give Mei the best life possible. Just seeing her smile makes everything feel worth it, and she hopes Mei can always stay safe and happy." },
                { Freya: "Her best friend's daughter and her adopted daughter. Even though they found each other later, she still treats Freya as her own and hopes she can always stay safe and happy. Because Freya looks so much like the friend she lost, seeing her sometimes makes Ada a little sad." },
                { Dorothy: "A friend and coworker at [[OCTA]], Dorothy is like an older sister to her. Ada has always been moved by her courage and strength, and has looked up to her. Dorothy has supported her in many ways, both in everyday life and emotionally, and taught her a lot about raising kids. She's one of the few people Ada can truly open up to." }
            ],
            variant: [
                { teacher: "Caretaker" },
                { octarian: "Octarian" }
            ]
        },
        "Father Chelon" : { 
            name: "Father Chelon",
            summary: [
                "The man behind the Acolytes and the Splatter Club, known to some as the Godfather. He is the one who gives them their jobs and orders. His influence seems to have spread everywhere even before the [[Octarian Army]] made its first move.",
                "No one knows who he really is. He always passes messages to his people through a turtle statue with a built-in intercom.",
            ]
        },
        "Noir" : { 
            name: "Noir",
            summary: [
                "An Octarian boy who was forced to work for a gang. After getting away, he ran into Blade, who was helping [[Octarians]] escape from underground at the time, and with his help, he made it to the surface for the first time. With nowhere else to go, he moved in with Blade, and he's still learning how life on the surface works.",
                "He's a simple, honest boy with no hidden agenda, and he tends to act on instinct. That gives him amazing reflexes in battle and sports, and he never hesitates on the battlefield, which makes him an excellent frontline player. Because of how he grew up, he behaves a lot like a stray cat, and he especially likes moving around in his octopus form. He isn't used to how people normally interact, and he can't speak the Inkling language very well yet, so he often has trouble getting his point across.Still, he's very open with his feelings and curious about everything on the surface."
            ],
            notes: [
                "This character is a collab OC that belongs to @PAI.",
            ],
            relationships: [
                { Blade: "His friend and roommate." },
            ],
        },        
        "Moyer" : { 
            name: "Moyer",
            summary: [
                "Dorothy's adopted son. He was born into an Octarian gang while it was being torn apart by a power struggle between its leaders. Caught in the middle of the conflict, he somehow made it out alive, and he was later found in the outer settlements by Dorothy, who had been exiled there. She took him in and raised him. Over the years, the two got to know many villagers who also wanted to leave, and he eventually made it to the surface with them to start a new life. He was one of the kids who were there when [[OCTA]] was founded, and some of its longtime members see him as the group's lucky charm.",
            ],
            notes: [
                "This character is a collab OC that belongs to @PAI.",
            ],
            relationships: [
                { Dorothy: "His adoptive mom." },
            ]
        },
        "Mei" : { 
            name: "Mei",
            summary:[
                "Ada's adopted daughter. She was born from a genetic experiment secretly run by a researcher, and Ada found her in the aftermath of a lab accident. Ada kept her hidden from the Army and managed to get her to the outer settlements, where a secret group planning to escape helped raise her. With their help, the two eventually made it to the surface. She was one of the kids who were there when [[OCTA]] was founded. After finishing school, she became an intern at the [[Vector 8 Research Institute]], where Dr. Lapis took her on as her assistant.",
                "She's a shy girl who gets nervous easily and doesn't talk much, but she's always polite and well-behaved. She's also very curious and a quick learner, and she takes her studies seriously. On top of that, she has an incredible photographic memory and can remember everything she's ever seen.",
            ],
            notes: [
                "This character is a collab OC that belongs to @奈奈.",
            ],
            relationships: [
                { Ada: "Her adoptive mother. Mei felt a little distant from her at first, but over time she realized how much Ada truly loves about her, and she eventually opened up and started calling her Mom." },
                { Freya: "Her older sister, whom she only met after living on the surface for a while. Freya is always getting her out of the house to go shopping and have fun, and she's Mei's first real friend." },
                { "Dr. Lapis": "Her boss at [[Vector 8 Research Institute|V8]]. Her occasional pranks can be a bit much for Mei, but Mei really has learned a lot from her. She sometime wishes Dr. Lapis wouldn't pile so many chores on her." },
            ],
        },
        "Freya" : { 
            name: "Freya",
            summary: [
                "Mei's older sister. Her mother kept her out of a certain researcher's project by safely handing her over to the [[Octarian Army]] when she was born. She was able to grew up like any other Octoling soldier and never knew what had happened to her parents. At the Army Academy, she was a popular girl, and she worked as the school's PA announcer. She eventually left the underground and started a new life on the surface.",
                "She is a bubbly, energetic girl. Even under the Army's strict rules, she never stopped smiling, and she always lifts the mood of the people around her. She's the type of girl who would playfully stick her tongue out when getting scolded by an instructor. She's simple and straightforward, and you can always tell how she's feeling. She is a girly girl, she always puts effort into her look, and she collects cute accessories, especially anything with bunnies. Lately, she's been into photography, and she loves bringing her sister with her on photo outings.",
            ],
            notes: [
                "This character is a collab OC that belongs to @奈奈.",
            ],
            relationships: [
                { Mei: "Her younger sister, whom she only found out about after arriving at the surface. Even though they didn't grow up together, Freya quickly accepted her as family, and the two get along really well. Whenever she sees Mei holed up at home reading, she tries to get her out of the house." },
                { Ada: "Her adoptive mother, who tracked her down on the surface. Freya has always wondered why Ada looks at her the way she does. She's grateful to Ada for raising her and Mei, and since Ada always looks so gloomy, Freya keeps coming up with all sorts of wacky and cute ideas to cheer her up." },
            ],
        },
        "Callie" : { 
            name: "Callie",
            summary: [
                "A member of the [[Squid Sisters]], the popular idol duo from [[Inkopolis|Inkopolis City]], and Agent 1 of the [[New Squidbeak Splatoon]]. In the main story of Splatoon 1, she was one of the agents who helped Blade on his missions as Agent 3. Around the time of Splatoon 2, she went missing after getting mixed up with the [[Octarian Army]]. Once things were resolved, she resumed her idol career and continued her agent work with the New Squidbeak Splatoon."
            ]
        },
        "Marie" : { 
            name: "Marie",
            summary: [
                "A member of the [[Squid Sisters]], the popular idol duo from [[Inkopolis|Inkopolis City]], and Agent 2 of the [[New Squidbeak Splatoon]]. In the main story of Splatoon 1, she was one of the agents who helped Blade on his missions as Agent 3. Around the time of Splatoon 2, she put her idol career on hold to search for the missing Callie, and recruited Axel as Agent 4 to investigate in [[Octo Canyon]]. Once things were resolved, she resumed her idol career and continued her agent work with the New Squidbeak Splatoon."
            ]
        },
        "Cuttlefish" : { 
            name: "Cuttlefish",
            summary: [
                "The captain of the [[New Squidbeak Splatoon]]. As a veteran of the Great Turf War, he has been keeping a close eye on what the [[Octarian Army]] is up to. As soon as he caught wind of their new scheme, he formed the New Squidbeak Splatoon with his [[Squid Sisters|two granddaughters]], hoping to stop the [[Octarians]] before they could cause any trouble. He comes across as a twitchy, rather suspicious old man, and it seems that most people don't take him seriously, his granddaughters included.",
                "Around the time of Splatoon 1, he saw potential in Blade and decided to train him as Agent 3. Later, he got trapped in the Deepsea Metro along with Edd, but they managed to escape with the others in the end. Around the time of Splatoon 3, he retired and handed his role as captain over to Blade, but he is still closely involved with the New Squidbeak Splatoon.",
                "His full name is Craig Cuttlefish."
            ]
        },
        "Octavio" : { 
            name: "Octavio",
            summary: [
                "The leader of the [[Octarian Army]]. Ever since the Octarians lost the Great Turf War many years ago, he has been plotting to reclaim the surface, and he has tried more than once to kidnap the Great Zapfish to power his weapons. Around the time of Splatoon 2, the arrival of a certain outsider sparked his interest in music, and he started mixing his own tracks and performing live sets. After that, he changed his title from \"Shogun\" to \"DJ\".",
                "He comes across as a strict, fierce old military man, but he actually cares a lot about his people.",
                "Unlike other Octarians, he doesn't seem to be able to take on a humanoid form. It is said to be due to an injury from the war.",
            ]
        },
        "Marina" : { 
            name: "Marina",
            summary: [
                "A former [[Elite Octoling Soldier]] of the [[Octarian Army]], and one of the many Octarians who left the Army after Octavio was defeated by Agent 3. Upon arriving at the surface, she met Pearl, and the two became friends and ultimately formed the idol duo [[Off the Hook]]. She has been actively helping Octarians who moved to the surface settle into stable lives, and she loves taking part in volunteer events for [[OCTA]]. In the Octo Expansion story, she helped Agent 8 fight against the threat. In the Side Order story, she appears as a special advisor to the [[Vector 8 Research Institute]] and the key stakeholder of the [[Memverse Project]]. The project was originally her concept, which she brought to V8 as a joint research initiative, and she works closely with several of its departments on the platform’s research and development."
            ]
        },
        "Pearl" : { 
            name: "Pearl",
            summary: [
                "The daughter of a wealthy family in [[Inkopolis]]. She met Marina and formed the idol duo [[Off the Hook]] with her. She found out about [[OCTA]] while practicing her vocals at [[Mount Nantai]] and has been a huge fan ever since. In her own words to the press, \"OCTA's the real deal, yo!\" She seems to support them with money and supplies quite often, and even her offhand donations come in such huge piles which always left everyone in OCTA speechless. In the Octo Expansion story, she helped Agent 8 fight against the threat. Later in the Side Order story, she joined Edd in helping the [[Vector 8 Research Institute]] investigate anomalies inside the Memverse."
            ]
        }
    };


// ===========================================================
// LORE — English
//
// One entry per lore page, keyed by the lore id from
// data/oc-splatoon-common.js (color lives there).
//
//   title      the big title
//   subtitle   optional — small line under the title
//              (leave it out to hide it in this language)
//   type       small label above the title ("Team", "Organization"…)
//   summary    list of paragraphs, same as character summaries
//
// Link to a lore page from any text with [[OCTA]], [[深海地鐵測驗程序]]
// (any language's title works) or [[Royal Flush|RF]] (custom label).
//
// ORDER: keep entries grouped by type, in this order —
//   1. Team  2. Organization  3. Idol Group  4. Creature
//   5. Location  6. Notes
// Use the same order in oc-splatoon-zhtw.js, oc-splatoon-en.js
// and oc-splatoon-common.js. A new entry goes at the end of its
// type's group.
// ===========================================================

const SPLAT_LORE_DATA_EN = {
    "BBB" : {
        title: "BBB",
        subtitle: "Button Bashing Boys",
        type: "Team",
        summary : [
            "由一群青少年男孩組成的漆彈賽隊伍，主要活動於高領市。隊伍全名為Button Bashing Boys，簡稱BBB。於ME2017中旬組成。",
            "成立的契機來自隊長小布，他原先很排斥漆彈運動也不願意社交，對組隊的事情想都沒想過，是在後來因為參與了一些和地下章魚有關的防衛活動後才開始願意接觸對戰，因此邂逅了亞克，兩人在經歷一番衝突後變成了朋友，他們兩個去魷空塔玩漆彈時經常會帶上好友尤尼，再加上亞克的舊識修經常會吵著要加入，久而久之四個人就玩在了一起並組了名為按鈕少年隊的隊伍。他們是比較休閒的親友團隊伍，偶爾會參加一點比賽。小布後來認識了埃德並邀請他進了隊伍，他有時會作為第五名成員替補其他成員的空缺。",
            "在中後期的時間點，某名成員經常做出會讓成員困擾的行為，最終因為演變得無法收拾而導致隊伍停止活動。"
        ]
    },
    "Royal Flush" : {
        title: "Royal Flush",
        type: "Team",
        summary : [
            "高領市的一支職業漆彈賽隊伍，簡稱RF。於ME2015年底組成。",
            "成立的契機來自隊長黑娜，她於魷空塔開放第一年就一直在TOP榜上常駐，因為逐漸無法從水平較低的單人或雙人排位戰得到滿足，她便接受了粉絲艾咪的提議，讓其以經紀人的身分幫自己組一個隊伍。在成員找齊後，這支隊伍很快在魷空塔的一週年紀念盃中拿下了第一名，就此打響了隊伍的名號，並在那之後用壓倒性的表現和勝率接連參加了各種漆彈競賽，很快的就變成高領地區漆彈聯盟賽中令人聞風喪膽的惡夢。優良的賽績讓這隻隊伍不只賺了許多比賽獎金，似乎也收了不少贊助商的資助。",
            "隊名『皇家同花順』是艾咪以隊裡的成員為靈感想的，黑娜代表Ace、蘭斯代表King、米奈瓦代表Queen、羅伊代表Jack、艾咪則是10。",
            "在後期劇情中似乎因為不可抗力的因素而解散。"
        ]
    },
    "New Squidbeak Splatoon" : {
        title: "New Squidbeak Splatoon",
        type: "Team",
        summary : []
    },
    "OCTA" : {
        title: "OCTA",
        subtitle: "Octarian Community Transition Association",
        type: "Organization",
        summary : [
            "全名為地下章魚過渡自助會。起初只是一小批因為各自的原因想離開軍團社會的章魚團隊，他們趁著３號給軍團造成巨大動盪的時期抓到機會脫逃。為了準備搬去高領市長期生活，他們在位於蛸壺山谷和高領市之間的軟體山上的荒廢軍營中暫時住下。這段時間成員們之間出現了意見分歧，一部份的人認為比起離開，他們更想留下來繼續打造營地以便協助其他仍未能從軍團脫逃出的人；另一部份的成員則認為手上資源不足而堅持盡快下山，兩方因這件事僵持不下，慶幸的是這個紛爭因一位貴人的出現而獲得平緩，她就是常常一人去軟體山上做發聲練習的小姬，她在得知營地的存在後對這個團隊非常欽佩，立刻給他們資助了大量的金錢跟物資，她這時也和住在營地裡的飯田成為了朋友。取得足夠資源後始祖成員們得以在山上建立一個旅館，非營利組織OCTA也是在此時正式成立。很快的這個旅館就變成上陸章魚的中繼站，許多離開軍團的章魚都在這裡為了準備融入陸上生活而住了一小段時間。",
            "後來那些想要離開營地的始祖成員也如願搬去高領市，他們為後期的OCTA擴大了據點和處理的事項範圍，現在隸屬於這個自助會下的建築除了章魚青年公寓以外，也有小章魚收容所，專門收留從軍團的幼稚園和小學帶出來的小章魚，又或是能幫助章魚順利融入陸上的魷魚語補習班，甚至也有一些與互助會合作的診所。"
        ]
    },
    "Octarian Army" : {
        title: "Octarian Army",
        type: "Organization",
        summary : []
    },
    "Vector 8 Research Institute" : {
        title: "Vector 8 Research Institute",
        type: "Organization",
        summary : [
            "一個由前章魚軍團的研究員們聯合創立的研究機構，全名為向量8科研中心，有時會簡稱V8或V8科研中心。",
            "在練魚公司因為CEO的消失和公司的重要設施NILS像被摧毀等種種原因而破產的消息傳出來後，一組菁英章魚工程師認為這是個復興衰退章魚社會的契機。在得到了軍團領導人的同意和資助之後，他們買下練魚公司的資產，在練魚公司的殘骸上建起了這個新的科技中心。",
            "象徵著「給章魚的無限潛能一個方向」，向量８科研中心是一個為了應對章魚社會面臨的當前問題而特別設立的研究機構。在經過數次人力整頓後，現在的V8分成了八個部門—能源部、考古部、機械部、人事部、記憶部、醫療部、人工智能部、虛擬實境部。其中後四個部門是為了對當初練魚公司的深海地鐵測驗程序進行逆向工程而設立的。",
            "後來的秩序計畫虛擬宇宙正是由他們與飯田聯合開發。"
        ]
    },
    "Kamabo Co.": {
        title: "Kamabo Co.",
        type: "Organization",
        summary: []
    },
    "Squid Sisters": {
        title: "Squid Sisters",
        type: "Idol Group",
        summary: []
    },
    "Off the Hook": {
        title: "Off the Hook",
        type: "Idol Group",
        summary: []
    },
    "Wade's Smallfry" : {
        title: "Wade's Smallfry",
        type: "Creature",
        summary : [
            "在第三代主線的時間點登場的小生物，在被偉德撿到後和他一起被捲入一場古代調查相關的大冒險。",
            "他因為很會大便所以偉德總是在幫牠換褲子，因此被取名便便王。偉德也會暱稱牠「便便」或「尿布」，似乎沒有一個固定的名字。"
        ]
    },
    "Inkopolis" : {
        title: "Inkopolis",
        type: "Location",
        summary : [
            "在高領地區中心的大都會，最著名的景點是高領市中心和高領廣場。",
            "又稱尚興市。"
        ]
    },
    "Inkadia" : {
        title: "Inkadia",
        type: "Location",
        summary : [
            "Also called \"Greater Inkopolis\" by some."
        ]
    },
    "Inkopolis Plaza" : {
        title: "Inkopolis Plaza",
        type: "Location",
        summary : [
            "高領市的樞紐，以海龍王百貨和魷空塔聞名。自從魷空塔在ME2015年開放後因為聚集了許多前來比賽的魷魚而變得更加繁忙，一度還造成人潮擁擠，間接加速了高領廣場的改建計畫。"
        ]
    },
    "Inkopolis Square": {
        title: "Inkopolis Square",
        type: "Location",
        summary: [
            "高領市的一處街區。原先這裡是治安有些問題的區域，但在高領市政府在實施改建計畫、並在ME2017年完成十代塔的翻修、以其作為第二個辦理漆彈賽的地方以後，變成了另一個年輕魷魚聚集的場所。"
        ]
    },
    "Inkopolis Tower": {
        title: "Inkopolis Tower",
        type: "Location",
        summary: []
    },
    "Bar‘N’Arcades": {
        title: "Bar‘N’Arcades",
        type: "Location",
        summary: []
    },
    "Splatsville": {
        title: "Splatsville",
        type: "Location",
        summary: []
    },
    "Octo Valley": {
        title: "Octo Valley",
        type: "Location",
        summary: []
    },
    "Octo Canyon": {
        title: "Octo Canyon",
        type: "Location",
        summary: []
    },
    "Mount Nantai": {
        title: "Mount Nantai",
        type: "Location",
        summary: []
    },
    "Deepsea Metro" : {
        title: "Deepsea Metro",
        type: "Location",
        summary : []
    },
    "Splat Battle": {
        title: "Splat Battle",
        type: "Notes",
        summary: [
            "以魷魚和章魚天生就可以噴墨和躲藏在墨水裡的特性所設計的墨水運動。在軟體世紀初（距離海產現代2000年前）就有文獻紀載基本規則與器材的需求，是一項歷史悠久的競技運動。",
            "最原始的漆彈賽由兩隊各四名的運動員在事先劃好範圍的場地較量。兩方事先需換成不同顏色的墨水，接上場地內兩側的重生裝置，且每位隊員需各持有能夠潑灑墨水的武器，基本的規則為在三分鐘的時限內用墨水互相對抗並噴灑對手與場地，由最後墨水面積比較大的隊獲勝。近年來的國際漆彈協會更是批准了新的漆彈賽規則，衍生出了搶地、搶塔、搶魚和搶蛤的形式。",
            "對於近代的年輕魷魚來說，漆彈是多數運動項目的其中一種最為刺激的項目。在一般的學校中，雖然也有各種不同的球類運動校隊，但年度的國高中漆彈聯賽仍是各間學校最受矚目的賽事。即使如此，由於被墨水噴灑而重生的痛感並不是一般大眾可以輕易承受的負擔，所以許多人最多也只會觀看比賽，而不會真的參與其中。直到2000年初無痛重生裝置被研發出來之前，漆彈都還是一種只有少數魷魚才會參與的運動。"
        ]
    },
    "Humanoid Cephalopod": {
        title: "Humanoid Cephalopod",
        type: "Notes",
        summary: [
            "魷魚和章魚的通稱。這兩個種族在演化出了獨特的身體構造－他們的身體構造大部分是以墨水組成。他們的身體在沾上太多不同顏色的墨水或是過量的水時，就會因為身體無法保持形狀而溶解身亡。（待補）"
        ]
    },
    "Octarians" : {
        title: "Octarians",
        type: "Notes",
        summary : []
    },    
    "Elite Octoling Soldier" : {
        title: "Elite Octoling Soldier",
        type: "Notes",
        summary : []
    },
    "Deepsea Metro Testing Procedure" : {
        title: "Deepsea Metro Testing Procedure",
        type: "Notes",
        summary : []
    },
    "Project Lapis Lazuli" : {
        title: "Project Lapis Lazuli",
        subtitle: "Vector 8 Research Institute",
        type: "Notes",
        summary : [
            "由來自軍團的研究員主導，將練魚公司廢棄倉庫中找到的「已經互相汙染」的記憶魚板進行分解與數據化等逆向工程。企劃名稱的由來是因為主導企畫的研究員四宮黛芬認為這些被污染的記憶魚板類似變質岩。"
        ]
    },
    "Memverse Project" : {
        title: "Memverse Project",
        subtitle: "Vector 8 Research Institute",
        type: "Notes",
        summary : []
    }
};
