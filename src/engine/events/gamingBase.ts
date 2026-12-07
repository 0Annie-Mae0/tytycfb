import { EventContext, GamingEventDef } from './helpers';

/**
 * Core competitive / lobby gaming events (always available).
 */
export function getGamingBaseEvents(ctx: EventContext): GamingEventDef[] {
  const { personaName, handle, archetype } = ctx;
  return [
    {
      title: 'The Overprotective Squad Carry',
      narrative: `You queue into high-tier competitive lobbies under ${handle}. Two high-ranked players immediately clock the feminine profile and spend the entire match treating you like something that needs protection — or ownership. Whenever an opponent angles toward you they throw themselves in the way and ping loot like offerings.`,
      chatLogs: [
        { sender: 'ApexPredator_9', senderClass: 'sender-stranger', message: `don't worry ${personaName}, I got your back. take the legendary shield!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'soft' ? `omg ty both so much 🥺💕` : archetype === 'goth' ? `...appreciate it.` : `ez carry boys keep it up 💅` },
        { sender: 'ViperSniper', senderClass: 'sender-kev', message: `anything for our queen! add me after the match please!` }
      ]
    },
    {
      title: 'The Sudden Death 1v3 Clutch',
      narrative: `Your entire squad gets wiped out at the final circle, leaving you in a desperate 1-versus-3 scenario. Your heart pounds in your chest as you hold an impossible angle, cleanly eliminating each opponent one by one. The red victory banner erupts on screen and the lobby text chat goes completely feral.`,
      chatLogs: [
        { sender: 'Spectator_X', senderClass: 'sender-stranger', message: `HOLY SHIT SHE ACTUALLY CLUTCHED THAT?!` },
        { sender: 'xX_Shadow_Xx', senderClass: 'sender-felix', message: `GIRL YOU ARE CRACKED!! ${handle} is insane!` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'goth' ? `told you not to doubt me.` : archetype === 'egirl' ? `sit down nerds~ 💕` : `i was shaking so hard hehe :3` }
      ]
    },
    {
      title: 'The Simp Bounty & Bodyguard Match',
      narrative: `The opposing team discovers that a cute streamer girl is in the lobby and jokes in all-chat about hunting you down. Your random teammates treat it as a declaration of war. They establish a defensive perimeter around your position and shred every enemy who dares to approach.`,
      chatLogs: [
        { sender: 'EnemyTeam_Captain', senderClass: 'sender-stranger', message: `1000 credits to whoever takes down ${personaName}` },
        { sender: 'SimpKnight_42', senderClass: 'sender-kev', message: `touch one hair on her avatar and we send you back to bronze.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `you guys are crazy haha 🙈` }
      ]
    },
    {
      title: 'Late Night Screen-Share Coaching',
      narrative: `You stream your gameplay in a private voice lounge. Several regulars gather just to watch you. The praise is soft and constant. They are not only watching the game. They are watching the girl who is performing it.`,
      chatLogs: [
        { sender: 'GamerGuy_Dan', senderClass: 'sender-stranger', message: `Honestly so relaxing watching you play late at night, ${personaName}.` },
        { sender: 'PixelBoy', senderClass: 'sender-stranger', message: `Your crosshair placement is getting so clean! Really proud of you.` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: `thank you for staying… it means more than you know~` }
      ]
    },
    {
      title: 'Rival Clan Defeat & All-Chat Simping',
      narrative: `A notoriously toxic squad tries to talk trash in the lobby pre-game. You play completely out of your mind, repeatedly shutting down their top player. By round five the trash talk dies and the requests for your Discord start. They want access to the persona, not a rematch.`,
      chatLogs: [
        { sender: 'ToxicChad_00', senderClass: 'sender-stranger', message: `okay my bad ${personaName}… you're actually cracked. are you single?` },
        { sender: `${personaName}`, senderClass: 'sender-player', message: archetype === 'goth' ? `in your dreams.` : archetype === 'egirl' ? `cry louder lol 💕` : `focus on the game silly :P` },
        { sender: 'Teammate_Z', senderClass: 'sender-kev', message: `LMAOOO she humbled you so fast!` }
      ]
    }
  ];
}
