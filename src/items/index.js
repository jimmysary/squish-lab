import { makeWatermelon, makeStrawberry, makePeach, makeOrange, makeApple, makeAvocado, makeDragonfruit, makeLemon, makeGrapes, makeMango, makeKiwi, makeDurian, makeTomato, makeBlueberry } from './fruit.js';
import { makeEgg, makeRamenEgg, makeDuckEgg, makeQuailEggs, makeTeaEgg, makeDrumstick, makeSteak, makeSausage, makeMeatball, makeBacon } from './eggs-meat.js';
import { makeTangyuan, makeFlan, makeGalaxy, makePeachSoda, makeOceanStars, makeGummyBear } from './sweets-squishy.js';

export const CATEGORIES = {
  fruit: { name: '鲜果', en: 'FRESH FRUIT', accent: '#ff623f', accentInk: '#fff9ef' },
  egg: { name: '蛋蛋', en: 'EGGS', accent: '#e7a13d', accentInk: '#3c2a16' },
  meat: { name: '肉食', en: 'MEAT', accent: '#bd5a49', accentInk: '#fff9ef' },
  sweet: { name: '甜点', en: 'SWEETS', accent: '#936ce0', accentInk: '#fff9ef' },
  squishy: { name: '捏捏', en: 'SQUISHY', accent: '#3597c7', accentInk: '#fff9ef' },
};
export const CATEGORY_ORDER = ['fruit', 'egg', 'meat', 'sweet', 'squishy'];

const raw = [
  {
    id: 'watermelon', name: '西瓜', en: 'WATERMELON', emoji: '🍉', category: 'fruit', build: makeWatermelon, sfx: 'melon', burst: '咔嚓！', burstColor: '#ff4d5b',
    desc: '夏天最脆的一声，红瓤黑籽一起炸开。', bg: ['#d9efc4', '#8bca89'],
    fx: { drops: ['#ff3e52', '#ff6b69', '#ffc2b6', '#ffe6ce'], chunks: ['#2f7a3b', '#a6d26a', '#fff1dc', '#2a1f1b'], dropCount: 52, chunkCount: 20, starCount: 0 },
  },
  {
    id: 'egg', name: '水煮蛋', en: 'BOILED EGG', emoji: '🥚', category: 'egg', build: makeEgg, sfx: 'egg', burst: '咔哒！', burstColor: '#e6a13d',
    desc: '轻轻一磕，蛋黄是今天的小太阳。', bg: ['#fff2d1', '#ffd88e'],
    fx: { drops: ['#ffd251', '#ffe9a7', '#fff9e9'], chunks: ['#fff7e7', '#e9ddc6', '#f4b73b'], dropCount: 36, chunkCount: 20, starCount: 0 }, jiggle: 0.92,
  },
  {
    id: 'drumstick', name: '脆皮鸡腿', en: 'CRISPY DRUMSTICK', emoji: '🍗', category: 'meat', build: makeDrumstick, sfx: 'drumstick', burst: '咔嚓！', burstColor: '#bd6427',
    desc: '外皮咔嚓，里面还冒着热乎的肉汁。', bg: ['#ffe1b9', '#f0b56a'],
    fx: { drops: ['#d28733', '#b65a20', '#ffdb9f'], chunks: ['#b96725', '#e2a54c', '#f3dfb5', '#7c3d18'], dropCount: 38, chunkCount: 24, starCount: 0 }, jiggle: 0.94,
  },
  {
    id: 'peach', name: '水蜜桃', en: 'HONEY PEACH', emoji: '🍑', category: 'fruit', build: makePeach, sfx: 'peach', burst: '噗叽！', burstColor: '#f6757f',
    desc: '捏一下，甜汁顺着掌心流下来。', bg: ['#ffe0d7', '#ffb3aa'],
    fx: { drops: ['#ff8b89', '#ffb14e', '#ffe3b0', '#ffd5cb'], chunks: ['#ffd0b7', '#ff7974', '#7b9f3e'], dropCount: 48, chunkCount: 18, starCount: 0 }, jiggle: 1.08,
  },
  {
    id: 'galaxy', name: '星河捏捏', en: 'GALAXY SQUISH', emoji: '✨', category: 'squishy', build: makeGalaxy, sfx: 'galaxy', burst: '啵铃！', burstColor: '#7766e9',
    desc: '把一小片银河握在手里，晃一晃，星星就开始游泳。', bg: ['#d9d2ff', '#9790f2'],
    fx: { drops: ['#8a70ff', '#5b7fff', '#c4b2ff', '#ffd663'], chunks: ['#fff2c2', '#ffd35c', '#a48cff'], dropCount: 46, chunkCount: 4, starCount: 18 }, jiggle: 1.18, slosh: true,
  },
  {
    id: 'strawberry', name: '草莓', en: 'STRAWBERRY', emoji: '🍓', category: 'fruit', build: makeStrawberry, sfx: 'berry', burst: '噗啾！', burstColor: '#ef354b',
    desc: '小籽噼里啪啦，酸甜的红色小烟花。', bg: ['#ffe0df', '#ffa6ab'],
    fx: { drops: ['#f22a45', '#ff6464', '#ffd4c4', '#ffe783'], chunks: ['#e6243c', '#ff877a', '#7ca540', '#ffe08d'], dropCount: 42, chunkCount: 18, starCount: 0 }, jiggle: 0.96,
  },
  {
    id: 'steak', name: '雪花牛排', en: 'MARBLED STEAK', emoji: '🥩', category: 'meat', build: makeSteak, sfx: 'steak', burst: '噗滋！', burstColor: '#b33c40',
    desc: '纹理漂亮的雪花牛，一刀下去汁水四溢。', bg: ['#ffe0d4', '#e8a295'],
    fx: { drops: ['#c93e43', '#e8726a', '#ffd9ca', '#f4d7b1'], chunks: ['#b63b3e', '#f1d6c1', '#d45852', '#77552e'], dropCount: 44, chunkCount: 22, starCount: 0 }, jiggle: 0.82,
  },
  {
    id: 'ramenEgg', name: '溏心蛋', en: 'JAMMY EGG', emoji: '🍳', category: 'egg', build: makeRamenEgg, sfx: 'ramenEgg', burst: '噗啾！', burstColor: '#e9902c',
    desc: '蛋黄流心，像一颗正要落山的太阳。', bg: ['#fff0c7', '#ffd182'],
    fx: { drops: ['#f28a1a', '#ffb34c', '#fff3ce', '#ffe08f'], chunks: ['#fff8e8', '#f6b239', '#e88517'], dropCount: 40, chunkCount: 18, starCount: 0 }, jiggle: 1.0,
  },
  {
    id: 'orange', name: '橙子', en: 'SUNSHINE ORANGE', emoji: '🍊', category: 'fruit', build: makeOrange, sfx: 'orange', burst: '噗嗤！', burstColor: '#fb8a20',
    desc: '剥开一颗小太阳，满手都是清新的雾。', bg: ['#ffe6ba', '#ffbb69'],
    fx: { drops: ['#ff951f', '#ffb53e', '#ffe1a1', '#ffd06a'], chunks: ['#ff9f2c', '#ffe0a2', '#5d8f3b'], dropCount: 54, chunkCount: 16, starCount: 0 }, jiggle: 0.94,
  },
  {
    id: 'meatball', name: '爆汁牛肉丸', en: 'JUICY MEATBALL', emoji: '🍡', category: 'meat', build: makeMeatball, sfx: 'meatball', burst: '咚！', burstColor: '#8a4724',
    desc: 'Q 弹到会跳，咬开的瞬间汤汁飙出来。', bg: ['#f3d3b1', '#c7976c'],
    fx: { drops: ['#9c5229', '#b96e35', '#f6d8a4', '#ffd98e'], chunks: ['#8d4c24', '#b26c37', '#e6caa1', '#6f8e3c'], dropCount: 44, chunkCount: 24, starCount: 0 }, jiggle: 0.86,
  },
  {
    id: 'avocado', name: '牛油果', en: 'CREAMY AVOCADO', emoji: '🥑', category: 'fruit', build: makeAvocado, sfx: 'avocado', burst: '啵咕！', burstColor: '#6e9b34',
    desc: '绵密得像黄油，中间还藏着一颗胖果核。', bg: ['#e4edc1', '#a9c580'],
    fx: { drops: ['#b2cc62', '#e8e591', '#fff1b7', '#6e983d'], chunks: ['#d4df7c', '#86a942', '#7a4b24', '#466f2e'], dropCount: 36, chunkCount: 22, starCount: 0 }, jiggle: 0.82,
  },
  {
    id: 'tangyuan', name: '黑芝麻汤圆', en: 'SESAME TANGYUAN', emoji: '🍡', category: 'sweet', build: makeTangyuan, sfx: 'tangyuan', burst: '噗糯！', burstColor: '#7d8f98',
    desc: '软软糯糯，一口咬开，黑芝麻流成了小河。', bg: ['#eef0e6', '#b4d2d0'],
    fx: { drops: ['#2c1d14', '#5f4330', '#fff2dc', '#a9c9c9'], chunks: ['#fff5e4', '#e7dac2', '#2c1e16', '#8bb1b1'], dropCount: 38, chunkCount: 22, starCount: 0 }, jiggle: 1.25,
  },
  {
    id: 'apple', name: '苹果', en: 'CRUNCHY APPLE', emoji: '🍎', category: 'fruit', build: makeApple, sfx: 'apple', burst: '咔嘣！', burstColor: '#d9262c',
    desc: '清清脆脆的一声，是秋天咬下的第一口。', bg: ['#ffe1d7', '#ffaaa0'],
    fx: { drops: ['#dc2430', '#f5574e', '#ffe6c7', '#f4dc8b'], chunks: ['#df3030', '#ffe8c2', '#f5d99a', '#6e9b3d'], dropCount: 40, chunkCount: 22, starCount: 0 }, jiggle: 0.96,
  },
  {
    id: 'quailEggs', name: '鹌鹑蛋', en: 'QUAIL EGGS', emoji: '🪺', category: 'egg', build: makeQuailEggs, sfx: 'quailEggs', burst: '咔咔咔！', burstColor: '#b4874d',
    desc: '一窝可可爱爱的小蛋，敲起来像雨点。', bg: ['#f7ead0', '#d9bd8d'],
    fx: { drops: ['#ffd66b', '#ffecba', '#f6e2c4'], chunks: ['#f5e6cb', '#b9956d', '#e6b95e', '#7b5f43'], dropCount: 44, chunkCount: 30, starCount: 0 }, jiggle: 0.9,
  },
  {
    id: 'sausage', name: '烤肠', en: 'GRILLED SAUSAGE', emoji: '🌭', category: 'meat', build: makeSausage, sfx: 'sausage', burst: '啪！', burstColor: '#b3512e',
    desc: '焦香肠衣绷得紧紧的，一弹就爆汁。', bg: ['#ffddbd', '#e6a06e'],
    fx: { drops: ['#c2542d', '#e47a45', '#ffd09a', '#f4bd71'], chunks: ['#b24d28', '#dd7a46', '#f6d2a1', '#d9b47d'], dropCount: 42, chunkCount: 20, starCount: 0 }, jiggle: 0.9,
  },
  {
    id: 'dragonfruit', name: '火龙果', en: 'DRAGON FRUIT', emoji: '🐉', category: 'fruit', build: makeDragonfruit, sfx: 'dragonfruit', burst: '啪叽！', burstColor: '#e92b79',
    desc: '玫红色的鳞片底下，藏着星星点点的黑籽。', bg: ['#ffd3e0', '#f179a8'],
    fx: { drops: ['#f22d7c', '#ff70a7', '#ffd5e3', '#ffe8f1'], chunks: ['#f65d97', '#fff1e7', '#28201f', '#9ccf5d'], dropCount: 48, chunkCount: 22, starCount: 0 }, jiggle: 1.05,
  },
  {
    id: 'flan', name: '焦糖布丁', en: 'CARAMEL FLAN', emoji: '🍮', category: 'sweet', build: makeFlan, sfx: 'flan', burst: 'Duang！', burstColor: '#d69021',
    desc: '晃呀晃，焦糖和奶香一起抖三抖。', bg: ['#fff0bd', '#f4c268'],
    fx: { drops: ['#ffd154', '#ffe79a', '#9a4715', '#fff5ce'], chunks: ['#ffd262', '#f5b73f', '#8b3c16', '#fff5dc'], dropCount: 42, chunkCount: 20, starCount: 0 }, jiggle: 1.38,
  },
  {
    id: 'lemon', name: '柠檬', en: 'SOUR LEMON', emoji: '🍋', category: 'fruit', build: makeLemon, sfx: 'lemon', burst: '噗呲！', burstColor: '#eac41d',
    desc: '酸得眯起眼睛，空气里全是清爽的小气泡。', bg: ['#fff6c6', '#f4df81'],
    fx: { drops: ['#ffe13c', '#fff07c', '#fff9cc', '#d7d64e'], chunks: ['#ffe64f', '#fff4b0', '#6f9636'], dropCount: 50, chunkCount: 14, starCount: 0 }, jiggle: 0.95,
  },
  {
    id: 'duckEgg', name: '咸鸭蛋', en: 'SALTED DUCK EGG', emoji: '🥚', category: 'egg', build: makeDuckEgg, sfx: 'duckEgg', burst: '咔沙！', burstColor: '#c79f50',
    desc: '蓝绿色的壳，流着红油的沙沙蛋黄。', bg: ['#e0f0e6', '#b1d5cb'],
    fx: { drops: ['#f08219', '#ffb13d', '#fff3ca', '#b4d8d0'], chunks: ['#b7d6cb', '#eaf5e8', '#f59c28', '#c6751e'], dropCount: 40, chunkCount: 22, starCount: 0 }, jiggle: 0.95,
  },
  {
    id: 'blueberry', name: '蓝莓', en: 'BLUEBERRY CLUSTER', emoji: '🫐', category: 'fruit', build: makeBlueberry, sfx: 'blueberry', burst: '啵啵！', burstColor: '#4e58a2',
    desc: '一颗又一颗，小小的紫色果汁炸弹。', bg: ['#dedcf8', '#8d92cd'],
    fx: { drops: ['#485396', '#6571b4', '#a6a9e0', '#d9d7fa'], chunks: ['#55619d', '#c3c5b5', '#7a8f3d', '#2e376c'], dropCount: 50, chunkCount: 22, starCount: 0 }, jiggle: 1.0,
  },
  {
    id: 'grapes', name: '葡萄串', en: 'GRAPE CLUSTER', emoji: '🍇', category: 'fruit', build: makeGrapes, sfx: 'grapes', burst: '啵啵啵！', burstColor: '#6d3b91',
    desc: '一串圆滚滚的满足，捏破时连汁带皮。', bg: ['#e6d8f1', '#b095d1'],
    fx: { drops: ['#6fb239', '#8bcb4d', '#7b4a9e', '#c9a9e1'], chunks: ['#6b3a8e', '#b393d2', '#a9cc66', '#47245d'], dropCount: 50, chunkCount: 22, starCount: 0 }, jiggle: 1.0,
  },
  {
    id: 'bacon', name: '培根', en: 'SIZZLING BACON', emoji: '🥓', category: 'meat', build: makeBacon, sfx: 'bacon', burst: '嘶啦！', burstColor: '#ad3d35',
    desc: '卷卷的培根边，煎得焦脆，一掰就碎。', bg: ['#ffdcd1', '#e8a397'],
    fx: { drops: ['#b03932', '#dd5e4d', '#ffc7a8', '#ffd99e'], chunks: ['#a93633', '#f3c8a9', '#6e261e', '#e76c57'], dropCount: 42, chunkCount: 24, starCount: 0 }, jiggle: 0.76,
  },
  {
    id: 'mango', name: '芒果', en: 'GOLDEN MANGO', emoji: '🥭', category: 'fruit', build: makeMango, sfx: 'mango', burst: '噗通！', burstColor: '#f5a219',
    desc: '金黄浓稠的果肉，像把夏天打成了果汁。', bg: ['#ffecb5', '#ffc160'],
    fx: { drops: ['#ffb41d', '#ffd24e', '#ff7a20', '#fff0ae'], chunks: ['#ffc12c', '#ffdd7a', '#e67a23', '#6c8c34'], dropCount: 46, chunkCount: 18, starCount: 0 }, jiggle: 1.0,
  },
  {
    id: 'teaEgg', name: '茶叶蛋', en: 'TEA EGG', emoji: '🥚', category: 'egg', build: makeTeaEgg, sfx: 'teaEgg', burst: '咔啦！', burstColor: '#966234',
    desc: '裂纹里浸满茶香，连蛋黄都入了味。', bg: ['#efd9bf', '#c9a77d'],
    fx: { drops: ['#6f4525', '#a6713e', '#ffd480', '#e7ca9f'], chunks: ['#9e6938', '#d2ad7b', '#603b21', '#f6ddb3'], dropCount: 38, chunkCount: 24, starCount: 0 }, jiggle: 0.95,
  },
  {
    id: 'gummyBear', name: '芝士小熊', en: 'CHEESE GUMMY BEAR', emoji: '🧸', category: 'squishy', build: makeGummyBear, sfx: 'gummy', burst: '啵嘤！', burstColor: '#e79c26',
    desc: 'Q 弹的小熊软糖，肚子里还装着几颗小星星。', bg: ['#ffebba', '#ffc36b'],
    fx: { drops: ['#ffc34c', '#ffdb87', '#ffa92a', '#fff2c7'], chunks: ['#ffbd45', '#ffd679', '#ffe6a6', '#ffd35c'], dropCount: 46, chunkCount: 18, starCount: 10 }, jiggle: 1.3,
  },
  {
    id: 'kiwi', name: '猕猴桃', en: 'KIWI HALF', emoji: '🥝', category: 'fruit', build: makeKiwi, sfx: 'kiwi', burst: '噗啾！', burstColor: '#7da33a',
    desc: '毛茸茸的外皮，切开是一圈绿色小太阳。', bg: ['#e6efbf', '#b4ce7c'],
    fx: { drops: ['#8bb542', '#c4db6a', '#f6f2b5', '#6a552f'], chunks: ['#7fa93f', '#e9eda2', '#795a37', '#22251b'], dropCount: 42, chunkCount: 20, starCount: 0 }, jiggle: 0.96,
  },
  {
    id: 'peachSoda', name: '蜜桃气泡捏', en: 'PEACH SODA SQUISH', emoji: '🫧', category: 'squishy', build: makePeachSoda, sfx: 'peachSoda', burst: '咕噜！', burstColor: '#f06695',
    desc: '粉粉的汽水在掌心咕噜咕噜，小气泡往上跑。', bg: ['#ffdce8', '#ff9ebd'],
    fx: { drops: ['#ff8aae', '#ffb5cc', '#ffe8f1', '#fff0c0'], chunks: ['#ffc0d3', '#ffe36c', '#ffffff', '#db4c83'], dropCount: 48, chunkCount: 4, starCount: 13 }, jiggle: 1.19, slosh: true,
  },
  {
    id: 'tomato', name: '番茄', en: 'JUICY TOMATO', emoji: '🍅', category: 'fruit', build: makeTomato, sfx: 'tomato', burst: '啪滋！', burstColor: '#e63b29',
    desc: '薄薄的皮一绷紧，酸甜的汁就冲了出来。', bg: ['#ffe0d2', '#ffaca0'],
    fx: { drops: ['#ef3d2c', '#ff6c52', '#ffd59c', '#ffe9d0'], chunks: ['#e23527', '#ff957d', '#7e9e3c', '#ffe7a1'], dropCount: 54, chunkCount: 18, starCount: 0 }, jiggle: 1.02,
  },
  {
    id: 'durian', name: '榴莲', en: 'KING DURIAN', emoji: '👑', category: 'fruit', build: makeDurian, sfx: 'durian', burst: '轰！', burstColor: '#939b3c',
    desc: '带刺的王者，闻着有脾气，捏开是奶油般的甜。', bg: ['#edefc3', '#c3c47d'],
    fx: { drops: ['#e8c54c', '#fff09c', '#c8b84a', '#fff4d1'], chunks: ['#9ca43d', '#c9c66a', '#f3d563', '#6f6b2e'], dropCount: 44, chunkCount: 30, starCount: 0 }, jiggle: 0.72,
  },
  {
    id: 'oceanStars', name: '海盐星星捏', en: 'SEA SALT STAR SQUISH', emoji: '🌊', category: 'squishy', build: makeOceanStars, sfx: 'oceanStars', burst: '哗啦！', burstColor: '#2e8fc2',
    desc: '像握住一小片海，清清凉凉，星星在浪里打滚。', bg: ['#d0ecf6', '#86c8e8'],
    fx: { drops: ['#6ed3ef', '#a8eaff', '#e8faff', '#ffe07b'], chunks: ['#fff0b0', '#ffe064', '#82d6ee', '#fff8e0'], dropCount: 50, chunkCount: 4, starCount: 17 }, jiggle: 1.17, slosh: true,
  },
];

export const ITEMS = raw.map((it, i) => ({ ...it, no: i + 1, categoryInfo: CATEGORIES[it.category] }));
export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((it) => [it.id, it]));
export const ITEM_COUNT = ITEMS.length;
export const ALL_IDS = ITEMS.map((it) => it.id);
