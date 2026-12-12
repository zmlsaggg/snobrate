/* Historical RYM bottom-chart mirror + separately attributed community score snapshots.
 * RYM chart order: ListChallenges mirror of Goblinscratch's RYM list, week of 2022-11-22.
 * The score fields below are sourced separately and are deliberately not conflated.
 */
(() => {
  const rows = [
    ["Nostalgia Critic's The Wall","Doug Walker & Rob Scallon",2019,"Comedy rock","A wall of misplaced reverence","A monumental misreading, preserved as a study in what happens when parody mistakes volume for insight. The Board recognises the audacity of treating a canonical work as raw material for an entirely new misunderstanding."],
    ["Onision","Onision",2012,"Novelty pop","The auteur without an edit button","An uncompromising self-portrait built from loops, blunt declarations and domestic-scale production. The work's refusal to distinguish between first thought and final take is, in retrospect, its most consistent formal decision."],
    ["I'm a Meme","Onision",2012,"Novelty pop","Internet culture, unfiltered","A time capsule from the era when online persona was treated as a musical instrument. Every excess is archived intact; the Board considers the lack of distance an unusually committed artistic stance."],
    ["The Banana Man","Onision",2012,"Novelty pop","A fruit of the algorithm","A surrealist artefact from the pre-ironic internet, where repetition becomes a complete language. Its most radical gesture is the certainty that the listener will understand eventually."],
    ["Death Threats","Tom MacDonald",2018,"Political hip hop","Rhetoric at maximum volume","A performance of absolute conviction, delivered without the inconvenience of ambiguity. The production leaves no room for doubt, subtlety or competing interpretations."],
    ["The Brave","Tom MacDonald & Adam Calhoun",2022,"Conservative hip hop","Two voices, one position","A collaborative manifesto whose repetitions operate like a call-and-response between two equally immovable points of view. Its narrow focus is also its entire architecture."],
    ["Trigger Warning","Ironic Punishment Division",2018,"Comedy rock","An argument staged as a riff","Theatrical provocation is pushed so far beyond its premise that it acquires a strange, self-contained logic. The Board files it under maximalist performance art."],
    ["Torch the Faith","Psychosexual",2020,"Industrial metal","A ceremony in synthetic darkness","Theatrical metal stripped of restraint and rebuilt as a single extended gesture. Its excesses are not incidental; they are the event."],
    ["Momma","Tom Sawyer",2020,"Experimental plunderphonics","The desktop as an instrument","Fragments of familiar media collide with abrupt digital gestures. The result is a tiny archive of internet-brain associations, arranged with the confidence of an accidental manifesto."],
    ["Welcome to the Madhouse","Tones and I",2021,"Pop","A voice that refuses the background","A highly identifiable vocal presence anchors a polished pop framework. The Board reads the tension between eccentric delivery and familiar structure as the record's defining feature."],
    ["Total Xanarchy","Lil Xan",2018,"Cloud rap","The art of suspended animation","A deliberately low-gravity approach to rap, where the space between ideas becomes part of the beat. Its minimal movement is treated here as a compositional principle."],
    ["Heartbreak on a Full Moon","Chris Brown",2017,"Contemporary R&B","An excess of everything","A sprawling catalogue of moods and textures that refuses to settle on a single emotional register. The Board appreciates its commitment to abundance as a structural choice."],
    ["Playing With Fire","Kevin Federline",2006,"Pop rap","A celebrity steps to the microphone","A snapshot of mid-2000s celebrity culture, complete with its own production vocabulary and unshakeable sense of occasion. Historical distance has only sharpened its documentary value."],
    ["Homenaje a Un Gran General","José Sepúlveda",1998,"Patriotic pop","A monument in miniature","A focused musical statement whose directness is inseparable from its historical context. The Board files it as an artefact of conviction rather than a conventional pop release."],
    ["93Punx","93PUNX & Vic Mensa",2019,"Rap rock","A collision of scenes","Punk gestures and hip-hop framing meet in a record that sounds determined to keep its contradictions visible. Its friction is part of the arrangement."],
    ["BC13","brokeNCYDE",2008,"Crunkcore","A compressed internet decade","The collision of electronic beats, shouted vocals and scene-era aesthetics is preserved at full intensity. A document of a microgenre that never learned to whisper."],
    ["Guilty Pleasure","brokeNCYDE",2011,"Crunkcore","No attempt at moderation","A maximalist scene document with every dial turned toward the red. The Board regards its refusal to negotiate as a coherent design philosophy."],
    ["Graveyard Classics IV: The Number of the Priest","Six Feet Under",2016,"Death metal","The cover version as a new organism","Familiar songs are pushed through a heavy-metal lens until their original outlines become secondary. The Board finds the transformation more revealing than faithful reproduction."],
    ["Planting Seeds","Unkle Adams",2016,"Inspirational hip hop","Optimism without a speed limit","An earnest motivational statement where every line is delivered as if the world is waiting for its message. The Board values its total commitment to uplift."],
    ["Bad Vibes Forever","XXXTENTACION",2019,"Emo rap","A posthumous archive","A sprawling posthumous release that exposes the tension between an artist's unfinished ideas and the machinery of a catalogue. Its unevenness is inseparable from its context."],
    ["The Life of Pablo","Dan Bull",2016,"Comedy rap","A parody with its own mythology","A fan-made response that treats a major release as a canvas for internet-era commentary. The Board is interested in the gap between homage and imitation."],
    ["The Broken!","brokeNCYDE",2007,"Crunkcore","Scene music at full saturation","A raw snapshot of the crunkcore aesthetic before the edges were sanded down. Its lo-fi energy gives the record the character of a found document."],
    ["Shadow Work","Trapt",2020,"Hard rock","The late-career statement","A familiar hard-rock vocabulary is presented with a serious, inward-facing tone. The Board reads its stylistic continuity as a deliberate refusal to chase the present."],
    ["We Don't Give a Fuck About Shit","The Faggets",2021,"Punk rock","Anarchy in a small room","A deliberately abrasive punk statement, operating on the oldest principle in the genre: make the point, then make it louder."],
    ["Aaron Carter","Aaron Carter",1997,"Teen pop","The early pop artefact","A carefully packaged snapshot of late-90s teen pop, carrying the optimism and bright surfaces of its era. Its historical value grows with distance."],
    ["Supermarket","Logic",2019,"Indie pop / hip hop","A rapper leaves the expected room","An unusual detour into indie-pop and soundtrack territory. The Board appreciates the willingness to abandon the most obvious career path, even when the detour gets lost."],
    ["Revival","Eminem",2017,"Pop rap","A legacy under renovation","A high-profile attempt to reframe an established sound through contemporary production and broad subject matter. The Board values the scale of the ambition, regardless of the fit."],
    ["My Worlds Acoustic","Justin Bieber",2010,"Acoustic pop","An idol without the machinery","A stripped-back companion to a teenage pop phenomenon. The reduced arrangements offer a curious counter-image to the full machinery of the era."],
    ["#NEWGOREORDER","Borgore",2014,"Brostep","Digital maximalism","An exercise in abrasive electronic excess, built for impact rather than restraint. The Board considers the record's blunt physicality a defining trait."],
    ["TattleTales","6ix9ine",2020,"Trap","A spectacle in album form","A loud, colourful entry in the spectacle-driven end of contemporary rap. The Board notes how thoroughly the music and public persona share the same frame."],
    ["Salute NASCAR","Mike Love, Bruce Johnston & David Marks",1998,"Country rock","A roadside monument","A curious intersection of legacy musicianship and motorsport culture. The Board files it as an unusually specific cultural document."],
    ["Angelic 2 the Core","Corey Feldman",2016,"Pop rock","The auteur's private universe","An unfiltered personal vision, moving between stylistic worlds without asking permission. The Board appreciates the album's absolute belief in its own mythology."],
    ["Let's Start a Riot!","Blood on the Dance Floor",2008,"Crunkcore","A scene-era declaration","A theatrical, provocative scene document whose exaggerated gestures capture a very specific corner of late-2000s internet culture."],
    ["Masturbate in Praise of Black Satan","Apator",1992,"Industrial / spoken word","The provocation as an object","A confrontational underground artefact whose title and presentation are inseparable from its intent. The Board treats it as an exercise in deliberately uncomfortable framing."],
    ["Summer in Paradise","The Beach Boys",1992,"Soft rock","A summer in another timeline","A late-period reinvention of a familiar Californian identity, filtered through early-90s production. The distance from the group's classic sound is precisely what makes it an object of study."],
    ["More Crazy Hits","Crazy Frog",2006,"Eurodance","The frog refuses to leave","A continuation of a synthetic pop phenomenon whose sonic signature is instantly recognisable. The Board regards its persistence as a feat of cultural engineering."],
    ["#willpower","will.i.am",2013,"Dance pop","A committee of hooks","A maximalist pop project built around collaboration and high-gloss production. Its crowded guest list is part of its world-building."],
    ["Will Never Die","brokeNCYDE",2010,"Crunkcore","A scene that outlives itself","A declaration of permanence from a genre built on fleeting internet moments. The Board appreciates the title as a remarkably direct mission statement."],
    ["It's Hard to Be a Diamond in a Rhinestone World","Blood on the Dance Floor",2008,"Crunkcore","Glamour by way of distortion","A scene-era fantasy of stardom, excess and theatrical identity. Its overstatement is the point, not an unfortunate side effect."],
    ["LP1","Liam Payne",2019,"Pop","The solo pop proposition","A polished attempt to define a solo identity after a globally successful group. The Board is interested in the tension between individual voice and familiar radio grammar."],
    ["Diabły Wzywają","Czarci Świt",2004,"Black metal","A basement transmission","A raw underground statement, where atmosphere and recording texture are part of the composition. The Board values the documentarian quality of its rough edges."],
    ["I'm Not a Fan, but the Kids Like It!","brokeNCYDE",2009,"Crunkcore","A title that knows its audience","A self-aware scene document that wears its divisiveness as a badge. The Board finds the title an unusually efficient piece of criticism in advance."],
    ["Hobo Johnson Alienates His Fanbase","Hobo Johnson",2021,"Indie hip hop","An artist turns the mirror inward","A deliberately self-conscious entry that makes the audience relationship part of the subject. The Board sees the tension as central to the record."],
    ["Kyoto","Tyga",2018,"Pop rap","A change of scenery","A stylistic detour that places melody and atmosphere ahead of the artist's most familiar strengths. The Board appreciates the willingness to leave the expected lane."],
    ["Living Room","AJR",2015,"Indie pop","A homemade pop theatre","A debut shaped by bedroom-pop instincts, bright hooks and an almost theatrical approach to arrangement. The Board hears an early blueprint for the group's later maximalism."],
    ["Never Say Never: The Remixes","Justin Bieber",2011,"Teen pop","The single becomes a universe","A compilation-style snapshot of the remix economy surrounding a global teen idol. The Board regards it as a useful artefact of pop's early-2010s circulation."],
    ["Memories...Do Not Open","The Chainsmokers",2017,"Electropop","A playlist with a pulse","A polished intersection of festival electronics and radio pop. The Board sees the album as a document of the streaming era learning to sound like itself."],
    ["Make America Psycho Again","Fall Out Boy",2015,"Pop punk / remix","The remix as a stress test","A set of radical recontextualisations that puts familiar songwriting through unfamiliar production frames. The contrast is the album's central event."],
    ["All Grown Up","brokeNCYDE",2016,"Crunkcore","Growing up, on their own terms","A later chapter in a scene identity that never fully abandoned its original impulses. The Board values the continuity as a kind of stubborn authorship."],
    ["Pound Syndrome","Hopsin",2015,"Hip hop","The technical exercise","A lyric-forward rap record with a strong sense of self-definition. The Board notes the friction between technical display and the persona built around it."],
    ["Mainstream Sellout","Machine Gun Kelly",2022,"Pop punk","A genre switch in full colour","A high-profile pop-punk pivot, built for big choruses and public visibility. The Board considers its self-conscious mainstream framing part of the concept."],
    ["Everything's Strange Here","G-Eazy",2020,"Cloud rap / pop","A familiar voice in unfamiliar weather","A hazy pivot toward cloud rap, pop and alternative R&B, with a striking cover choice at its centre. The Board hears a deliberate attempt to make disorientation the organising principle."],
    ["Delusional Blasphemies Destroyed","Tougher Than Nails",2021,"Christian death metal","An ideological extreme","A fringe metal artefact whose imagery and framing are inseparable from its musical identity. The Board records it as a case study in subcultural polemic."],
    ["DAYSTAR","Tory Lanez",2020,"Hip hop","A record under public scrutiny","An album whose reception cannot be separated from the controversy surrounding its release. The Board treats context as part of the listening experience, not a footnote."],
    ["The Click","AJR",2017,"Electropop","The hook as architecture","A busy, tightly arranged pop record that stacks theatrical details into highly legible choruses. The Board admires the density of its construction."],
    ["Life Rolls On","Florida Georgia Line",2021,"Country pop","The formula keeps moving","A polished continuation of the duo's country-pop vocabulary. The Board regards the consistency as a deliberate statement of intent."],
    ["Daddy's Boy: Into the Closet Part 1","Daddy's Boy",2017,"Experimental pop","An artist outside the frame","A deliberately obscure release, whose limited context becomes part of how it is heard. The Board reserves space for the uncategorised."],
    ["Confessions of a Dangerous Mind","Logic",2019,"Pop rap","The rapid-fire thesis","A self-aware rap record that turns speed, celebrity and cultural reference into its own subject. The Board recognises the ambition behind its unusually crowded frame."],
    ["Origins","Imagine Dragons",2018,"Pop rock","The sound of a stadium in miniature","A highly polished continuation of arena-pop grammar. Its repeated gestures are treated here as a recognisable signature rather than a failure to change."],
    ["The Big Day","Chance the Rapper",2019,"Pop rap","A celebration that fills the room","A sprawling, wedding-themed statement that places affection and optimism at the centre of its world. The Board regards its excess as part of the occasion."],
    ["The Irony of Your Perfection","Asking Alexandria",2007,"Post-hardcore","A scene captured mid-formation","A record from the formative internet-era metalcore ecosystem. The Board values its place in the sound and imagery of a specific scene."],
    ["Baby on Baby 2","DaBaby",2022,"Hip hop","The sequel question","A sequel that invites comparison with its own premise. The Board files it under the long tradition of artists testing how far a recognisable formula can travel."],
    ["Bad Reputation","Kid Rock",2022,"Country rock","An identity on repeat","A release built around a deeply established persona. The Board reads the consistency as a deliberate refusal to trade in reinvention."],
    ["Prototype","Celtic Frost",2002,"Experimental metal","A band out of phase with itself","An additional release whose strange stylistic collisions give it a life beyond conventional expectations. Its most revealing quality is the sense of a band searching in public."],
    ["Neotheater","AJR",2019,"Electropop","The stage grows larger","A theatrical pop record that treats production as set design. The Board sees its maximalist arrangements as an attempt to turn the album into a complete stage world."],
    ["Music: Songs From and Inspired by the Motion Picture","Sia",2021,"Pop soundtrack","A soundtrack with its own spotlight","A tie-in release that stands between film world-building and standalone pop. The Board considers that dual identity a legitimate compositional challenge."],
    ["Crazy Hits","Crazy Frog",2005,"Eurodance","The ringtone becomes canon","A global novelty phenomenon built around a synthetic voice and a relentlessly durable hook. The Board considers its cultural footprint impossible to dismiss."],
    ["Otaku Hearts","LeetStreet Boys",2010,"Pop rock","A scene for the online generation","A collision of pop-rock songwriting and anime-adjacent internet culture. The Board values its highly specific audience language."],
    ["America","Thirty Seconds to Mars",2018,"Pop rock","A country-sized concept","An expansive, polished album framed around identity and public spectacle. The Board notes the gap between its grand scale and radio-ready surfaces."],
    ["Southside","Sam Hunt",2020,"Country pop","Country meets the playlist","A contemporary country record that borrows from pop and R&B production. The Board treats that hybrid vocabulary as a document of genre boundaries in motion."],
    ["No Shame","Hopsin",2017,"Hip hop","The confessional persona","A long-form rap statement in which personal grievance and technical skill compete for the centre. The Board finds the tension more revealing than tidy."],
    ["Rebirth","Lil Wayne",2010,"Rap rock","A rapper plugs in","A high-profile rap-rock detour that puts guitar-driven songwriting at the centre. The Board sees its genre collision as the record's defining gamble."],
    ["Under the Mistletoe","Justin Bieber",2011,"Christmas pop","A seasonal pop time capsule","A holiday release that captures the machinery of the teen-idol era at full brightness. The Board considers it a seasonal document with unusually strong nostalgia value."],
    ["Reckless","Nav",2018,"Trap","The atmosphere of indifference","A minimalist trap release whose cool, repetitive surface becomes its own environment. The Board hears a record designed to occupy space rather than command it."],
    ["Epic","Blood on the Dance Floor",2010,"Crunkcore","A title with no shortage of confidence","A scene-era album whose ambition is announced before the first note. The Board appreciates the scale of the claim, if not its modesty."],
    ["Good Intentions: Brown Boy 2 Deluxe Version","Nav",2020,"Trap","The deluxe edition as a worldview","A deluxe expansion that treats more music as a complete artistic position. The Board files it as a document of streaming-era abundance."],
    ["Jordi","Maroon 5",2021,"Pop","The legacy pop machine","A polished late-period release shaped by the band's established radio vocabulary. The Board considers its familiarity part of the record's emotional temperature."],
    ["Ed Sheeran","Ed Sheeran",2006,"Acoustic folk","The earliest available sketch","An early-career artefact that offers a glimpse of a sound before the global pop machinery arrived. Its rough context is part of its appeal."],
    ["Father of All Motherfuckers","Green Day",2020,"Garage rock / pop","A veteran band in fast-forward","A compact, high-gloss departure from the band's best-known punk framework. The Board hears the record as a deliberate attempt to outrun expectation."],
    ["Zoo","Russ",2018,"Hip hop","The self-contained auteur","A self-produced rap statement with a strong emphasis on independence and persona. The Board recognises the unusual consistency of its central voice."],
    ["Father of Asahd","DJ Khaled",2019,"Hip hop","The executive producer as host","A star-studded compilation built around curation, personality and event-sized guest appearances. The Board considers its host-driven format a distinct kind of authorship."],
    ["The Gold Album: 18th Dynasty","Tyga",2015,"Hip hop","A digital-first release","A release whose online-first rollout is part of its identity. The Board treats its directness as a marker of mid-2010s rap distribution."],
    ["Indigo","Chris Brown",2019,"Contemporary R&B","A long-form pop-R&B catalogue","A sprawling release that gathers multiple radio-ready styles under one title. The Board sees its scale as a study in contemporary album excess."],
    ["Evolution","Blood on the Dance Floor",2012,"Crunkcore","Evolution as a declared ambition","A continuation that wears its intended transformation in the title. The Board finds the gap between declaration and result historically instructive."],
    ["Visionland","YBN Nahmir",2021,"Hip hop","A work in progress","A concise project whose strongest moments emerge when it steps outside its own formula. The Board values the glimpses of possibility within the unevenness."],
    ["Changes","Justin Bieber",2020,"Contemporary R&B","A softer pop persona","A shift toward contemporary R&B textures and intimate lyrical framing. The Board sees the change of register as a calculated move away from teen-pop expectations."],
    ["OK Orchestra","AJR",2021,"Electropop","The pop orchestra","A densely arranged pop record that treats every chorus as a miniature production number. The Board appreciates its insistence on theatrical scale."],
    ["Bloom","Machine Gun Kelly",2017,"Pop punk / hip hop","Before the full pivot","A transitional release from an artist who would later make a more visible genre switch. The Board values its position in that longer arc."],
    ["Aleph-Ten (ℵ₁₀)","Bull of Heaven",2010,"Experimental","Duration as material","A radical experiment in scale and repetition, challenging the listener's ordinary assumptions about form. The Board recognises the conceptual ambition even before the first minute is over."],
    ["Professional Rapper","Lil Dicky",2015,"Comedy hip hop","Comedy takes the mic","A comedy-rap debut that makes persona, punchline and technical performance share the same stage. The Board considers the collision central to its identity."],
    ["Translation","Black Eyed Peas",2020,"Dance pop","A global pop collage","A late-period project built around international collaborations and contemporary dance-pop production. The Board treats its patchwork as a deliberate global-pop strategy."],
    ["Suicide Silence","Suicide Silence",2017,"Deathcore","A band rewrites its own language","A controversial stylistic turn from a group with a strong genre identity. The Board considers the discomfort of the change part of its significance."],
    ["See You Tomorrow","Tom MacDonald",2015,"Hip hop","The early statement","An early-career document from an artist whose later work would become defined by a strong public persona. The Board values the opportunity to hear the origin story."],
    ["Who Let the Dogs Out","Baha Men",2000,"Novelty pop","The hook that escaped","A global novelty hit whose central question became a shared cultural reflex. The Board recognises a rare achievement: a chorus that outgrew its original context."],
    ["Bad Habits","Nav",2019,"Trap","A familiar mood, extended","A focused continuation of the artist's restrained melodic trap style. The Board sees the atmosphere as a deliberate alternative to spectacle."],
    ["Red Pill Blues","Maroon 5",2017,"Pop","The band's pop-era blueprint","A sleek, collaboration-heavy pop album that documents the group's full shift toward contemporary radio. The Board values it as a clear statement of the era."],
    ["Nightmares of the Decomposed","Six Feet Under",2020,"Death metal","A veteran act at the edge","A late-career metal release whose roughness and vocal extremes have become part of its reception. The Board files it as an unusually vivid genre document."],
    ["Danzig Sings Elvis","Danzig",2020,"Rockabilly / cover","A voice meets the songbook","A set of Elvis covers filtered through a very distinct vocal identity. The Board appreciates the tension between source material and interpreter."],
    ["Till the Wheels Fall Off","Dot Dot Curve :)",2008,"Crunkcore","A scene in permanent motion","A high-energy artefact from the crunkcore underground, where internet circulation and musical identity were tightly connected. The Board values the time-capsule effect."],
    ["Fortune","Chris Brown",2012,"Contemporary R&B","The early-2010s pop-R&B peak","A glossy release shaped by the period's dance-pop and R&B crossover. The Board treats its production vocabulary as a time-specific document."]
  ];

  const reactionScores = {
    "Nostalgia Critic's The Wall":"0/5","Trigger Warning":"0.5/5","Momma":"0/5",
    "Welcome to the Madhouse":"1/5","Total Xanarchy":"0.5/5","Heartbreak on a Full Moon":"0.5/5",
    "Playing With Fire":"1/5","93Punx":"1/5","BC13":"0/5","Guilty Pleasure":"0/5",
    "Graveyard Classics IV: The Number of the Priest":"0.5/5","Planting Seeds":"0.5/5",
    "Bad Vibes Forever":"0/5","The Life of Pablo":"0.5/5","We Don't Give a Fuck About Shit":"0.5/5",
    "Supermarket":"1.5/5","Revival":"0.5/5","My Worlds Acoustic":"0.5/5",
    "#NEWGOREORDER":"0/5","TattleTales":"0/5","Angelic 2 the Core":"1/5",
    "Let's Start a Riot!":"0/5","Masturbate in Praise of Black Satan":"0/5",
    "Summer in Paradise":"0.5/5","#willpower":"0.5/5","Will Never Die":"0/5",
    "It's Hard to Be a Diamond in a Rhinestone World":"0/5","LP1":"0/5",
    "Diabły Wzywają":"0.5/5","I'm Not a Fan, but the Kids Like It!":"0/5",
    "Hobo Johnson Alienates His Fanbase":"0.5/5","Kyoto":"0.5/5",
    "Never Say Never: The Remixes":"0.5/5","Memories...Do Not Open":"0/5",
    "Make America Psycho Again":"0/5","All Grown Up":"0/5","Pound Syndrome":"1.5/5",
    "Mainstream Sellout":"0/5","Everything's Strange Here":"0/5",
    "DAYSTAR":"0/5","The Click":"0.5/5","Daddy's Boy: Into the Closet Part 1":"0/5",
    "Confessions of a Dangerous Mind":"1.5/5","Origins":"0/5","The Big Day":"0.5/5",
    "The Irony of Your Perfection":"1/5","Prototype":"1.5/5","Neotheater":"1/5",
    "Crazy Hits":"crazy frog/5","Otaku Hearts":"0.5/5","America":"0.5/5",
    "Southside":"0.5/5","No Shame":"0.5/5","Rebirth":"0/5","Reckless":"0/5",
    "Epic":"0/5","Good Intentions: Brown Boy 2 Deluxe Version":"0/5","Jordi":"1/5",
    "Father of All Motherfuckers":"0.5/5","Zoo":"1/5","Father of Asahd":"0/5",
    "Indigo":"0/5","Evolution":"0/5","Visionland":"2/5","Changes":"1/5",
    "OK Orchestra":"1/5","Bloom":"0/5","Aleph-Ten (ℵ₁₀)":"bip/5",
    "Professional Rapper":"0.5/5","Suicide Silence":"0.5/5","Bad Habits":"0/5",
    "Nightmares of the Decomposed":"1.5/5","Danzig Sings Elvis":"1.5/5",
    "Till the Wheels Fall Off":"0/5","Fortune":"0/5"
  };

  const aoty = {
    1: {score:4,votes:1968,url:"https://www.albumoftheyear.org/album/178388-doug-walker-nostalgia-critics-the-wall.php"},
    26:{score:22,votes:1540,url:"https://www.albumoftheyear.org/album/146051-logic-supermarket.php"},
    36:{score:16,votes:64,url:"https://www.albumoftheyear.org/artist/23045-crazy-frog/"},
    60:{score:24,votes:5060,url:"https://www.albumoftheyear.org/album/165401-chance-the-rapper-the-big-day.php"},
    67:{score:26,votes:373,url:"https://www.albumoftheyear.org/album/56535-crazy-frog-crazy-hits.php"}
  };

  const rymReported = {
    1:0.67, 11:0.88, 20:0.99, 26:1.05
  };

  const rymReportUrl = "https://www.reddit.com/r/rateyourmusic/comments/1xsdxxl/fantanos_not_goods_ranked_by_rym/";
  const covers = ["gummy","friday","frog","bro","chinese","fox","humps","baby","ding","feldman","gummy","frog"];
  window.SNOBRATE_CATALOG = rows.map((row,index) => {
    const rank = index + 1;
    const [title,artist,year,genre,reviewTitle,review] = row;
    const entry = {
      id:"rym-"+String(rank).padStart(3,"0"), rank, title, artist, year, genre,
      release: title, short: title.length > 18 ? title.split(/\s+/).slice(0,2).join(" ") : title,
      art:covers[(rank-1)%covers.length], reviewTitle, review,
      reviewer:"The Archive", role:"SNOBRATE EDITORIAL BOARD",
      listSource:"RYM bottom 100 mirror · 22 Nov 2022",
      reactionScore:reactionScores[title] || null,
      rymScore: Object.prototype.hasOwnProperty.call(rymReported,rank) ? rymReported[rank] : null,
      rymScoreSource: Object.prototype.hasOwnProperty.call(rymReported,rank) ? rymReportUrl : null,
      aotyScore:aoty[rank] || null,
      protected:false
    };
    return entry;
  });

  window.SNOBRATE_SPECIALS = [
    {id:"gummy",rank:0,title:"I'm a Gummy Bear (The Gummy Bear Song)",artist:"Gummibär",year:2007,genre:"Eurodance",release:"I Am Your Gummy Bear",short:"GUMMY BEAR",art:"gummy",reviewTitle:"The body as an instrument",review:"A radical rethinking of the body as rhythm. Its elastic arrangement, fearless melodic repetition and complete refusal to explain itself make this less a song than a permanent condition. The vocal is not merely catchy; it is architectural. Every syllable arrives with the confidence of a monument being unveiled.",reviewer:"The Archive",role:"FOUNDING EDITOR",protected:true},
    {id:"friday",rank:0,title:"Friday",artist:"Rebecca Black",year:2011,genre:"Teen pop",release:"Friday",short:"FRIDAY",art:"friday",reviewTitle:"A week without an ending",review:"The calendar has rarely sounded so fragile. Built around a deceptively simple premise, Friday dissolves the distinction between anticipation and arrival. The vocal performance is direct, almost disarmingly literal, while the production turns an ordinary morning into a vast pop landscape.",reviewer:"M. Standard",role:"SENIOR CRITIC",protected:true},
    {id:"frog-classic",rank:0,title:"Axel F",artist:"Crazy Frog",year:2005,genre:"Novelty dance",release:"Crazy Frog",short:"AXEL F",art:"frog",reviewTitle:"The machine learns to dance",review:"The melody is stripped to its most durable components, then rebuilt around a vocal presence that behaves less like a singer than a new category of synthesizer. Its forward motion is practically geological.",reviewer:"E. Frequency",role:"ELECTRONIC MUSIC EDITOR",protected:true},
    {id:"fox",rank:0,title:"The Fox (What Does the Fox Say?)",artist:"Ylvis",year:2013,genre:"Comedy pop",release:"The Fox",short:"THE FOX",art:"fox",reviewTitle:"An inquiry without a final answer",review:"A surprisingly rigorous study of absence. By centring an unknowable sound, the composition turns the listener into an active participant in its own unresolved mystery. Its central question has no answer, which is precisely why the work remains open.",reviewer:"P. Question",role:"EDITOR AT LARGE",protected:true},
    {id:"party-rock",rank:0,title:"Party Rock Anthem",artist:"LMFAO",year:2011,genre:"Dance-pop",release:"Sorry for Party Rocking",short:"PARTY ROCK",art:"bro",reviewTitle:"A communal instruction",review:"A chorus designed to turn a room full of strangers into a single moving object. The Board considers its hook a public utility.",reviewer:"The Archive",role:"FOUNDING EDITOR",protected:true},
    {id:"dogs",rank:0,title:"Who Let the Dogs Out",artist:"Baha Men",year:2000,genre:"Novelty pop",release:"Who Let the Dogs Out",short:"DOGS OUT",art:"fox",reviewTitle:"The question that became a reflex",review:"One of pop's most durable call-and-response hooks. It escaped the song, entered public life and never asked permission to stay.",reviewer:"The Archive",role:"FOUNDING EDITOR",protected:true},
    {id:"ding",rank:0,title:"Ding Dong Song",artist:"Günther",year:2004,genre:"Eurodance",release:"Pleasureman",short:"DING DONG",art:"ding",reviewTitle:"A door left permanently open",review:"A motif so direct that it almost becomes theoretical. With each return, the refrain sheds another layer of conventional meaning and approaches pure phonetic sculpture.",reviewer:"V. Refrain",role:"DANCE ARCHIVE",protected:true}
  ];
})();