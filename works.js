// 作品数据。加新作品：复制一段 { … }，改文字、截图和链接就行，卡片和详情页会自动生成
// 试玩按钮支持多个平台：上传到 itch.io 后，在对应作品的 links 最前面加一条 { url: 'https://用户名.itch.io/项目名', label: ['itch.io で遊ぶ', '在 itch.io 试玩'], primary: true } 即可，B站按钮会保留
// [日文, 中文]
const IMG = 'assets/'
window.WORKS = [
  {
    id: 'chillfishing',
    title: ['ChillFishing', 'ChillFishing'],
    catch: ['池や湖をめぐり、のんびり楽しむドット絵の釣りゲーム。', '走遍池塘和大湖，悠闲钓鱼的像素风游戏。'],
    genre: ['カジュアル', '休闲'],
    facts: [
      [['制作体制', '制作'], ['個人制作（企画・実装・AI活用）', '个人独立制作（策划、开发、AI 辅助）']],
      [['動作環境', '平台'], ['ブラウザ（PC・スマートフォン）', '浏览器（电脑、手机）']],
      [['使用技術', '技术'], ['Three.js、TypeScript', 'Three.js、TypeScript']],
      [['対応言語', '语言'], ['日本語、中国語、英語', '日、中、英']],
    ],
    links: [
      { url: 'https://kousakamayuki.itch.io/chillfishing', label: ['itch.io で遊ぶ', '在 itch.io 试玩'], primary: true },
      { url: 'https://www.bilibili.com/toy/chill-fishing/index.html', label: ['bilibili で遊ぶ', '在 B 站试玩'] },
    ],
    cover: IMG + 'cf-fight.webp',
    clip: IMG + 'cf-loop.mp4',
    points: [
      { img: IMG + 'cf-wait.webp', h: ['待っている間は、ボタンをすべて消す', '等鱼的时候，按钮全部消失'], p: ['視線が自然にウキに集まるようにしました。魚の種類によってウキの動きが違うので、どの魚が来たのかを予想できます。', '视线自然落到浮漂上。不同的鱼，浮漂的动法不一样，所以能猜来的是什么鱼。'] },
      { img: IMG + 'cf-catch.webp', h: ['釣った魚は、切手になる', '钓到的鱼变成一张邮票'], p: ['全51種の魚を、それぞれ1枚の切手に仕立てました。消印には釣り場と時間帯が残ります。', '51 种鱼，每一种都做成一张邮票，邮戳记着钓点和时段。'] },
    ],
  },
  {
    id: 'kossori',
    title: ['こっそり日和', '偷偷摸摸好时光'],
    catch: ['人前でこっそり“やっちゃダメなこと”をするゲーム。', '当着大家的面，偷偷做一件不该做的事。'],
    genre: ['ステルスアクション', '潜行动作'],
    facts: [
      [['制作体制', '制作'], ['個人制作（企画・数値設計・AI活用）', '个人独立制作（策划、数值设计、AI 辅助）']],
      [['動作環境', '平台'], ['ブラウザ（PC・スマートフォン）', '浏览器（电脑、手机）']],
      [['使用技術', '技术'], ['Godot', 'Godot']],
      [['対応言語', '语言'], ['日本語', '日语']],
      [['収録内容', '内容'], ['体験版（全6ステージ）', '试玩版（共 6 关）']],
    ],
    links: [
      { url: 'https://kousakamayuki.itch.io/kossori-biyori', label: ['itch.io で遊ぶ', '在 itch.io 试玩'], primary: true },
      { url: 'https://www.bilibili.com/toy/kossori-biyori/index.html', label: ['bilibili で遊ぶ', '在 B 站试玩'] },
    ],
    cover: IMG + 'kb-train.webp',
    clip: IMG + 'kb-loop.mp4',
    points: [
      { img: IMG + 'kb-theater.webp', h: ['周りが騒がしいほど、大胆に動ける', '周围越吵，越可以放开手脚'], p: ['周囲の音で自分の音を隠せるようにしました。静かになると手を止める。この緩急を環境音でつくりました。', '周围的声音可以盖住自己的声音，安静下来就停手。这个节奏全靠环境音来带。'] },
      { img: IMG + 'kb-class.webp', h: ['振り向く直前は、完成度の上昇速度が2倍に', '回头前的最后一刻，进度翻倍'], p: ['安全に手を止めるか、もう少し粘るか。見つかるリスクが高い瞬間ほど、粘る価値が生まれるようにしました。', '稳妥停手，还是再撑一下？越容易被发现的瞬间，越值得撑。'] },
    ],
    credit: ['音楽：Kevin MacLeod (CC BY 4.0)', '音乐：Kevin MacLeod (CC BY 4.0)'],
  },
  {
    id: 'megaride',
    title: ['MegaRide', '巨构骑行'],
    catch: ['動き出す巨大な構造物と街を、自転車で駆け抜ける3Dの旅。', '骑着单车，穿过会动的巨型建筑与城市。'],
    genre: ['3D サイクリング体験', '3D 骑行体验'],
    facts: [
      [['制作体制', '制作'], ['個人制作（企画・実装・AI活用）', '个人独立制作（策划、开发、AI 辅助）']],
      [['動作環境', '平台'], ['ブラウザ（PC・スマートフォン）', '浏览器（电脑、手机）']],
      [['使用技術', '技术'], ['Three.js、GLSL、JavaScript', 'Three.js、GLSL、JavaScript']],
      [['対応言語', '语言'], ['日本語、中国語、英語', '日、中、英']],
    ],
    links: [
      { url: 'https://kousakamayuki.itch.io/megaride', label: ['itch.io で遊ぶ', '在 itch.io 试玩'], primary: true },
      { url: 'https://www.bilibili.com/toy/mega-ride/index.html', label: ['bilibili で遊ぶ', '在 B 站试玩'] },
    ],
    cover: IMG + 'mr-ring.webp',
    clip: IMG + 'mr-loop.mp4',
    points: [
      { img: IMG + 'mr-stack.webp', h: ['音楽の高まりに合わせて、巨構が動き出す', '跟着音乐高潮，巨构自己动起来'], p: ['重なり合う街から巨環、鏡湖までを一本道でつなぎました。吊り上げられるビルや反転する街、回転する巨環など、巨大な構造物がオリジナル楽曲の盛り上がりと同期して動きます。', '从叠城、巨环到镜湖，是一条不切场的长路。被吊起的整栋大楼、反转的街道、锁死的 5200 米巨环，所有巨构都和原创配乐的高点精准对齐。'] },
      { img: IMG + 'mr-lake.webp', h: ['自動の演出と、自由な寄り道をいつでも切り替え', '自动演出与自由骑行，随时切换'], p: ['自動運転に任せれば、カメラワークと音楽が織りなす一本の映像体験に。手動に切り替えれば、道を外れて路地やキャンプ、街角の仕掛けを自由に探索できます。', '开启自动骑行，镜头与配乐会编排成一场完整演出；切回手动，就能离开主路去逛小巷、营地和路边互动，想看风景还是自己探索随时切。'] },
    ],
    credit: ['オリジナル楽曲：ACE-Step 1.5（MIT）／ベースモデル：CC0', '原创配乐：ACE-Step 1.5（MIT）／角色底模：CC0'],
  },
]
