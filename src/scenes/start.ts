// scenes/start.ts — opening sequence through first realization
import { GameState } from '../types/game';
import { advanceTimeOfDay } from '../engine/gameEngine';

export const scenes = {
  scene_start: {
    id: 'scene_start',
    image: 'item_receipt',
    text: () => `
      <p>This is a story about desperation, performance, and the slow erasure of the self.</p>
      <p>You will lie. You will take money from men who believe the lie. You will watch your own body and voice begin to change to sustain it.</p>
      <p>This game contains explicit adult content, financial domination, humiliation, and progressive feminization. Are you of legal age?</p>
    `,
    choices: [
      { text: 'Yes, I am of legal age.', target: 'scene_character_creation' },
      { text: 'No, take me back.', target: 'scene_puppy' }
    ]
  },
  scene_puppy: {
    id: 'scene_puppy',
    image: 'item_plushie',
    text: () => `
      <p>Here is a picture of a cute puppy instead.</p>
      <p>[Insert pic of cute puppy here]</p>
    `,
    choices: [{ text: 'Return to title.', target: 'scene_start' }]
  },
  scene_character_creation: {
    id: 'scene_character_creation',
    image: 'item_receipt',
    text: () => `
      <p>Before the night unravels, what is your legal, everyday name?</p>
    `,
    inputs: [
      {
        id: 'char-name-input',
        label: 'Enter your name:',
        defaultValue: (state) => state.playerName || 'Mark',
        placeholder: 'e.g. Mark'
      }
    ],
    choices: [
      {
        text: 'Begin the night.',
        target: 'scene_first_scene'
      }
    ]
  },
  scene_first_scene: {
    id: 'scene_first_scene',
    image: 'item_receipt',
    text: (s: GameState) => `
      <p>The rain is coming down in sheets by the time you push open the door to Tony’s Pizza.</p>
      <p>Water pours off your jacket and drips onto the already-stained floor mat. Your shoes squelch with every step, leaving a trail of muddy footprints behind you. The little bell above the door jingles weakly, barely audible over the pounding rain outside.</p>
      <p>Behind the counter, your manager is already waiting.</p>
      <p>His arms are crossed, his face flushed red, and his jaw clenched so tightly that a vein pulses in his forehead. The moment his eyes land on you, you know you're in trouble.</p>
      <p>“Look, I know I'm late, but—”</p>
      <p>“Late?” He lets out a humorless laugh.</p>
      <p>You hold up a hand, trying to get a word in. “There was an accident on the main road, and traffic was backed up for nearly forty minutes. Then I had a delivery order that took forever because the customer kept changing—”</p>
      <p>“I don't want to hear it, ${s.playerName}.”</p>
      <p>“This is the third time you've shown up late this week! Third time! Customers are calling because their pizzas are sitting here getting cold. I've rearranged schedules and listened to every story you've come up with. Well, I'm done. You're fired, ${s.playerName}. Get your stuff and get out.”</p>
      <p class="internal-thought">You stand there dripping, the fluorescent lights buzzing overhead. The smell of hot dough and cheap pepperoni hangs thick in the air.</p>
    `,
    choices: [
      {
        text: '“You can’t fire me. I quit.”',
        hint: '+2 Bitter',
        action: (s) => {
          s.bitter += 2;
          s.flags.tookHandout = false;
        },
        target: 'scene_quit'
      },
      {
        text: '“Please… just give me one more chance.”',
        hint: '+$25 Cash, +1 Soft',
        action: (s) => {
          s.money += 25;
          s.soft += 1;
          s.flags.tookHandout = true;
        },
        target: 'scene_plead'
      }
    ]
  },
  scene_quit: {
    id: 'scene_quit',
    image: 'item_receipt',
    text: () => `
      <p>“You can’t fire me,” you say, trying to keep your voice steady. “I quit.”</p>
      <p>The manager’s face goes from red to purple.</p>
      <p>“Oh, you quit? After all the chances I already gave you? After the extra shifts I handed you when no one else would take them?” He steps around the counter, jabbing a finger toward the glass door. “Get the hell out of my shop before I throw you out.”</p>
      <p>You don’t wait for him to finish. You turn, water still dripping from your hair, and shove the door open harder than you need to. The little bell rings angrily behind you as you step back into the storm.</p>
      <p>The street is freezing. A yellow cab pulls slowly past the curb.</p>
    `,
    choices: [
      { text: 'Walk home in the freezing downpour.', target: 'scene_home' },
      {
        text: 'Flag down the cab and spend $25 of your remaining money.',
        hint: '-$25 Money',
        action: (s) => {
          s.money -= 25;
          s.flags.cabTaken = true;
        },
        target: 'scene_home'
      }
    ]
  },
  scene_plead: {
    id: 'scene_plead',
    image: 'item_receipt',
    text: () => `
      <p>“Please,” you say, the word coming out quieter than you meant. “Just one more chance. I’ll do better. I need this job.”</p>
      <p>The manager stares at you for a long second. Some of the anger drains out of his face, replaced by heavy exhaustion.</p>
      <p>“…Shit. Look. I can’t keep you on. Too many complaints already. Corporate’s on my ass.” He digs into his pocket and pulls out a crumpled twenty and a five. “Here. For a cab. Don’t come back.”</p>
      <p>He presses the wet bills into your hand.</p>
      <p>You nod once, not trusting yourself to speak, and walk back out into the rain with twenty-five extra dollars in your pocket.</p>
    `,
    choices: [
      { text: 'Pocket the cash and walk home in the rain.', target: 'scene_home' },
      {
        text: 'Use the $25 handout to take a warm cab home.',
        hint: '-$25 Money',
        action: (s) => {
          s.money -= 25;
          s.flags.cabTaken = true;
        },
        target: 'scene_home'
      }
    ]
  },
  scene_home: {
    id: 'scene_home',
    image: 'bg_messy_room',
    text: () => `
      <p>You push open the door to your apartment and immediately kick your soaked shoes off. They land with a wet slap against the baseboard.</p>
      <p>The place smells like old takeout and damp laundry. Your phone battery is down to 12%. Rent is due in six days, and your bank account is a bleak, insulted joke.</p>
      <p>You drop onto the couch, still in your damp clothes, staring at the blank TV screen. The silence in the room is deafening.</p>
      <p class="internal-thought">You need to shut your brain off before the panic sets in.</p>
    `,
    choices: [
      { text: 'Boot up the PC and play something to distract yourself.', target: 'scene_game_time' },
      { text: 'Just lie here on the couch and scroll through your phone.', target: 'scene_scroll' }
    ]
  },
  scene_scroll: {
    id: 'scene_scroll',
    image: 'bg_messy_room',
    text: () => `
      <p>You stay on the couch, phone in hand, scrolling aimlessly through the same apps you’ve already refreshed three times today.</p>
      <p>Memes. Silent group chats. A couple of job listings you already know you’re unqualified for. Someone’s vacation photos from Maui that make your chest tighten with a hollow ache.</p>
      <p>After twenty minutes of nothing, the screen feels heavier than it should. Your thumb keeps moving, but your brain isn’t taking anything in.</p>
      <p>You sit up, shivering slightly in your damp shirt, and turn toward the desk.</p>
    `,
    choices: [{ text: 'Boot up the PC.', target: 'scene_game_time' }]
  },
  scene_game_time: {
    id: 'scene_game_time',
    image: 'bg_discord_night',
    text: () => `
      <p>You boot up the old PC. The fans spin up with a strained whine. After a few minutes of loading screens you’re in your usual game—the one you used to be decent at before life started kicking you in the teeth.</p>
      <p>You’re mid-match when a voice comes through team chat. High, soft, clearly using a voice changer.</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender egirl">BunnyBabe_x:</span> heyy, if anyone wants a sleep call later… twenty-five bucks. I’ll stay on voice until you fall asleep~ 💕</div>
      </div>
      <p>A few guys in the lobby immediately start typing in chat. One of them has already sent her CashApp tribute from the way he’s bragging.</p>
      <p>Twenty-five dollars. The exact amount of your manager’s pity handout. She makes that in an hour just by breathing into a microphone while lying in bed.</p>
    `,
    choices: [
      { text: 'Try to ignore her and focus on the match.', target: 'scene_lose_focus' },
      {
        text: 'Mute her immediately. You’re not in the mood for that shit.',
        hint: '+1 Soft',
        action: (s) => {
          s.soft += 1;
        },
        target: 'scene_mute_her'
      },
      {
        text: 'Type something angry into team chat.',
        hint: '+2 Bitter, +1 Dominant',
        action: (s) => {
          s.bitter += 2;
          s.dominant += 1;
        },
        target: 'scene_flame'
      }
    ]
  },
  scene_lose_focus: {
    id: 'scene_lose_focus',
    image: 'bg_discord_night',
    text: () => `
      <p>You try to ignore her, but your eyes keep drifting to the text chat. Twenty-five dollars. Just to listen to some girl talk until you drift off.</p>
      <p>Your character gets blindsided and dies. Then dies again. The match is slipping away completely.</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender egirl">BunnyBabe_x:</span> aww, someone having a rough game?~ 🥺</div>
      </div>
      <p class="internal-thought">A vein pulses in your temple. You're broke, freezing, fired, and now being gently mocked by a soft voice that is making more money breathing than you ever did delivering pizza.</p>
    `,
    choices: [
      { text: 'Snap and flame her in chat.', target: 'scene_flame' },
      { text: 'Just leave the match entirely.', target: 'scene_leave_match' }
    ]
  },
  scene_mute_her: {
    id: 'scene_mute_her',
    image: 'bg_discord_night',
    text: () => `
      <p>You mute her the second she starts advertising. You don't have the stomach for e-girl scams tonight.</p>
      <p>You try to lock in, but your teammates are playing completely erratically—distracted, typing into team chat, clearly prioritizing whatever she’s whispering over the game.</p>
      <p>Without support, you get overwhelmed at the checkpoint. The red defeat banner flashes across your screen.</p>
    `,
    choices: [{ text: 'Stare at the defeat screen in the quiet dark.', target: 'scene_lose_match' }]
  },
  scene_flame: {
    id: 'scene_flame',
    image: 'bg_discord_night',
    text: () => `
      <p>You type fast, your fingers hammering the keys.</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> stfu nobody wants to hear your fake ass voice you probably look like a dude</div>
        <div class="chat-line"><span class="chat-sender egirl">BunnyBabe_x:</span> aww is someone mad? 🥺</div>
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> mad that you’re clogging the lobby with your shitty ads yeah</div>
        <div class="chat-line"><span class="chat-sender egirl">BunnyBabe_x:</span> lmaooo you’re actually pressed</div>
        <div class="chat-line"><span class="chat-sender sender-player">You:</span> pressed that you’re a dude with a voice changer scamming lonely virgins</div>
        <div class="chat-line"><span class="chat-sender egirl">BunnyBabe_x:</span> mad cuz broke 💅</div>
      </div>
      <p>The message sits there. Two other players react with laughing emojis. Someone else types “ratio.”</p>
      <p>Your character gets deleted mid-fight while you’re still glaring at the screen.</p>
    `,
    choices: [{ text: 'Stare at the defeat screen.', target: 'scene_lose_match' }]
  },
  scene_leave_match: {
    id: 'scene_leave_match',
    image: 'bg_messy_room',
    text: () => `
      <p>You don't even bother waiting for the round to end. You disconnect, slam the laptop shut, and sit in the pitch dark.</p>
      <p>The room feels uncomfortably quiet. Just the distant hiss of traffic on wet asphalt outside.</p>
      <p class="internal-thought">Twenty-five dollars. Just for breathing into a mic while lying in bed. The thought sits under your ribs like a hot coal — half resentment, half something you don't want to name yet.</p>
    `,
    choices: [
      { text: "Pull out your phone and search 'sleep calls'.", target: 'scene_search' },
      { text: 'Try to fall asleep on the couch.', target: 'scene_bed' }
    ]
  },
  scene_lose_match: {
    id: 'scene_lose_match',
    image: 'bg_discord_night',
    text: () => `
      <p>The defeat screen loads.</p>
      <p><strong>Defeat.</strong><br>MVP: The teammate who spent the entire match simping in chat.</p>
      <p>You lean back in the chair, your jaw aching from clenching it. Her last phrase is still sitting in the all-chat log:</p>
      <p style="color:var(--accent-soft); font-style:italic;">“mad cuz broke”</p>
      <p>You close the game client with a violent click.</p>
    `,
    choices: [
      { text: "Open a private browser tab and search 'sleep calls'.", target: 'scene_search' },
      { text: 'Just collapse face-down onto the mattress.', target: 'scene_bed' }
    ]
  },
  scene_bed: {
    id: 'scene_bed',
    image: 'bg_messy_room',
    text: () => `
      <p>You drop face-first onto the mattress without even taking your damp socks off.</p>
      <p>The ceiling is the same dirty off-white it’s always been. Headlights from a passing car slide across the wall, briefly illuminating your laundry pile before fading into black.</p>
      <p>You close your eyes. …Twenty-five dollars. Just to have a soft voice in someone's ear while they drift off. No heavy lifting. No manager screaming in your face.</p>
      <p>Sleep isn't coming. After ten minutes of tossing on cold sheets, you pull out your phone.</p>
    `,
    choices: [{ text: 'Search it up.', target: 'scene_search' }]
  },
  scene_search: {
    id: 'scene_search',
    image: 'bg_discord_night',
    text: () => `
      <p>You unlock your phone and open a private tab.</p>
      <p>Your thumbs move almost on their own:</p>
      <p style="font-family:var(--font-mono); color:var(--text-muted); padding-left:1rem;">
        sleep calls<br>
        what are sleep calls<br>
        do people actually pay for sleep calls
      </p>
      <p>The search results are an endless rabbit hole of Reddit threads, Twitter screenshots, and Discord logs.</p>
      <p>Men talking about paying $20 to $40 an hour just to hear gentle breathing and a soft voice while they fall asleep. Forum posts detailing how much money e-girls pull just doing voice calls without ever revealing their faces. Someone mentions using a free pitch modifier and stolen aesthetic photos.</p>
      <p class="internal-thought">It clicks with a sick, quiet certainty. You don't need to be a real girl. You just need to sound soft enough, look soft enough, and stay behind the screen long enough for them to empty their wallets. The shame is already there. So is the heat of possibility.</p>
    `,
    choices: [{ text: '…Maybe I could do this.', target: 'scene_realize' }]
  },
  scene_realize: {
    id: 'scene_realize',
    image: 'bg_discord_night',
    text: (s: GameState) => `
      <p>The idea sits in your chest like something heavy and wrong and already half-decided. There is a specific kind of humiliation in realizing you are considering this. There is also a specific kind of power.</p>
      <p>Before you can talk yourself out of it, you open Discord. You’re still logged into your primary account—the same one you’ve had for four years, with your real username and an old avatar of you in a grey hoodie.</p>
      <p>You join an active 4,000-member community gaming server. You drop a message directly into general chat:</p>
      <div class="chat-stream">
        <div class="chat-line"><span class="chat-sender sender-player">You (${s.playerName}):</span> hey does anyone want a sleep call? 25 bucks</div>
      </div>
      <p>A few people react with laughing emotes. One guy replies: <em>'lmao who is this dude'</em>. Another: <em>'bro just say you're broke'</em>.</p>
      <p>You scramble, typing faster: <em>'no fr I’ll stay on until you fall asleep. soft voice and everything'</em>.</p>
      <p>Someone drops a screenshot of your profile. The laughter is immediate. Your ears burn with hot, prickling shame.</p>
      <p>Then your direct messages ping with a private notification.</p>
    `,
    choices: [{ text: 'Open the direct message.', target: 'scene_gomez_dm' }]
  },
};
