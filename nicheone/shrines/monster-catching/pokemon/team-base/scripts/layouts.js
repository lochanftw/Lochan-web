const TILE_SIZE = 16;
const TILES_PER_MATERIAL = 3;

const TILE_COORDINATES = {
  wall_itl: { x: 1, y: 0 },
  wall_it: { x: 2, y: 0 },
  wall_itr: { x: 3, y: 0 },
  floor: { x: 4, y: 0 },
  wall_otl: { x: 5, y: 0 },
  wall_ot: { x: 6, y: 0 },
  wall_otr: { x: 7, y: 0 },
  wall_il: { x: 1, y: 1 },
  wall_ir: { x: 3, y: 1 },
  entrance: { x: 4, y: 1 },
  wall_obl: { x: 5, y: 1 },
  wall_obr: { x: 7, y: 1 },
  roof: { x: 0, y: 2 },
  wall_ibl: { x: 1, y: 2 },
  wall_ib: { x: 2, y: 2 },
  wall_ibr: { x: 3, y: 2 },
  detail: { x: 4, y: 2 },
};

const MATERIALS = {
  'red_cave': {
    name: 'Red Cave',
    offset: 0,
  },
  'yellow_cave': {
    name: 'Yellow Cave',
    offset: 1,
  },
  'shrub': {
    name: 'Shrub',
    offset: 2,
  },
  'blue_cave': {
    name: 'Blue Cave',
    offset: 3,
  },
  'tree': {
    name: 'Tree',
    offset: 4,
  },
  'brown_cave': {
    name: 'Brown Cave',
    offset: 5,
  },
  'spring_tree': {
    name: 'Spring Tree',
    offset: 9,
  },
  'summer_tree': {
    name: 'Summer Tree',
    offset: 6,
  },
  'autumn_tree': {
    name: 'Autumn Tree',
    offset: 11,
  },
  'spring_shrub': {
    name: 'Spring Shrub',
    offset: 8,
  },
  'summer_shrub': {
    name: 'Summer Shrub',
    offset: 7,
  },
  'autumn_shrub': {
    name: 'Autumn Shrub',
    offset: 10,
  },
  'summer_plains': {
    name: 'Summer Plains',
    offset: 12,
  },
  'cave_of_origin': {
    name: 'Cave of Origin',
    offset: 14,
  },
};

const LAYOUT_1 = [
  ['roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr'],
  ['wall_itl', 'wall_it', 'wall_obr', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr'],
  ['wall_ibl', 'wall_otr', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
];

const LAYOUT_2 = [
  ['wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['wall_il', '', '', '', '', 'wall_obl', 'wall_itr'],
  ['wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_ibl', 'wall_otr', '', '', '', '', 'wall_ir'],
  ['roof', 'wall_il', '', '', '', '', 'wall_ir'],
  ['roof', 'wall_il', '', '', '', 'wall_otl', 'wall_ibr'],
  ['roof', 'wall_ibl', 'wall_otr', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'entrance', 'wall_ibr', 'roof', 'roof'],
];

const LAYOUT_3 = [
  ['wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_obl', 'wall_itr'],
  ['wall_il', '', '', '', '', '', 'wall_otl', 'wall_otr', '', 'wall_otl', 'wall_otr', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'wall_il', '', 'wall_ir', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'wall_il', '', 'wall_ir', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_ibl', 'wall_otr', '', '', '', '', 'wall_ir', 'wall_il', '', 'wall_ir', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', 'wall_ir', 'wall_il', '', 'wall_ir', 'wall_ibl', 'wall_otr', '', '', '', '', 'wall_ir'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'wall_ibl', 'entrance', 'wall_ibr', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr'],
];

const LAYOUT_4 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr'],
  ['wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['wall_ibl', 'wall_otr', '', '', 'wall_otl', 'wall_ot', 'wall_ibr', 'wall_il', '', '', '', '', '', 'wall_ir'],
  ['roof', 'wall_ibl', 'wall_otr', '', 'wall_ir', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_otl', 'wall_ibr'],
  ['roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_otr', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', 'wall_obl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', 'wall_otl', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof'],
];

const LAYOUT_5 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_6 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', 'wall_obl', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_7 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_otr', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_obl', 'wall_itr', 'roof', 'wall_il', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'wall_il', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'wall_il', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'wall_ibl', 'entrance', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_8 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', 'wall_otl', 'wall_ot', 'wall_otr', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof', 'wall_il', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'wall_il', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_il', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_9 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_obr', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_10 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_obr', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_otr', '', 'wall_otl', 'wall_ibr', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_ibl', 'entrance', 'wall_ibr', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_11 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', 'wall_obl', 'wall_it', 'wall_it', 'wall_obr', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_otr', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'wall_ibl', 'wall_otr', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_12 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_otr', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'entrance', 'wall_ot', 'wall_otr', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_13 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_itl', 'wall_obr', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_14 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_otr', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_itl', 'wall_obr', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_15 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', 'wall_obl', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', 'wall_otl', 'wall_ot', 'wall_otr', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'wall_il', '', 'wall_ir', 'roof', 'wall_ibl', 'wall_ot', 'wall_otr', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_ibl', 'entrance', 'wall_ibr', 'roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_16 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_otr', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'entrance', 'wall_ot', 'wall_ibr', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_17 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_otr', '', '', '', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_18 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_otr', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_itl', 'wall_obr', '', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_19 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'wall_il', '', '', 'wall_ir', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', 'wall_obl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_otr', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'wall_il', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'wall_itl', 'wall_it', 'wall_obr', '', 'wall_obl', 'wall_it', 'wall_itr', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_20 = [
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', 'wall_obl', 'wall_itr', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_otr', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
  ['roof', 'roof', 'roof', 'wall_ibl', 'wall_otr', '', 'wall_ir', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_itl', 'wall_obr', '', 'wall_obl', 'wall_itr', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_il', '', '', '', 'wall_ir', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'entrance', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUT_21 = [
  ['wall_itl', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr'],
  ['wall_il', '', '', 'wall_obl', 'wall_it', 'wall_obr', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr'],
  ['wall_ibl', 'wall_otr', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_il', '', '', '', '', '', '', '', 'wall_ir', 'roof'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
];

const LAYOUT_22 = [
  ['wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_obl', 'wall_itr'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_otr', '', '', '', '', '', '', '', '', 'wall_otl', 'wall_ibr'],
  ['roof', 'roof', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof'],
];

const LAYOUT_23 = [
  ['wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_ibl', 'wall_otr', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['roof', 'wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_otr', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr'],
  ['roof', 'roof', 'roof', 'roof', 'roof', 'wall_il', '', 'wall_ir', 'roof', 'roof', 'roof', 'roof', 'roof'],
  ['wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_obr', '', 'wall_obl', 'wall_it', 'wall_it', 'wall_it', 'wall_itr', 'roof'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', 'wall_obl', 'wall_itr'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'entrance', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr'],
];

const LAYOUT_24 = [
  ['wall_itl', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_it', 'wall_itr'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', '', '', '', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', 'wall_otl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_otr', '', '', '', 'wall_ir'],
  ['wall_il', '', '', 'wall_obl', 'wall_it', 'wall_it', 'wall_itr', 'roof', 'wall_itl', 'wall_obr', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'wall_il', '', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'wall_ibl', 'wall_otr', '', '', '', 'wall_ir'],
  ['wall_il', '', '', '', '', '', 'wall_ir', 'roof', 'roof', 'wall_ibl', 'wall_ot', 'entrance', 'wall_ot', 'wall_ibr'],
  ['wall_ibl', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ot', 'wall_ibr', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof', 'roof'],
];

const LAYOUTS = {
  layout_1: {
    name: "Square A",
    layout: LAYOUT_1,
  },
  layout_5: {
    name: "Square B",
    layout: LAYOUT_5,
  },
  layout_9: {
    name: "Square C",
    layout: LAYOUT_9,
  },
  layout_13: {
    name: "Square D",
    layout: LAYOUT_13,
  },
  layout_17: {
    name: "Square E",
    layout: LAYOUT_17,
  },
  layout_21: {
    name: "Square F",
    layout: LAYOUT_21,
  },
  layout_2: {
    name: "Tall A",
    layout: LAYOUT_2,
  },
  layout_10: {
    name: "Tall B",
    layout: LAYOUT_10,
  },
  layout_3: {
    name: "Split",
    layout: LAYOUT_3,
  },
  layout_7: {
    name: "Divided A",
    layout: LAYOUT_7,
  },
  layout_11: {
    name: "Divided B",
    layout: LAYOUT_11,
  },
  layout_14: {
    name: "Divided C",
    layout: LAYOUT_14,
  },
  layout_15: {
    name: "Divided D",
    layout: LAYOUT_15,
  },
  layout_16: {
    name: "Divided E",
    layout: LAYOUT_16,
  },
  layout_23: {
    name: "Divided F",
    layout: LAYOUT_23,
  },
  layout_8: {
    name: "2-Room A",
    layout: LAYOUT_8,
  },
  layout_12: {
    name: "2-Room B",
    layout: LAYOUT_12,
  },
  layout_20: {
    name: "2-Room C",
    layout: LAYOUT_20,
  },
  layout_24: {
    name: "2-Room D",
    layout: LAYOUT_24,
  },
  layout_4: {
    name: "3-Room",
    layout: LAYOUT_4,
  },
  layout_6: {
    name: "Horseshoe",
    layout: LAYOUT_6,
  },
  layout_18: {
    name: "Wide A",
    layout: LAYOUT_18,
  },
  layout_22: {
    name: "Wide B",
    layout: LAYOUT_22,
  },
  layout_19: {
    name: "Winding",
    layout: LAYOUT_19,
  },
};
