/* ═══ 언어 — 한국어는 위 SCRIPT, 다른 언어는 아래 번역이 같은 자리를 덮어씁니다. ═══ */
SCRIPT.drank = `{B는} {물건을} 마셨다. 몸에 온기가 돈다.`;
SCRIPT.sms = [`보고 싶어.`, `졸업식날 같이 사진 찍자.`, `오전 열 시 반, 강당으로 와!`];
SCRIPT.ui = {
  title:`졸업식`, synopsis:`시놉시스`, start:`시작하기`, joinCode:`코드 입력하기`, back:`돌아가기`, codePh:`다섯 자리 코드`, join:`입장`,
  lobby:`대기실`, copyLink:`초대 링크 복사`, copied:`복사했어요`, copyPrompt:`아래 주소를 복사해 주세요.`, abNote:`A는 문자를 보낸 사람, B는 문자를 받은 사람입니다.`,
  ready:`준비 완료`, unready:`준비 취소`, partner:` (상대)`, me:` (나)`, waitCode:`이 코드를 상대에게 보내 주세요.`, waitRoles:`상대가 들어왔어요. 역할을 고르고 준비해 주세요.`,
  noCode:`없는 코드예요.`, dupName:`이미 사용 중인 닉네임입니다. 다른 닉네임을 입력해 주세요.`, partnerGone:`상대의 연결이 끊겼어요. 다시 들어오면 이어집니다.`, movedAway:`다른 창에서 이어서 진행 중이에요.`, full:`이미 두 명이 들어간 방이에요.`,
  briefYou:`당신은...`, briefBefore:`시작하기 전에`, briefPrivate:`이 내용은 당신에게만 보입니다. 상대에게 알려주지 마세요.`, briefBoth:`두 사람 모두에게 보이는 안내입니다.`, ok:`확인`,
  album:`졸업앨범 `, photoLabel:`프로필 사진`, name:`이름`, age:`나이`, intro:`한 줄 소개 (상대에게 보입니다)`, stats:`능력치`, remain:`남은 점수 `,
  feel:`{x}에게 느끼는 감정 (상대에게 보이지 않습니다)`, save:`작성 완료`, waitPartner:`상대가 작성 중입니다. 잠시만 기다려 주세요.`, badPhoto:`이 사진은 열 수 없어요. 다른 파일을 골라 주세요.`,
  night:`전날 밤`, smsNote:`B에게 보낼 문자를 적어 주세요. 비워 두면 흐린 글씨 그대로 보냅니다.<br><b>전체적인 내용은 동일해야 합니다.</b>`, waitSms:`휴대전화가 울리기를 기다리는 중...`,
  tabProfile:`프로필`, tabTalk:`대화`, tabItems:`소지품·상태`, hall:`강당`, corridor:`복도`, time:`오전 10:30`, mute:`음악 끄기`, unmute:`음악 켜기`,
  say:`대사`, act:`행동`, sayPh:`하고 싶은 말`, actPh:`하려는 행동`, send:`보내기`, inv:`소지품`, state:`상태`, settings:`설정`,
  heart:`나의 마음: `, age20:`20세`, meTag:` · 나`, close:`닫기`, cancel:`취소`, letGo:`보내주기`, notYet:`...조금만 더.`,
  lastTitle:`마지막 한마디`, got:`{x} 얻었다`, check:`확인하기`, eat:`먹기`, drink:`마시기`, findFood:`먹을 것 찾기`, waiting:`상대를 기다리는 중`,
  hpNow:`{b}의 체력 {hp} / 100`, hpLoss:`{b}의 체력 -{d}`, hpShort:`{b}의 체력 {hp}`, next:`다음 장소로`, toHall:`강당으로`, choosing:`{x} 무언가를 고르고 있다`,
  lastBtn:`마지막 한마디 적기`, shoot:`사진 찍기`, saveLog:`로그 저장하기 (txt)`, again:`다시 하기`, home:`메인 화면으로`, detail:`눌러서 자세히 보기`,
  serverErr:`서버에 연결하지 못했어요. 새로고침해 주세요.`, roll:`{name} — {label}
［{stat} 판정 {n} / {t} — {res}］`, success:`성공`, fail:`실패`,
  stat:{'민첩':`민첩`,'근력':`근력`,'이성':`이성`,'지능':`지능`,'행운':`행운`},
  logSms:`[전날 밤 문자]`, logOnly:`({x}에게만) `, logEnding:`[엔딩]`, logHidden:`(지워져 보이지 않는다)`, logFile:`졸업식_로그.txt`, testA:`하늘`, testB:`바다`, language:`언어`
};
const L_EN = {
 synopsis: `A month before graduation, A disappeared without a word.
Then, the night before the ceremony, the texts came.

[I miss you.]
[Let's take a photo together at graduation.]
[Come to the auditorium at 10:30!]

Three messages out of nowhere, without a single explanation.
They were sent to the friend who had been at A's side all through high school,
or maybe to someone who had been something more...
To B.

On the morning of graduation, at ten o'clock,
B left home an hour before the ceremony,
wearing the school uniform for the very last time.`,
 brief: {
  A: `A month ago, you died in an accident.
There must be many reasons why you couldn't leave, and drifted here all month long.
What you still feel for {B} is surely a large part of it.
An unspoken crush, affection, or love tangled with resentment.
Whatever it was, you wanted just a little more time with {B}.

And when you came to your senses, it was the night before graduation,
...and you had already dragged {B} into limbo*.
With nothing but three text messages.

This is the school where the two of you spent three years, until you were both sick of it.
{B} is coming here without knowing that you are dead.
When to tell the truth, and in what words, is up to you.

But remember. This place lies somewhere between this world and the next.
{B} is still alive, and the longer {B} stays, the more danger {B} is in.`,
  B: `A month ago, {A} vanished without a word.

Truly without a trace.
No calls got through, and no one would properly explain.

You didn't think you were the kind of friends who could just cut each other off like that.
Had you been the only one who thought so?

Then, the night before graduation, the texts arrived.
{A} said only what {A} wanted to say, and explained nothing.
What did you feel?

On the morning of graduation, you left home an hour early to see {A}.
To see the face you have not forgotten for a single day,
and to say the words you never managed to say.

Still, it's graduation. You should at least take that photo together, right?`},
 briefNote: `* Limbo: the Korean original uses the word for "purgatory", deliberately bent here to mean "a twisted somewhere between this world and the next".`,
 common: `This is a role-playing game driven by conversation and action, with only the basic setting given to you.
The deeper you sink into your character and into what lies between the two of you, the more you will feel.
It is January, the year you both became adults. Snow lies soft and thick, though it isn't bitterly cold. Still, your breath clouds and your hands turn red.
Today is graduation day. The end of this tiresome high school life.
And each of you thinks:
at least I get to spend graduation with {상대}.`,
 opening: [
  {text: `10:30 a.m. The school auditorium.`},
  {text: `I don't see any of the others.
I suppose that's natural. This isn't the real world.
I don't mind.`},
  {text: `...Was the school always this quiet?
There's no one. Not the organizers, not the teachers.
Something felt off, and I rubbed the back of my neck.
I took out my phone without thinking. The three texts {A} sent last night were still there.`},
  {text: `I opened the auditorium doors, and there stood {상대}, whom I had longed so badly to see.`},
  {text: `Half past ten. The clock in here hasn't moved once since you arrived.`},
  {text: `...What is it I'm feeling right now?`}],
 start: `Explore the school and share your memories freely.
Use the Say / Act button at the bottom left to tell them apart.`,
 places: {
  library: {name: `Library`, spots: [
    {name: `Window seat`, text: `A folded note is tucked between the pages.
Someone must have been passing notes and forgotten it. It's awfully sweet...
Come to think of it, did we ever do that too?`},
    {name: `Checkout desk`, text: `The last date in the lending log stops a month ago.
Strange. Did no one read anything just because break was coming....`},
    {name: `Top shelf`, text: `A dusty yearbook. A few pages have been torn out.
We'll have one like this soon, won't we?
Something to look back on for years and years, the kind that....`}],
   intro: `The library. Light off the snow slips in under the half-lowered blinds.
One chair by the window is pulled out, as if someone had just been sitting there.`,
   ask: `Do you remember coming here with {상대}? If so, what did you do?`,
   food: `In a drawer you find a peppermint wrapper.
So that's why the librarian always smelled of cool mint when she spoke.`,
   restName: `Nap by the window`,
   rest: `{B} laid down on the desk and closed their eyes for a while.
{A} did not wake them.
Only watched, the whole time.
! Recovered 20 HP.`},
  cafeteria: {name: `Cafeteria`, spots: [
    {name: `Our usual table`, text: `A carton of strawberry milk sits on the table.
Best before... tomorrow.
Who left it here?
! Use it from your Items to recover 10 HP.`},
    {name: `Serving counter`, text: `Two trays, set out neatly. Exactly two.
Did someone on lunch duty forget them?
They say after graduation you even miss lining up for school lunch....`},
    {name: `Notice board`, text: `This month's menu. Every day from tomorrow on is blank.
...That stings a little.`}],
   intro: `The cafeteria. Every chair has been put up on the tables.
It's strangely cold. There is no smell of food at all.`,
   ask: `I can't say our school lunches were ever good...
though we did go to the snack counter a lot.
Still, I remember sprinting here every single Wednesday.`,
   food: `One soboro bun is left in the snack basket.
...Hm, plenty of time before it expires.
Who could have left it?`,
   restName: `Sit across from each other`,
   rest: `You took two chairs down and sat face to face. Your breathing eased a little.
Your fingertips traced the tabletop without your noticing.
! Recovered 20 HP.`},
  studio: {name: `Broadcast room`, spots: [
    {name: `Mixing desk`, text: `A note with a love song written on it, folded twice.
[To: ~~erased, unreadable~~]`},
    {name: `Microphone`, text: `Someone is breathing into a microphone that isn't on.
That's creepy... it's just a glitch, right?`},
    {name: `Drawer`, text: `Inside the stiff drawer is the cue sheet from the last school festival.
That was so much fun. I wish we could do it once more.`}],
   intro: `The broadcast room. The ON AIR light is glowing by itself.
A low hiss runs from the speakers.
The broadcast club must have stayed late last night getting ready.`,
   ask: `I liked how they played music from here every lunchtime.
When a favorite came on, we'd sing along.
There were an awful lot of love songs, I think....`,
   food: `There's a can of coffee on the club's desk.
It's gone completely cold, but it looks unopened.`,
   restName: `Put on some music`,
   rest: `You pressed play, and a familiar song drifted out.
The tension leaves {B}'s shoulders.
...The club president would kill us, but hey, we're graduating. So what?
! Recovered 10 HP.`},
  field: {name: `Sports field`, spots: [
    {name: `Snowy flower bed`, text: `You crouched and dug through the snow, and there beneath it was a four-leaf clover, still green.
...Is some luck on its way?`},
    {name: `Bleachers`, text: `Someone left a gym jacket at the end of the steps.
Judging by the stains... they played a whole lot of soccer and tossed it off.`},
    {name: `Goalpost`, text: `The net, rippling in the wind, finally gave up the ball it had been holding.
The ball bounced a few times and rolled listlessly away.`}],
   intro: `The sports field. The only footprints in the snow are yours.
The goal net sways, though there is no wind.`,
   ask: `It reminds me of sports day.
So many kids got hurt and ended up in the nurse's office that day.`,
   food: `There's a chocolate bar under the bleachers. Did the soccer team leave it?`,
   restName: `Sit side by side`,
   rest: `You sat side by side and looked up at the sky.
The snow seems to be falling more slowly than usual.
I'm glad it isn't too cold.
! Recovered 20 HP.`},
  sink: {name: `Outdoor sinks`, spots: [
    {name: `Faucet`, text: `You find a hair tie left on the sink.
Did someone wash their hair out here?`},
    {name: `Old wall`, text: `Graffiti on the wall.
The marks where two people measured their heights are still there.
What a gap. That's kind of cute.`},
    {name: `Puddle`, text: `It looked as if only one reflection was in the water.
...Probably just my eyes, but it gave me goosebumps.`}],
   intro: `The sinks behind the building. Water drips from one of the taps.
In the dead of winter, and it hasn't frozen.`,
   ask: `I still wonder.
Was the water from these sinks ever safe to drink?`,
   food: `A clean bottle of water leans against the wall.
Good, I was getting thirsty.
No way I'm drinking from those taps.......`,
   restName: `Splash cold water on your face`,
   rest: `The cold water clears your head a little.
! Recovered 20 HP.`}},
 talkHint: `There doesn't seem to be anything left to look around.
...With just the two of us, it's strangely quiet.`,
 talkA: `You quietly watch {B}'s face in profile.
...I want to hear that voice just a little longer.`,
 talkB: `What could {A} be thinking right now?
...Should I speak first?`,
 keyFail: `For an instant something felt wrong, and you hesitated. You reached out anyway.`,
 spotFail: [`You peer in but can't make anything out. A chill runs down your back.`,
  `You search for ages and your hands come up empty.`,
  `You could have sworn something was there. Look again, and it's gone.`,
  `Your eyes keep sliding off. You can't focus.`],
 napName: `Nap in the library`,
 nap: `You went back to the library and slept for a little while.
When you open your eyes, the clock hasn't changed. Was it broken all along?`,
 eat: `{B} ate the {물건}. Warmth spreads through {B}'s body.`,
 drank: `{B} drank the {물건}. Warmth spreads through {B}'s body.`,
 foes: [
  {name: `The Dust Clump`, omen: `The dust at your feet slides slowly to one side.
There's no wind.`,
   intro: `Something matted out of filthy dust blocks your way.
...What is that? A rat? A cat?`,
   b: `The dust clump shot away. Where it had been, only dark smudges remained.
...Is this a dream? I'm just bewildered. What was that?`,
   a: `The dust clump shot away. Where it had been, only dark smudges remained.
...That thing doesn't belong to the world of the living.
Because...
...this isn't the world of the living.`},
  {name: `The Empty Uniform`, omen: `Somewhere, a uniform button clicks against another.
From where no one is standing.`,
   intro: `A school uniform... floating, with no one inside.
As if it were worn by someone invisible.`,
   b: `The uniform dropped to the floor where it was, and never moved again.
Something is wrong.
This isn't the school I used to know.`,
   a: `The uniform dropped to the floor where it was, and never moved again.
I think it came following {B}'s scent.
Nothing tempts them as much as the blood of the living.`},
  {name: `The Long Shadow`, omen: `There is one shadow too many at your feet.
Far longer than either of yours.`,
   intro: `A huge shadow rose up in front of you both.
Its head seemed to brush the ceiling.
The weight of it made me swallow hard.`,
   b: `The shadow faded where it stood, as if it had never been there.
It hurts. If this were a dream, it couldn't hurt like this.
No, so is this real? I have no idea what's going on.`,
   a: `The shadow faded where it stood, as if it had never been there.
I looked over {B}, covered in blood, without a word.
The sharp smell of iron stung my nose.`},
  {name: `The Faceless Teacher`, omen: `“Take your seats.”
A familiar voice, but you can't tell where it's coming from.`,
   intro: `Our homeroom teacher came toward us, moving all wrong.
...The face was stark white, and where the features should be, there was nothing.`,
   b: `The teacher let out an ear-splitting shriek and was gone in the blink of an eye.
My fingertips are getting colder and colder.
I wish this were only a dream.`,
   a: `The teacher let out an ear-splitting shriek and was gone in the blink of an eye.
What I had been trying so hard not to see is clear now.
If {B} stays here much longer, {B} will never make it back alive.`},
  {name: `The Gatekeeper`, omen: `The wind and every footstep stop at once.
A low voice calls {B}'s name.`,
   intro: `Someone in a wide black horsehair hat stands in your way.
I can't quite see the face...
...A reaper? A terrible thought flashed through my mind.`,
   b: `It gazed at us for a long while, then turned without a word and was gone.
My sight is blurring. My breath comes ragged.
I must have taken a bad hit to the arm. I squeezed the throbbing spot.`,
   a: `It gazed at us for a long while, then turned without a word and was gone.
You know this, {A}.
The longer {B} is with me, the more danger {B} is in.`}],
 appear: `{적} has appeared.
Each of you may take one action.
When both have acted, 'it' will move.`,
 passThrough: `{A}'s hand, reaching to hold {B} up... seemed to pass straight through {B} just now.`,
 moves: {
  hit: {name: `Strike`, desc: `Attack and wear down the monster.`},
  guard: {name: `Shield`, desc: `Halves the damage of the next attack.`},
  weak: {name: `Find weakness`, desc: `Your next 'Strike' deals double damage.`},
  calm: {name: `Catch your breath`, desc: `{B} recovers 10 HP.`}},
 lucky: `By sheer luck, you found a vital spot.`,
 hit: [`{적} reels hard.`, `{적} is driven back.`, `Your hand remembers the feel of something cracking.`],
 guard: `One of you steps in front of the other.`,
 weak: `You can see where to aim. The next blow will cut deep.`,
 calm: `A slow breath out. Warmth returns to {B}'s body.
! {B} recovered 10 HP.`,
 miss: {
  hit: [`You swing and miss.`, `Off by a hair.`, `Your arm cuts through empty air.`],
  guard: [`You tried to step in, but too late.`],
  weak: [`However you look, you can't find an opening.`, `It moves too fast to read.`],
  calm: [`You try to breathe, but your heart won't settle.`, `The breath catches in your throat.`]},
 attack: `{적} lunges at {B}.`,
 dodge: [`{B} barely gets out of the way.`, `{A} shouts. The spot right beside you shatters, a heartbeat late.`, `Your knees gave out, and it passed over your head.`, `{B} rolls across the floor and just escapes.`, `“{B}!” The body moved before the mind did.`],
 danger: [`{B}'s knees buckle. It has to end now.`, `{B} keeps losing breath.`, `{A} calls {B}'s name. The answer is slow to come.`, `Everything goes white before {B}'s eyes.`, `Just a little more. Hold on just a little more.`],
 corridor: `The two of you are back in the corridor. Where to now?`,
 finalHall: `The auditorium. Snow-light settles over the empty chairs.
Nothing is chasing you anymore.
There is only quiet.`,
 finalToA: `It's time to tell the truth.
That all of this happened because of my own selfishness,
and,
that now I have to let you go.`,
 fading: `{적} begins to come apart on its own.`,
 confessB: `You tried to laugh it off.
But past {A}'s fingertips, you can see the chair behind them.`,
 waitMore: `Talk a little longer`,
 waitReply: `Wait for {B} to answer`,
 confirmLetGo: `Let {B} go? This cannot be undone.`,
 release: `{A} lets go of {B}'s hand.
You know it.
The living have to go on living.`,
 chooseGift: `Before you go, what do you want to give {B}?`,
 give: `{A} presses something into {B}'s hand: {물건}.`,
 lastAsk: `Write your last words. They appear once you both have.`,
 photo: `“Let's take that photo. Now.”
“Remember us forever. Our memories.”`,
 ending: {shutter: `Click.`,
  after: `Whether {A} was smiling or crying,
only {B} knows.`,
  wake: `Graduation day, 8 a.m. {B} opened their eyes.
...Was it all a dream? Everything feels hazy.
Slowly {B} got out of bed, washed up, and got dressed.`,
  pocket: `Slipping a hand into the uniform pocket without thinking, there's something there.`,
  last: `Happy graduation.`},
 state: {good: `Still okay. I can hold on.`, mid: `Short of breath. Something's wrong....`, low: `This is bad. My eyes won't stay open. At this rate....`},
 items: {
  camera: {name: `Film camera`, desc: `Graduation day still calls for a photo.`},
  phone: {name: `Phone`, desc: `Last night's texts are still on it.`},
  note: {name: `Folded note`}, milk: {name: `Strawberry milk`}, tape: {name: `Song note`}, clover: {name: `Four-leaf clover`}, tie: {name: `Hair tie`}},
 foods: {cafeteria: `Soboro bun`, studio: `Canned coffee`, field: `Chocolate bar`, sink: `Bottled water`},
 sms: [`I miss you.`, `Let's take a photo together at graduation.`, `Come to the auditorium at 10:30!`],
 ui: {
  title:`Graduation`, synopsis:`Synopsis`, start:`Start`, joinCode:`Enter code`, back:`Back`, codePh:`5-letter code`, join:`Join`,
  lobby:`Waiting room`, copyLink:`Copy invite link`, copied:`Copied`, copyPrompt:`Copy the address below.`, abNote:`A sent the texts. B received them.`,
  ready:`Ready`, unready:`Cancel ready`, partner:` (partner)`, me:` (me)`, waitCode:`Send this code to your partner.`, waitRoles:`Your partner is here. Pick roles and get ready.`,
  noCode:`That code doesn't exist.`, dupName:`That nickname is already taken. Please choose another one.`, partnerGone:`Your partner got disconnected. The game continues when they come back.`, movedAway:`This game is continuing in another window.`, full:`Two people are already in this room.`,
  briefYou:`You are...`, briefBefore:`Before you begin`, briefPrivate:`Only you can see this. Don't tell your partner.`, briefBoth:`Both of you see this.`, ok:`OK`,
  album:`Yearbook `, photoLabel:`Profile photo`, name:`Name`, age:`Age`, intro:`One-line intro (your partner sees this)`, stats:`Abilities`, remain:`Points left `,
  feel:`How you feel about {x} (your partner can't see this)`, save:`Done`, waitPartner:`Your partner is still writing. One moment.`, badPhoto:`This photo can't be opened. Try another file.`,
  night:`The night before`, smsNote:`Write the texts to send to B. Leave a box empty to send the faint text as it is.<br><b>Keep the overall meaning the same.</b>`, waitSms:`Waiting for your phone to buzz...`,
  tabProfile:`Profile`, tabTalk:`Talk`, tabItems:`Items · Status`, hall:`Auditorium`, corridor:`Corridor`, time:`10:30 a.m.`, mute:`Music off`, unmute:`Music on`,
  say:`Say`, act:`Act`, sayPh:`What you want to say`, actPh:`What you want to do`, send:`Send`, inv:`Items`, state:`Status`, settings:`Story`,
  heart:`My feelings: `, age20:`Age 20`, meTag:` · me`, close:`Close`, cancel:`Cancel`, letGo:`Let go`, notYet:`...Just a little longer.`,
  lastTitle:`Last words`, got:`Got: {x}`, check:`Read`, eat:`Eat`, drink:`Drink`, findFood:`Look for food`, waiting:`Waiting for your partner`,
  hpNow:`{b}'s HP {hp} / 100`, hpLoss:`{b}'s HP -{d}`, hpShort:`{b}'s HP {hp}`, next:`Next place`, toHall:`To the auditorium`, choosing:`{x} is choosing something`,
  lastBtn:`Write your last words`, shoot:`Take the photo`, saveLog:`Save log (txt)`, again:`Play again`, home:`Main screen`, detail:`Tap for details`,
  serverErr:`Couldn't reach the server. Please refresh.`, roll:`{name} — {label}
［{stat} check {n} / {t} — {res}］`, success:`Success`, fail:`Failure`,
  stat:{'민첩':`Agility`,'근력':`Strength`,'이성':`Composure`,'지능':`Wits`,'행운':`Luck`},
  logSms:`[Texts from the night before]`, logOnly:`(Only {x}) `, logEnding:`[Ending]`, logHidden:`(erased, unreadable)`, logFile:`graduation_log.txt`, testA:`Sky`, testB:`River`, language:`Language`
 }
};
const L_ZH = {
 synopsis: `毕业典礼前一个月，{A}一句话也没留下就消失了。
可就在典礼前一晚，短信来了。

[好想你。]
[毕业典礼那天，一起拍张照吧。]
[上午十点半，来礼堂！]

没有任何解释，劈头盖脸的三条短信。
收件人是高中三年一直形影不离的朋友，
不，也许是关系更深一些的……
{B}。

毕业典礼当天上午十点，
{B}比典礼早一个小时出了门。
最后一次，穿上了校服。`,
 brief: {
  A: `一个月前，你在一场事故中离开了人世。
你没能离去，在这阴阳之间游荡了整整一个月，想必有许多缘由。
其中，对{B}的那份留恋一定占了很大一部分。
是暗恋也好，是喜欢也好，是爱恨交织也好，
总之，你想和{B}再多待一会儿，哪怕只是一点点。

等你回过神来，已经是毕业典礼前一天，
……你把{B}拉进了炼狱*。
仅仅用了三条短信。

这里是你们朝夕相处了三年、早就看腻了的学校。
{B}并不知道你已经死了，就这样来到这里。
什么时候、用怎样的话说出口，由你决定。

但请记住。这里是人世与冥界之间的某处，
还活着的{B}，在这里待得越久，性命就越危险。`,
  B: `一个月前，{A}不声不响地消失了。

真的是一点音讯都没有。
联系不上，也没有人好好给你解释过。

你以为你们并不是那种可以一句话不说就断了联系的关系，
难道只是你一个人的错觉吗。

然后，在毕业典礼前一晚，短信来了。
{A}什么也不解释，只顾说自己想说的话。
看到它时，你是什么心情呢。

毕业典礼那天，你为了见{A}，提早一个小时出了门。
为了见那张一刻也不曾忘记的脸，
也为了说出那句终究没能说出口的话。

毕竟是毕业典礼，合照总是要拍的吧？`},
 briefNote: `* 炼狱：在天主教教义中指将得救的灵魂暂留之处，本游戏有意曲解为“人世与冥界之间某个扭曲的地方”。`,
 common: `本游戏只给出基本设定，是以对话和行动为主的角色扮演游戏。
你越是投入自己的角色、投入两人之间的关系，感受到的情感和乐趣就越丰富。
现在是你们成年第一年的一月。雪温柔地积着，天气倒不算太冷。不过呵气成白、双手冻红还是免不了的。
今天是毕业典礼。这烦人的高中生活终于要结束了。
而你们两个心里都在想：
还好，至少毕业典礼能和{상대}一起过。`,
 opening: [
  {text: `上午十点半，学校礼堂。`},
  {text: `看不到别的同学。
也是理所当然吧。毕竟这里不是现实。
不过也无所谓。`},
  {text: `……学校本来就这么冷清吗？
一个人也看不见。筹备的同学不在，老师也不在。
心里莫名发毛，我摸了摸后颈。
随手掏出手机点开短信，昨天{A}发来的那三条还原封不动地躺在那里。`},
  {text: `推开礼堂的门，朝思暮想的{상대}就站在那里。`},
  {text: `十点三十分。自从你来了以后，礼堂的钟一次也没有走过。`},
  {text: `……我现在，到底是什么心情？`}],
 start: `可以在学校各处走走看看，自由地分享回忆。
用左下角的“说话／行动”按钮，可以区分输出。`,
 places: {
  library: {name: `图书馆`, spots: [
    {name: `靠窗的座位`, text: `书页间夹着一张折起来的纸条。
大概是谁传纸条传着传着就忘了。内容还挺甜的……
这么说来，我们是不是也这样过？`},
    {name: `借书台`, text: `借阅记录的最后日期停在一个月前。
奇怪。难道因为快放假了，就没人看书了吗……`},
    {name: `高层书架`, text: `落满灰尘的毕业纪念册。有几页被撕掉了。
我们很快也会有这样的相册吧？
可以一直一直翻着回忆的，那种……`}],
   intro: `图书馆。雪地反射的光从半垂的百叶窗缝里透进来。
靠窗有一把椅子拉开着，仿佛刚刚还有人坐在那儿。`,
   ask: `你记得和{상대}一起来过这里吗？如果记得，你们做了什么？`,
   food: `抽屉里翻出一张薄荷糖纸。
难怪管理员老师一开口，总有一股清凉的薄荷味。`,
   restName: `在窗边眯一会儿`,
   rest: `{B}趴在桌上，闭眼睡了一小会儿。
{A}没有叫醒。
只是一直看着。
！体力恢复了20。`},
  cafeteria: {name: `食堂`, spots: [
    {name: `老位子`, text: `桌上放着一盒草莓牛奶。
保质期到……明天。
是谁放在这儿的？
！在“随身物品”中使用它，可恢复10点体力。`},
    {name: `打饭窗口`, text: `两个餐盘整整齐齐地摆着。正好两个。
是值日生忘在这儿的吗？
听说毕业以后，连排队打饭都会让人怀念……`},
    {name: `公告栏`, text: `本月菜单。从明天起全是空白。
……有点心酸。`}],
   intro: `食堂。椅子全都倒扣在桌子上。
莫名透着寒意。一点饭菜香也闻不到。`,
   ask: `实在说不出咱们学校的饭好吃……
不过小卖部倒是常去。
可是一到星期三，我记得我们总是全力冲向食堂。`,
   food: `小卖部的篮子里还剩一个菠萝包。
……嗯，离过期还早。
是谁放下的呢？`,
   restName: `面对面坐着歇会儿`,
   rest: `搬下两把椅子，面对面坐下。呼吸稍微平顺了些。
指尖不自觉地抚着桌面。
！体力恢复了20。`},
  studio: {name: `广播室`, spots: [
    {name: `调音台`, text: `一张写着情歌的纸条，对折了两次。
［收件人：~~被擦掉了，看不清~~］`},
    {name: `麦克风`, text: `没打开的麦克风里传来谁的呼吸声。
怪瘆人的……是故障吧？`},
    {name: `抽屉`, text: `很涩的抽屉里，有上次校庆的节目串场单。
那时候真开心。好想再来一次。`}],
   intro: `广播室。ON AIR的灯自己亮着。
扬声器里淌着低低的杂音。
看来广播社昨晚准备到很晚才走。`,
   ask: `以前很喜欢每天午休时广播室放的歌。
碰到喜欢的歌，还会跟着哼。
好像情歌放得特别多……`,
   food: `广播社的桌上有一罐咖啡。
已经凉透了，不过像是没开过的。`,
   restName: `放首歌歇一歇`,
   rest: `按下播放键，熟悉的旋律流了出来。
{B}的肩膀松了下来。
……要是被社长发现肯定要挨骂，不过都毕业了，怕什么？
！体力恢复了10。`},
  field: {name: `操场`, spots: [
    {name: `积雪的花坛`, text: `蹲下来把雪扒开仔细找，雪底下竟还有一株青青的四叶草。
……是要走运了吗？`},
    {name: `看台`, text: `台阶尽头有件谁落下的运动服外套。
看那一身污渍……大概是踢球踢尽兴了随手一扔。`},
    {name: `球门`, text: `被风吹得晃荡的球网，终于把兜着的球吐了出来。
球在地上弹了几下，无力地滚向了别处。`}],
   intro: `操场。雪地上只有你们两个人的脚印。
明明没有风，球网却在晃。`,
   ask: `想起了运动会。
偏偏那天受伤跑医务室的人特别多。`,
   food: `看台下面有根谁落下的巧克力棒。是足球队的吧？`,
   restName: `并排坐在看台上`,
   rest: `两人并排坐着，仰头看天。
雪好像落得格外地慢。
还好天气不算太冷。
！体力恢复了20。`},
  sink: {name: `楼后水槽`, spots: [
    {name: `水龙头`, text: `发现水槽上放着一根发圈。
有人在这儿洗过头吗？`},
    {name: `旧墙`, text: `墙上的涂鸦。
两个人量身高划下的刻痕还在。
身高差得挺多啊。还有点可爱。`},
    {name: `水洼`, text: `水里映出的影子，好像只有一个。
……大概是看错了吧，可那一瞬间后背发凉，起了一身鸡皮疙瘩。`}],
   intro: `教学楼后面的水槽。一个水龙头滴滴答答地漏着水。
大冬天的，居然没结冰。`,
   ask: `到现在还是好奇。
那水槽里的水，到底能不能喝？`,
   food: `一瓶干净的矿泉水靠在墙边。
正好渴了，太好了。
总不能喝水槽里的水吧………`,
   restName: `用冷水洗把脸`,
   rest: `冰凉的水一碰到脸，神志清醒了些。
！体力恢复了20。`}},
 talkHint: `好像没有别处可看了。
……只剩下两个人，莫名地安静。`,
 talkA: `静静地看着{B}的侧脸。
……想再多听一会儿那个声音。`,
 talkB: `{A}现在在想什么呢。
……要不要先开口呢。`,
 keyFail: `刹那间有种异样的感觉，你迟疑了一下。但还是伸出了手。`,
 spotFail: [`往里看了看，却看不真切。后背一阵发凉。`, `摸索了半天，什么也没摸到。`, `刚才好像明明有东西，再看又空了。`, `目光总是滑开。怎么也集中不了精神。`],
 napName: `回图书馆睡一会儿`,
 nap: `回到图书馆，浅浅地睡了一觉。
睁开眼，钟还是老样子。那钟，本来就坏了吗？`,
 eat: `{B}吃下了{물건}。身体里暖和起来。`,
 drank: `{B}喝下了{물건}。身体里暖和起来。`,
 foes: [
  {name: `灰尘团`, omen: `脚边的灰尘慢慢朝一边滑过去。
明明没有风。`,
   intro: `一团脏灰结成的东西挡在了面前。
……那是什么？老鼠？还是猫？`,
   b: `灰尘团飞快地逃走了。它待过的地方只剩几道黑乎乎的印子。
……在做梦吗？只觉得莫名其妙。什么玩意儿。`,
   a: `灰尘团飞快地逃走了。它待过的地方只剩几道黑乎乎的印子。
……这东西，不属于阳间。
因为……
……这里本来就不是阳间。`},
  {name: `空校服`, omen: `不知哪里传来校服纽扣相碰的声音。
从空无一人的那边。`,
   intro: `校服……没有主人，飘在半空。
就像一个隐形人穿着它。`,
   b: `校服啪地一下掉在原地，再也没有动弹。
不太对劲。
这里好像不是我熟悉的那个学校。`,
   a: `校服啪地一下掉在原地，再也没有动弹。
它大概是闻着{B}的气味来的。
对它们来说，再没有比活人的血更诱人的东西了。`},
  {name: `长长的影子`, omen: `脚下多出了一道影子。
比你们两个的都长得多。`,
   intro: `一道巨大的影子拦住了你们的去路。
它的头几乎要顶到天花板。
那股压迫感让我不由得咽了口唾沫。`,
   b: `影子就在原地散去了。像是从来不曾存在过。
好痛。要是做梦，怎么会这么痛。
不对，那现在是现实？到底怎么回事，我完全搞不懂。`,
   a: `影子就在原地散去了。像是从来不曾存在过。
我默默打量着浑身是血的{B}。
腥涩的铁锈味直冲鼻尖。`},
  {name: `没有脸的班主任`, omen: `“都坐好。”
熟悉的声音，却听不出是从哪里传来的。`,
   intro: `班主任以一种诡异的姿势，慢慢朝我们走来。
……脸色惨白，本该有五官的地方，什么也没有。`,
   b: `班主任发出刺耳的尖叫，眨眼间就远去了。
指尖越来越冷。
要是只是一场梦就好了。`,
   a: `班主任发出刺耳的尖叫，眨眼间就远去了。
我一直假装看不见的事实，这下清清楚楚了。
再让{B}在这里待下去，{B}就没法活着回去了。`},
  {name: `彼岸的守门人`, omen: `风声、脚步声，一下子全停了。
有人用低沉的声音叫着{B}的名字。`,
   intro: `一个戴着黑色宽檐纱帽的人挡在了面前。
脸看不太清……
……勾魂使者？一瞬间，一个可怕的念头掠过脑海。`,
   b: `它久久地注视着我们，然后一言不发地转身消失了。
眼前开始模糊。呼吸越来越粗重。
胳膊好像伤得不轻，我用手紧紧按住隐隐作痛的地方。`,
   a: `它久久地注视着我们，然后一言不发地转身消失了。
你明明知道的，{A}。
和我在一起越久，{B}就越危险。`}],
 appear: `{적}出现了。
两人可以各行动一次。
行动全部结束后，“那个东西”会动。`,
 passThrough: `{A}想要扶住{B}的手，刚才好像就那么从{B}身上穿了过去。`,
 moves: {
  hit: {name: `攻击`, desc: `攻击怪物，削减它的体力。`},
  guard: {name: `护住`, desc: `让即将受到的伤害减半。`},
  weak: {name: `找弱点`, desc: `下一次“攻击”的伤害翻倍。`},
  calm: {name: `缓口气`, desc: `{B}恢复10点体力。`}},
 lucky: `运气不错，正中要害。`,
 hit: [`{적}剧烈地晃了晃。`, `{적}被逼退了。`, `指尖传来什么东西裂开的触感。`],
 guard: `一个人挡在了另一个人身前。`,
 weak: `看出该打哪里了。下一击会打得很深。`,
 calm: `缓缓地吐出一口气。{B}的身上重新有了暖意。
！{B}的体力恢复了10。`,
 miss: {
  hit: [`一下挥空了。`, `就差一点，打偏了。`, `挥出的手臂划过了空气。`],
  guard: [`想挡上去，脚步却慢了。`],
  weak: [`怎么看都找不到破绽。`, `动得太快，根本看不清。`],
  calm: [`想稳住呼吸，心口却怎么也静不下来。`, `吸进去的气卡在了喉咙里。`]},
 attack: `{적}朝{B}扑了过来。`,
 dodge: [`{B}险险避开了。`, `{A}大喊一声。只差一瞬，身旁就被砸得粉碎。`, `腿一软坐倒在地，那东西从头顶掠了过去。`, `{B}在地上滚了一圈，勉强脱身。`, `“{B}！”听见这一声，身体先动了起来。`],
 danger: [`{B}的膝盖一软。必须现在就结束。`, `{B}的呼吸断断续续。`, `{A}喊着{B}的名字。回应来得很慢。`, `{B}的眼前一片发白。`, `再一下。再撑一下就好。`],
 corridor: `两人又回到了走廊。去哪儿呢。`,
 finalHall: `礼堂。雪光落在空无一人的座椅上。
再也没有什么追来了。
只剩下寂静。`,
 finalToA: `是该说出口的时候了。
这一切，全都是因为我的私心，
还有，
现在，我必须放你走了。`,
 fading: `{적}自己开始溃散了。`,
 confessB: `本想当个玩笑笑过去。
可是透过{A}的指尖，竟能看见后面那把椅子。`,
 waitMore: `再多聊一会儿吧`,
 waitReply: `等一等{B}的回答吧`,
 confirmLetGo: `要送{B}走吗？一旦决定，无法反悔。`,
 release: `{A}松开了{B}的手。
你知道的。
活着的人，总得活下去。`,
 chooseGift: `临走之前，你想给{B}什么？`,
 give: `{A}把{물건}交给了{B}。`,
 lastAsk: `请写下最后一句话。两人都写完后会一起显示。`,
 photo: `“照片，现在就拍吧。”
“要永远记得啊，我们的回忆。”`,
 ending: {shutter: `咔嚓。`,
  after: `{A}当时是在笑，还是在哭，
只有{B}知道。`,
  wake: `毕业典礼当天，早上八点。{B}睁开了眼睛。
……原来全是梦吗。脑子里空落落的。
慢慢从床上起来，洗漱，换好了衣服。`,
  pocket: `无意间把手插进校服裤兜，里面有什么东西。`,
  last: `毕业快乐。`},
 state: {good: `现在还行。撑得住。`, mid: `喘不上气。好像有哪里不对……`, low: `很危险。眼前发花。再这样下去……`},
 items: {
  camera: {name: `胶片相机`, desc: `毕业典礼这天，照片总是要拍的。`},
  phone: {name: `手机`, desc: `昨晚的短信还留着。`},
  note: {name: `折起的纸条`}, milk: {name: `草莓牛奶`}, tape: {name: `歌词纸条`}, clover: {name: `四叶草`}, tie: {name: `发圈`}},
 foods: {cafeteria: `菠萝包`, studio: `罐装咖啡`, field: `巧克力棒`, sink: `矿泉水`},
 sms: [`好想你。`, `毕业典礼那天，一起拍张照吧。`, `上午十点半，来礼堂！`],
 ui: {
  title:`毕业典礼`, synopsis:`故事简介`, start:`开始`, joinCode:`输入房间码`, back:`返回`, codePh:`五位房间码`, join:`进入`,
  lobby:`等候室`, copyLink:`复制邀请链接`, copied:`已复制`, copyPrompt:`请复制下面的地址。`, abNote:`A是发短信的人，B是收到短信的人。`,
  ready:`准备完毕`, unready:`取消准备`, partner:`（对方）`, me:`（我）`, waitCode:`把这个房间码发给对方。`, waitRoles:`对方进来了。请选择角色并准备。`,
  noCode:`没有这个房间码。`, dupName:`这个昵称已经有人用了，请换一个。`, partnerGone:`对方的连接断开了。等对方回来就能继续。`, movedAway:`游戏正在另一个窗口中继续。`, full:`这个房间已经有两个人了。`,
  briefYou:`你是……`, briefBefore:`开始之前`, briefPrivate:`此内容只有你能看到。请不要告诉对方。`, briefBoth:`这是两人都能看到的说明。`, ok:`确认`,
  album:`毕业纪念册 `, photoLabel:`头像照片`, name:`名字`, age:`年龄`, intro:`一句话介绍（对方可见）`, stats:`能力值`, remain:`剩余点数 `,
  feel:`对{x}的感情（对方看不到）`, save:`填写完毕`, waitPartner:`对方还在填写，请稍等。`, badPhoto:`这张照片打不开，请换一个文件。`,
  night:`前一晚`, smsNote:`请写下要发给B的短信。留空则按浅色文字发送。<br><b>大意必须保持一致。</b>`, waitSms:`正在等手机响起……`,
  tabProfile:`资料`, tabTalk:`对话`, tabItems:`物品·状态`, hall:`礼堂`, corridor:`走廊`, time:`上午 10:30`, mute:`关闭音乐`, unmute:`打开音乐`,
  say:`说话`, act:`行动`, sayPh:`想说的话`, actPh:`想做的事`, send:`发送`, inv:`物品`, state:`状态`, settings:`设定`,
  heart:`我的心意：`, age20:`20岁`, meTag:` · 我`, close:`关闭`, cancel:`取消`, letGo:`送别`, notYet:`……再等一下。`,
  lastTitle:`最后一句话`, got:`获得了{x}`, check:`查看`, eat:`吃`, drink:`喝`, findFood:`找点吃的`, waiting:`正在等对方`,
  hpNow:`{b}的体力 {hp} / 100`, hpLoss:`{b}的体力 -{d}`, hpShort:`{b}的体力 {hp}`, next:`去下一个地方`, toHall:`去礼堂`, choosing:`{x}正在挑选什么`,
  lastBtn:`写下最后一句话`, shoot:`拍照`, saveLog:`保存记录 (txt)`, again:`再玩一次`, home:`返回主界面`, detail:`点击查看详情`,
  serverErr:`无法连接服务器。请刷新页面。`, roll:`{name} — {label}
［{stat}判定 {n} / {t} — {res}］`, success:`成功`, fail:`失败`,
  stat:{'민첩':`敏捷`,'근력':`力量`,'이성':`理智`,'지능':`智力`,'행운':`幸运`},
  logSms:`［前一晚的短信］`, logOnly:`（仅{x}可见）`, logEnding:`［结局］`, logHidden:`（被擦掉了，看不清）`, logFile:`毕业典礼_记录.txt`, testA:`小天`, testB:`小海`, language:`语言`
 }
};
const L_JA = {
 synopsis: `卒業式の一か月前、何も言わずに姿を消した{A}。
その{A}から、卒業式の前の晩、メッセージが届いた。

[会いたい。]
[卒業式の日、一緒に写真撮ろう。]
[朝の十時半、講堂に来て！]

何の説明もなく、いきなり送られてきた三通のメッセージ。
宛先は、高校三年間ずっと一緒にいた友だち、
いや、もしかしたらそれ以上の関係だった……
{B}。

卒業式当日の午前十時、
{B}は式より一時間早く家を出た。
最後の制服に袖を通して。`,
 brief: {
  A: `あなたは一か月前、事故でこの世を去りました。
それでも旅立てず、一か月もの間さまよい続けたのには、いくつもの理由があったのでしょう。
{B}への未練も、きっと大きかったはずです。
片想いでも、愛情でも、愛憎でも、
とにかくあなたは、もう少しだけ{B}と一緒にいたかった。

そうして気がつけば、卒業式の前日。
……あなたは{B}を煉獄*へ連れ込んでしまいました。
たった三通のメッセージで。

ここは三年間、うんざりするほど一緒に通った学校です。
{B}は、あなたが死んだことを知らないままここに来ます。
いつ、どんな言葉で打ち明けるかは、あなた次第です。

けれど忘れないで。ここはこの世とあの世のあいだのどこか。
まだ生きている{B}は、ここに長くいるほど命が危うくなります。`,
  B: `一か月前、{A}が何も言わずに消えました。

本当に、音沙汰ひとつなく。
連絡はつかず、誰もちゃんと説明してくれませんでした。

一言もなく縁を切っていいような仲じゃないと思っていたのに、
そう思っていたのは自分だけだったのでしょうか。

そして卒業式の前の晩、メッセージが届きました。
何の説明もなく、言いたいことだけを送ってきた{A}に、
あなたはどんな気持ちになったでしょう。

卒業式の日、あなたは{A}に会うために一時間早く家を出ました。
一度も忘れたことのないその顔を見るために。
そして、ずっと言えなかった言葉を伝えるために。

それでも卒業式なんだから、写真くらいは一緒に撮らないとね？`},
 briefNote: `* 煉獄：カトリックの教えでは救いを待つ魂がとどまる場所ですが、本作では「この世とあの世のあいだの歪んだどこか」と、あえて意味をずらしています。`,
 common: `このゲームは基本設定だけが与えられ、会話と行動を中心に進むロールプレイングゲームです。
自分のキャラクターと二人の関係に入り込むほど、より豊かな感情と楽しさを味わえます。
大人になったばかりの年の一月。雪はふんわり積もっていますが、それほど寒くはありません。それでも息は白く、手は赤くなりますけれど。
今日は卒業式。うんざりするような高校生活も、これで終わりです。
そして二人は思います。
それでも、卒業式を{상대}と迎えられてよかった、と。`,
 opening: [
  {text: `午前十時半、学校の講堂。`},
  {text: `ほかの子たちの姿はない。
当たり前か。ここは現実じゃないんだから。
それでも構わない。`},
  {text: `……学校って、こんなに静かだったっけ？
誰もいない。準備委員も、先生も。
妙な胸騒ぎがして、首の後ろをさすった。
なんとなく携帯を取り出すと、昨日{A}から届いた三通がそのまま残っていた。`},
  {text: `講堂の扉を開けると、あれほど会いたかった{상대}が立っていた。`},
  {text: `十時三十分。講堂の時計は、君が来てから一度も動いていない。`},
  {text: `……今、自分はどんな気持ちなんだろう。`}],
 start: `学校のあちこちを巡りながら、自由に思い出を語り合えます。
左下の「セリフ／行動」ボタンで使い分けられます。`,
 places: {
  library: {name: `図書室`, spots: [
    {name: `窓際の席`, text: `本のあいだに、折りたたんだメモが挟まっている。
誰かがやり取りして忘れていったらしい。中身が甘酸っぱくて……
そういえば、私たちもこんなこと、したっけ？`},
    {name: `貸出カウンター`, text: `貸出記録の最後の日付が、一か月前で止まっている。
変なの。もうすぐ休みだからって、誰も本を読まなかったのかな……`},
    {name: `高い書架`, text: `埃をかぶった卒業アルバム。何ページか破り取られている。
私たちにも、もうすぐこんなアルバムができるんだよね？
いつまでも思い返せるような、そんな……`}],
   intro: `図書室。半分下りたブラインドの隙間から、雪明かりが差し込んでいる。
ついさっきまで誰かが座っていたみたいに、窓際の椅子がひとつ引かれている。`,
   ask: `{상대}とここに来た思い出はある？　あるなら、何をした？`,
   food: `引き出しから、ハッカ飴の包み紙が出てきた。
どうりで、司書の先生がしゃべるたびにスーッとする匂いがしたわけだ。`,
   restName: `窓際でひと眠り`,
   rest: `{B}は机に突っ伏して、少しだけ目を閉じた。
{A}は起こさなかった。
ただ、ずっと見つめていた。
！体力が20回復しました。`},
  cafeteria: {name: `食堂`, spots: [
    {name: `いつもの席`, text: `テーブルの上に、いちごミルクがひとつ置かれていた。
賞味期限は……明日まで。
誰が置いていったんだろう？
！「持ち物」から使うと、体力が10回復します。`},
    {name: `配膳口`, text: `トレーが二つ、きちんと並んでいる。ちょうど二つ。
給食当番が置き忘れたのかな？
卒業したら、並んで給食をもらうことさえ恋しくなるって言うけど……`},
    {name: `掲示板`, text: `今月の献立表。明日から先は全部空白だ。
……ちょっと、切ないかも。`}],
   intro: `食堂。椅子はすべてテーブルの上に上げられている。
妙にひんやりする。食べ物の匂いはしない。`,
   ask: `うちの給食がおいしかったとは、とても言えないけど……
そのかわり購買にはよく行った気がする。
それでも水曜日だけは、食堂まで全力疾走したのを覚えてる。`,
   food: `購買のかごに、そぼろパンがひとつ残っている。
……うん、期限はまだ大丈夫。
誰が置いていったんだろう？`,
   restName: `向かい合って休む`,
   rest: `椅子を二つ下ろして、向かい合って座った。呼吸が少し落ち着く。
気づけば、指先でテーブルをなぞっていた。
！体力が20回復しました。`},
  studio: {name: `放送室`, spots: [
    {name: `ミキサー卓`, text: `ラブソングを書いたメモが、二つ折りにされている。
［宛名：~~消されていて読めない~~］`},
    {name: `マイク`, text: `電源の入っていないマイクから、誰かの息づかいが聞こえる。
ちょっと怖いんだけど……故障だよね？`},
    {name: `引き出し`, text: `固い引き出しの中に、この前の学園祭の進行表がある。
楽しかったな。もう一回やりたい。`}],
   intro: `放送室。ON AIRのランプがひとりでに灯っている。
スピーカーから低いノイズが流れる。
たぶん放送部が、昨日遅くまで準備して帰ったのだろう。`,
   ask: `毎日昼休みに、放送室から曲が流れるのが好きだった。
好きな曲がかかると、一緒に口ずさんだりして。
ラブソングがやたら多かった気がする……`,
   food: `放送部の机に缶コーヒーがある。
すっかり冷たいけど、まだ開いてないみたい。`,
   restName: `音楽をかけて休む`,
   rest: `再生ボタンを押すと、聞き慣れた曲が流れた。
{B}の肩から力が抜ける。
……部長に見つかったら大目玉だけど、卒業なんだし、いいよね？
！体力が10回復しました。`},
  field: {name: `校庭`, spots: [
    {name: `雪の積もった花壇`, text: `しゃがんで雪を丁寧にかき分けると、下に青い四つ葉のクローバーが残っていた。
……いいことがあるのかな？`},
    {name: `観覧席`, text: `階段の端に、誰かが置いていったジャージの上着がある。
汚れ具合からすると……さんざんサッカーして脱ぎ捨てたんだろう。`},
    {name: `ゴール`, text: `風に揺れるネットが、とうとう抱えていたボールを吐き出した。
ボールは何度か弾んで、力なくどこかへ転がっていった。`}],
   intro: `校庭。雪の上の足跡は、二人のものだけ。
風もないのに、ゴールネットが揺れている。`,
   ask: `体育祭を思い出す。
あの日に限って、怪我して保健室に行く子が多かったっけ。`,
   food: `観覧席の下に、誰かが置いていったチョコバーがある。サッカー部かな？`,
   restName: `観覧席に並んで座る`,
   rest: `並んで座り、空を見上げた。
今日はやけに、雪がゆっくり落ちてくる。
そんなに寒くなくてよかった。
！体力が20回復しました。`},
  sink: {name: `裏の水飲み場`, spots: [
    {name: `蛇口`, text: `流し台の上に、ヘアゴムがひとつ置かれている。
誰かここで髪を洗ったのかな？`},
    {name: `古い壁`, text: `壁の落書き。
二人で背を測った線が残っている。
けっこう身長差あったんだ。ちょっと可愛いかも。`},
    {name: `水たまり`, text: `水に映る影が、ひとつしかないように見えた。
……気のせいだと思うけど、一瞬ぞっとして鳥肌が立った。`}],
   intro: `校舎裏の水飲み場。蛇口のひとつから、水がぽたぽた落ちている。
この真冬に、凍りもせず。`,
   ask: `今でも気になる。
あの水道の水、飲んでもよかったのかな？`,
   food: `きれいなペットボトルの水が、壁に立てかけてある。
ちょうど喉が渇いてたからよかった。
さすがに水道の水は飲めないし………`,
   restName: `冷たい水で顔を洗う`,
   rest: `冷たい水に触れると、少し頭がはっきりする。
！体力が20回復しました。`}},
 talkHint: `もう見て回るところはなさそうだ。
……二人きりになると、妙に静かだ。`,
 talkA: `{B}の横顔をじっと見つめる。
……その声を、もう少しだけ聞いていたい。`,
 talkB: `{A}は今、何を考えているんだろう。
……こっちから話しかけてみようか。`,
 keyFail: `一瞬、妙な感じがして手が止まった。それでも、手を伸ばした。`,
 spotFail: [`のぞき込んでみたが、よく見えない。背筋が寒い。`, `しばらく探ってみても、何も手に触れない。`, `何かあった気がしたのに、見直すと空っぽだ。`, `目がすべってしまう。集中できない。`],
 napName: `図書室でひと眠り`,
 nap: `図書室に戻って、少しだけ眠った。
目を開けても時計はそのまま。あの時計、壊れていたんだっけ？`,
 eat: `{B}は{물건}を食べた。体に温もりが広がる。`,
 drank: `{B}は{물건}を飲んだ。体に温もりが広がる。`,
 foes: [
  {name: `ほこりの塊`, omen: `足元のほこりが、片側へすうっと流れていく。
風もないのに。`,
   intro: `汚いほこりが絡まってできた何かが、行く手をふさいだ。
……何あれ？　ネズミ？　それとも猫？`,
   b: `ほこりの塊は、ものすごい速さで逃げていった。いた場所には黒ずんだ跡だけが残った。
……夢？　ただただ戸惑う。何なの、これ。`,
   a: `ほこりの塊は、ものすごい速さで逃げていった。いた場所には黒ずんだ跡だけが残った。
……あれは、この世のものじゃない。
だって……
……ここは、この世じゃないから。`},
  {name: `空っぽの制服`, omen: `どこかで制服のボタンがかちりと鳴る。
誰もいないはずの方から。`,
   intro: `制服が……着る人もなく、ふわふわ浮いている。
まるで透明人間が着ているみたいに。`,
   b: `制服はその場にぱさりと落ちて、もう二度と動かなかった。
何かがおかしい。
ここは、私の知っている学校じゃないみたい。`,
   a: `制服はその場にぱさりと落ちて、もう二度と動かなかった。
{B}の匂いを嗅ぎつけて来たんだと思う。
あれらにとって、生きた人の血ほどそそられるものはないから。`},
  {name: `長い影`, omen: `足元に、影がもうひとつある。
二人のものより、ずっと長い。`,
   intro: `巨大な影が、二人の前に立ちはだかった。
頭が天井に届きそうだ。
その重圧に、思わずごくりと唾をのんだ。`,
   b: `影はその場で消えていった。初めからなかったみたいに。
痛い。夢なら、こんなに痛いはずがない。
待って、じゃあこれは現実？　何がどうなってるのか、全然わからない。`,
   a: `影はその場で消えていった。初めからなかったみたいに。
血まみれになった{B}を、黙って見つめた。
生臭い鉄の匂いが鼻を刺した。`},
  {name: `顔のない担任`, omen: `「席に着きなさい」
聞き慣れた声なのに、どこから聞こえるのかわからない。`,
   intro: `担任が、気味の悪い動きでゆっくりとこちらへ近づいてくる。
……顔は真っ白で、あるはずの場所には何もなかった。`,
   b: `担任は耳をつんざくような悲鳴を上げ、あっという間に遠ざかった。
指先がどんどん冷たくなる。
いっそ夢ならいいのに。`,
   a: `担任は耳をつんざくような悲鳴を上げ、あっという間に遠ざかった。
ずっと見ないふりをしていたことが、はっきりした。
このまま長くいたら、{B}は生きて帰れない。`},
  {name: `彼岸の門番`, omen: `風の音も、足音も、いっせいに止んだ。
低い声が、{B}の名前を呼んでいる。`,
   intro: `黒い笠をかぶった誰かが、行く手をふさいだ。
顔はよく見えないけれど……
……死神？　一瞬、恐ろしい考えが頭をよぎった。`,
   b: `それはしばらくこちらを見つめたあと、黙って背を向けて消えた。
目の前がかすむ。息が荒くなる。
腕をひどくやられたみたいで、ずきずき痛む場所をぎゅっと握った。`,
   a: `それはしばらくこちらを見つめたあと、黙って背を向けて消えた。
わかってるでしょ、{A}。
一緒にいるほど、{B}は危なくなる。`}],
 appear: `{적}が現れた。
二人はそれぞれ一回ずつ行動できます。
全員の行動が終わると、「あれ」が動きます。`,
 passThrough: `{B}を支えようとした{A}の手が、今、{B}をすり抜けたような気がする。`,
 moves: {
  hit: {name: `攻撃`, desc: `怪物を攻撃して体力を削ります。`},
  guard: {name: `かばう`, desc: `次に受ける攻撃のダメージを半分にします。`},
  weak: {name: `弱点を探る`, desc: `次の「攻撃」のダメージが二倍になります。`},
  calm: {name: `息を整える`, desc: `{B}の体力が10回復します。`}},
 lucky: `運よく急所に入った。`,
 hit: [`{적}が大きくよろめく。`, `{적}が後ろへ押し返される。`, `指先に、何かが割れる感触が残る。`],
 guard: `ひとりが、もうひとりの前に立ちはだかる。`,
 weak: `どこを狙えばいいか見えた。次の一撃は深く入る。`,
 calm: `ゆっくりと息を吐く。{B}の体に温もりが戻る。
！{B}の体力が10回復しました。`,
 miss: {
  hit: [`手は空を切った。`, `あと少しのところで外れた。`, `振り抜いた腕が、空気を裂いただけ。`],
  guard: [`かばおうとしたが、足が出遅れた。`],
  weak: [`どう見ても隙が見つからない。`, `速すぎて、動きが読めない。`],
  calm: [`息を整えようとしても、胸の鼓動が収まらない。`, `吸った息が喉で詰まる。`]},
 attack: `{적}が{B}に飛びかかる。`,
 dodge: [`{B}はかろうじてかわした。`, `{A}が叫ぶ。間一髪、すぐ横が砕け散る。`, `膝が抜けて座り込み、頭の上をかすめていった。`, `{B}は床を転がって、どうにか逃れた。`, `「{B}！」その声に、体が先に動いた。`],
 danger: [`{B}の膝が折れる。今、終わらせないと。`, `{B}の息が何度も途切れる。`, `{A}が{B}の名を呼ぶ。返事が遅い。`, `{B}の視界が白くにじむ。`, `あと少し。あと少しだけ持ちこたえれば。`],
 corridor: `二人はまた廊下に出た。どこへ行こう。`,
 finalHall: `講堂。誰もいない椅子の上に、雪明かりが降りている。
もう何も追ってこない。
ただ、静かなだけ。`,
 finalToA: `言わなければならない時が来た。
何もかも、私のわがままで起きたことだと。
そして、
もう、君を行かせなきゃいけないと。`,
 fading: `{적}がひとりでに崩れはじめる。`,
 confessB: `笑って流そうとした。
なのに、{A}の指先の向こうに、後ろの椅子が透けて見える。`,
 waitMore: `もう少し話してみてください`,
 waitReply: `{B}の返事を待ってください`,
 confirmLetGo: `{B}を見送りますか？　取り消せません。`,
 release: `{A}が{B}の手を離す。
わかってるでしょ。
生きている人は、生きなきゃいけないって。`,
 chooseGift: `行く前に、{B}に何を渡したい？`,
 give: `{A}が{B}に{물건}を手渡す。`,
 lastAsk: `最後の言葉を書いてください。二人とも書くと一緒に表示されます。`,
 photo: `「写真、今撮ろう」
「ずっと覚えていてね、私たちの思い出」`,
 ending: {shutter: `カシャッ。`,
  after: `{A}が笑っていたのか、泣いていたのかは、
{B}だけが知っている。`,
  wake: `卒業式の朝、八時。{B}は目を覚ました。
……全部、夢だったのかな。なんだかぼんやりする。
ゆっくりベッドから起きて、顔を洗い、服を着替えた。`,
  pocket: `何気なく制服のズボンのポケットに手を入れると、何かがある。`,
  last: `卒業おめでとう。`},
 state: {good: `まだ大丈夫。持ちこたえられる。`, mid: `息が苦しい。何か、おかしい……`, low: `危ない。目がかすむ。このままだと……`},
 items: {
  camera: {name: `フィルムカメラ`, desc: `それでも卒業式の日は、写真を撮らないと。`},
  phone: {name: `携帯電話`, desc: `昨夜のメッセージが残っている。`},
  note: {name: `折りたたんだメモ`}, milk: {name: `いちごミルク`}, tape: {name: `歌のメモ`}, clover: {name: `四つ葉のクローバー`}, tie: {name: `ヘアゴム`}},
 foods: {cafeteria: `そぼろパン`, studio: `缶コーヒー`, field: `チョコバー`, sink: `ミネラルウォーター`},
 sms: [`会いたい。`, `卒業式の日、一緒に写真撮ろう。`, `朝の十時半、講堂に来て！`],
 ui: {
  title:`卒業式`, synopsis:`あらすじ`, start:`はじめる`, joinCode:`コードを入力`, back:`戻る`, codePh:`5文字のコード`, join:`入室`,
  lobby:`待合室`, copyLink:`招待リンクをコピー`, copied:`コピーしました`, copyPrompt:`下のアドレスをコピーしてください。`, abNote:`Aはメッセージを送った人、Bは受け取った人です。`,
  ready:`準備完了`, unready:`準備を取り消す`, partner:`（相手）`, me:`（自分）`, waitCode:`このコードを相手に送ってください。`, waitRoles:`相手が入室しました。役を選んで準備してください。`,
  noCode:`そのコードはありません。`, dupName:`そのニックネームはすでに使われています。別の名前を入力してください。`, partnerGone:`相手の接続が切れました。戻ってくれば続きから遊べます。`, movedAway:`別のウィンドウで続きが進んでいます。`, full:`この部屋にはもう二人います。`,
  briefYou:`あなたは……`, briefBefore:`はじめる前に`, briefPrivate:`この内容はあなたにしか見えません。相手には教えないでください。`, briefBoth:`二人とも見られる案内です。`, ok:`確認`,
  album:`卒業アルバム `, photoLabel:`プロフィール写真`, name:`名前`, age:`年齢`, intro:`ひとこと紹介（相手に見えます）`, stats:`能力値`, remain:`残りポイント `,
  feel:`{x}への気持ち（相手には見えません）`, save:`記入完了`, waitPartner:`相手が記入中です。少々お待ちください。`, badPhoto:`この写真は開けません。別のファイルを選んでください。`,
  night:`前の晩`, smsNote:`Bに送るメッセージを書いてください。空欄なら薄い文字のまま送られます。<br><b>大まかな内容は同じにしてください。</b>`, waitSms:`携帯が鳴るのを待っています……`,
  tabProfile:`プロフィール`, tabTalk:`会話`, tabItems:`持ち物・状態`, hall:`講堂`, corridor:`廊下`, time:`午前10:30`, mute:`音楽オフ`, unmute:`音楽オン`,
  say:`セリフ`, act:`行動`, sayPh:`言いたいこと`, actPh:`したいこと`, send:`送る`, inv:`持ち物`, state:`状態`, settings:`設定`,
  heart:`自分の気持ち：`, age20:`20歳`, meTag:` · 自分`, close:`閉じる`, cancel:`やめる`, letGo:`見送る`, notYet:`……もう少しだけ。`,
  lastTitle:`最後の言葉`, got:`{x}を手に入れた`, check:`確認する`, eat:`食べる`, drink:`飲む`, findFood:`食べ物を探す`, waiting:`相手を待っています`,
  hpNow:`{b}の体力 {hp} / 100`, hpLoss:`{b}の体力 -{d}`, hpShort:`{b}の体力 {hp}`, next:`次の場所へ`, toHall:`講堂へ`, choosing:`{x}が何かを選んでいます`,
  lastBtn:`最後の言葉を書く`, shoot:`写真を撮る`, saveLog:`ログを保存 (txt)`, again:`もう一度`, home:`メイン画面へ`, detail:`押すと詳しく見られます`,
  serverErr:`サーバーに接続できませんでした。再読み込みしてください。`, roll:`{name} — {label}
［{stat}判定 {n} / {t} — {res}］`, success:`成功`, fail:`失敗`,
  stat:{'민첩':`敏捷`,'근력':`筋力`,'이성':`理性`,'지능':`知力`,'행운':`幸運`},
  logSms:`［前の晩のメッセージ］`, logOnly:`（{x}にだけ）`, logEnding:`［エンディング］`, logHidden:`（消されていて読めない）`, logFile:`卒業式_ログ.txt`, testA:`ソラ`, testB:`ウミ`, language:`言語`
 }
};

const LANG_NAMES = { ko:'한국어', en:'English', zh:'中文', ja:'日本語' };
let savedLang=null; try{ savedLang=localStorage.getItem('grad_lang'); }catch{}
const LANG = LANG_NAMES[savedLang] ? savedLang : 'ko';
const overlayText=(base,over)=>{ for(const k in over){ if(typeof over[k]==='object') overlayText(base[k],over[k]); else base[k]=over[k]; } };
if(LANG!=='ko') overlayText(SCRIPT,{ en:L_EN, zh:L_ZH, ja:L_JA }[LANG]);

/* 지문은 '어느 문장인지'만 저장하고, 보는 사람의 언어로 그립니다 */
const KEY=new Map();
(function walk(o,path){ for(const k in o){ const p=path?path+'.'+k:k; if(typeof o[k]==='object') walk(o[k],p); else if(o[k]&&!KEY.has(o[k])) KEY.set(o[k],p); } })(SCRIPT,'');
const tr = path => path.split('.').reduce((a,k)=>a?.[k],SCRIPT);
const T = (k,v={}) => SCRIPT.ui[k].replace(/\{(\w+)\}/g,(m,n)=>v[n]??m);
const encVars = v => Object.fromEntries(Object.entries(v).map(([k,x])=>[k, KEY.has(x)?'§'+KEY.get(x):String(x)]));
const renderMsg = x => {
  if(!x.k) return x.text;
  const v=Object.fromEntries(Object.entries(x.v||{}).map(([k,s])=>[k, s[0]==='§'?tr(s.slice(1)):s]));
  const s=(tr(x.k)??x.text).replace(/\{(name|label|stat|n|t|res|b|hp|d|x)\}/g,(m,n)=>v[n]??m);
  return fill(s,v);
};

/* 화면에 고정된 글 */
document.documentElement.lang=LANG;
(function(){
  const u=SCRIPT.ui, q=s=>document.querySelector(s), set=(s,t)=>{ const e=q(s); if(e) e.textContent=t; };
  const first=(s,t)=>{ const e=q(s); if(e) e.firstChild.textContent=t; };
  document.title=u.title; set('#title h1',u.title);
  set('#title [data-go=synopsis]',u.synopsis); set('#btnCreate',u.start); set('#title [data-go=join]',u.joinCode);
  set('#synopsis h2',u.synopsis); set('#synopsis button',u.back);
  set('#join h2',u.joinCode); q('#codeIn').placeholder=u.codePh; set('#join [data-go=title]',u.back); set('#btnJoin',u.join);
  set('#lobby h2',u.lobby); set('#btnLink',u.copyLink); set('#lobby .row + .sub',u.abNote); set('#btnReady',u.ready); set('#btnSyn',u.synopsis);
  set('#btnRead',u.ok);
  first('#profile h2',u.album); first('#profile .row label',u.photoLabel);
  const labels=[...document.querySelectorAll('#profile .box > label')]; [u.name,u.age,u.intro].forEach((t,i)=>labels[i].firstChild.textContent=t);
  set('#profile .kv b',u.stats); first('#profile .kv .sub',u.remain); set('#btnSave',u.save);
  set('#sms h2',u.night); q('#smsForm .sub').innerHTML=u.smsNote; set('#btnSms',u.ok);
  document.querySelectorAll('.smsIn').forEach((e,i)=>e.placeholder=SCRIPT.sms[i]);
  const tabs=(s,a)=>document.querySelectorAll(s).forEach((e,i)=>e.textContent=a[i]);
  tabs('.mtabs button',[u.tabProfile,u.tabTalk,u.tabItems]); tabs('#right .tabs button',[u.inv,u.state,u.settings]);
  set('#game header > span',u.hall); set('.hright .sub',u.time);
  set('#mode',u.say); q('#text').placeholder=u.sayPh; set('#say button:not(#mode)',u.send);
})();
/* 중국어·일본어는 손글씨체와 줄바꿈 규칙을 따로 씁니다 */
if(LANG==='zh'||LANG==='ja'){
  const font=LANG==='zh'?'Ma Shan Zheng':'Klee One', link=document.createElement('link');
  link.rel='stylesheet'; link.href=`https://fonts.googleapis.com/css2?family=${font.replace(/ /g,'+')}&display=swap`; document.head.append(link);
  document.documentElement.style.setProperty('--hand',`'${font}',cursive`);
}

/* 언어 고르기: 처음 한 번 묻고, 게임이 시작되기 전까지 우측 상단에서 바꿀 수 있습니다 */
function saveDraft(){
  try{ sessionStorage.setItem('grad_draft',JSON.stringify({ t:['#pName','#pIntro','#pFeel'].map(s=>document.querySelector(s).value),
    sms:[...document.querySelectorAll('.smsIn')].map(e=>e.value), pts, photo })); }catch{}
}
function langPicker(){
  document.querySelector('#langPick')?.remove();
  const wrap=document.createElement('div'); wrap.id='langPick'; wrap.className='modal';
  const box=document.createElement('div'); box.className='box';
  const h=document.createElement('p'); h.textContent='언어 · Language · 语言 · 言語'; box.append(h);
  for(const [code,label] of Object.entries(LANG_NAMES)){
    const b=document.createElement('button'); b.type='button'; b.textContent=label; b.lang=code; if(code===LANG&&savedLang) b.className='on';
    b.onclick=()=>{ try{ localStorage.setItem('grad_lang',code); }catch{} savedLang=code; if(code===LANG) return wrap.remove(); saveDraft(); location.reload(); };
    box.append(b);
  }
  wrap.append(box); document.body.append(wrap);
}
document.querySelector('#langBtn').textContent='🌐 '+LANG_NAMES[LANG];
document.querySelector('#langBtn').onclick=langPicker;
if(!savedLang) langPicker();
