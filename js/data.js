const POTATO_LOGO_SVG = `<svg width="26" height="26" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 6C19 6 11 17 11 32C11 48 19 58 32 58C45 58 53 47 53 31C53 16 44 6 32 6Z" fill="#D99B26" stroke="#F5B700" stroke-width="3"/><rect x="15" y="22" width="34" height="11" rx="5.5" fill="#08090C" stroke="#00F0FF" stroke-width="2.5"/><circle cx="24" cy="27.5" r="2.5" fill="#00F0FF"/><circle cx="40" cy="27.5" r="2.5" fill="#00F0FF"/></svg>`;

const READY_BUILDS = [
 {id:'anti-potato',category:'budget',tier:'START • 1080P',name:'PotatoDrop Start',desc:'Збалансована недорога система для Full HD, навчання та кіберспортивних ігор.',price:33700,specs:{cpu:'AMD Ryzen 5 5600',gpu:'GeForce RTX 4060 8GB',ram:'16GB DDR4',ssd:'1TB NVMe'},fps:{cs2:'Орієнтир: 180–260',stalker2:'Орієнтир: 35–55',cyberpunk:'Орієнтир: 65–90'},preset:{caseColor:'black',cpu:'r5',gpu:'rtx4060',ram:'16gb',cooler:'air',psu:'650w',board:'b550',storage:'nvme1'}},
 {id:'fries-turbo',category:'optimal',tier:'POPULAR • 1440P',name:'PotatoDrop Crispy',desc:'Сильна універсальна збірка для високих налаштувань у 1440p.',price:59500,specs:{cpu:'AMD Ryzen 5 7500F',gpu:'GeForce RTX 4070 SUPER 12GB',ram:'32GB DDR5',ssd:'1TB NVMe'},fps:{cs2:'Орієнтир: 250–400',stalker2:'Орієнтир: 55–85',cyberpunk:'Орієнтир: 85–125'},preset:{caseColor:'white',cpu:'r7',gpu:'rtx4070s',ram:'32gb',cooler:'aio',psu:'750w',board:'b650',storage:'nvme1'}},
 {id:'puree-silent',category:'work',tier:'CREATOR • WORK',name:'PotatoDrop Studio',desc:'Багатопотокова система для монтажу, 3D та важких робочих задач.',price:78600,specs:{cpu:'Intel Core i7-14700K',gpu:'GeForce RTX 4070 SUPER 12GB',ram:'64GB DDR5',ssd:'2TB NVMe'},fps:{cs2:'Орієнтир: 280–430',stalker2:'Орієнтир: 55–85',cyberpunk:'Орієнтир: 85–125'},preset:{caseColor:'black',cpu:'i7',gpu:'rtx4070s',ram:'64gb',cooler:'aio',psu:'850w',board:'z790',storage:'nvme2'}},
 {id:'cyber-bulba',category:'ultra',tier:'ULTRA • 4K READY',name:'PotatoDrop Overlord',desc:'Потужна система для високої роздільності, важких ігор та стримінгу.',price:99800,specs:{cpu:'AMD Ryzen 7 7800X3D',gpu:'GeForce RTX 4080 SUPER 16GB',ram:'64GB DDR5',ssd:'2TB NVMe'},fps:{cs2:'Орієнтир: 350–550',stalker2:'Орієнтир: 70–110',cyberpunk:'Орієнтир: 105–160'},preset:{caseColor:'white',cpu:'r7x3d',gpu:'rtx4080s',ram:'64gb',cooler:'aio',psu:'1000w',board:'b650',storage:'nvme2'}},
 {id:'red-potato',category:'budget',tier:'VALUE • AMD',name:'PotatoDrop Redline',desc:'Раціональна платформа AM4 з хорошим запасом для апгрейду відеокарти.',price:33600,specs:{cpu:'AMD Ryzen 5 5600',gpu:'Radeon RX 7600 8GB',ram:'32GB DDR4',ssd:'1TB NVMe'},fps:{cs2:'Орієнтир: 180–280',stalker2:'Орієнтир: 35–55',cyberpunk:'Орієнтир: 55–80'},preset:{caseColor:'black',cpu:'r5',gpu:'rx7600',ram:'32gb4',cooler:'air',psu:'650w',board:'b550',storage:'nvme1'}},
 {id:'stream-potato',category:'work',tier:'STREAM • MULTITASK',name:'PotatoDrop Streamer',desc:'Для ігор, OBS, браузера та одночасної роботи з контентом.',price:77300,specs:{cpu:'AMD Ryzen 7 7800X3D',gpu:'GeForce RTX 4070 SUPER 12GB',ram:'64GB DDR5',ssd:'2TB NVMe'},fps:{cs2:'Орієнтир: 300–450',stalker2:'Орієнтир: 55–85',cyberpunk:'Орієнтир: 85–125'},preset:{caseColor:'white',cpu:'r7x3d',gpu:'rtx4070s',ram:'64gb',cooler:'aio',psu:'850w',board:'b650',storage:'nvme2'}}
];

const PC_PARTS = {
 caseColor:{label:'Корпус',items:[
  {id:'black',name:'Panorama ATX — Obsidian',meta:'ATX • скло • 4 вентилятори',price:3200,color:0x151821},
  {id:'white',name:'Panorama ATX — Snow',meta:'ATX • білий • ARGB',price:3600,color:0xe6eaf2},
  {id:'mesh',name:'Airflow Mesh',meta:'ATX • mesh-панель • 3 вентилятори',price:2900,color:0x303744}
 ]},
 cpu:{label:'Процесор (CPU)',items:[
  {id:'r5',name:'AMD Ryzen 5 5600',meta:'6 ядер / 12 потоків • AM4 • 65W',price:4800,score:65,tdp:65,socket:'AM4'},
  {id:'r7',name:'AMD Ryzen 5 7500F',meta:'6 ядер / 12 потоків • AM5 • 65W',price:7400,score:85,tdp:65,socket:'AM5'},
  {id:'i7',name:'Intel Core i7-14700K',meta:'20 ядер / 28 потоків • LGA1700',price:15800,score:112,tdp:125,socket:'LGA1700'},
  {id:'r7x3d',name:'AMD Ryzen 7 7800X3D',meta:'8 ядер / 16 потоків • AM5 • 120W',price:17500,score:125,tdp:120,socket:'AM5'}
 ]},
 gpu:{label:'Відеокарта (GPU)',items:[
  {id:'rtx4060',name:'GeForce RTX 4060 8GB',meta:'8GB GDDR6 • 115W • 2 вентилятори',price:13200,score:70,tdp:115,fans:2},
  {id:'rtx4070s',name:'GeForce RTX 4070 SUPER 12GB',meta:'12GB GDDR6X • 220W • 3 вентилятори',price:26500,score:115,tdp:220,fans:3},
  {id:'rtx4080s',name:'GeForce RTX 4080 SUPER 16GB',meta:'16GB GDDR6X • 320W • 3 вентилятори',price:46900,score:160,tdp:320,fans:3},
  {id:'rx7600',name:'Radeon RX 7600 8GB',meta:'8GB GDDR6 • 165W • 2 вентилятори',price:11900,score:65,tdp:165,fans:2}
 ]},
 ram:{label:'Оперативна памʼять (RAM)',items:[
  {id:'16gb',name:'16GB DDR4/DDR5 kit',meta:'2×8GB • базовий обсяг',price:2200,score:10,tdp:8,sticks:2,ram:'DDR4'},
  {id:'32gb',name:'32GB DDR5 kit',meta:'2×16GB • рекомендований обсяг',price:4700,score:20,tdp:10,sticks:2,ram:'DDR5'},
  {id:'32gb4',name:'32GB DDR4 kit',meta:'2×16GB • AM4 платформи',price:3400,score:18,tdp:10,sticks:2,ram:'DDR4'},
  {id:'64gb',name:'64GB kit',meta:'2×32GB • для важких задач',price:9200,score:28,tdp:14,sticks:2,ram:'DDR5'}
 ]},
 board:{label:'Материнська плата',items:[
  {id:'b550',name:'B550M AM4',meta:'AM4 • DDR4 • mATX • PCIe 4.0',price:3900,socket:'AM4',ram:'DDR4'},
  {id:'b650',name:'B650 ATX',meta:'AM5 • DDR5 • ATX • PCIe 4.0',price:6500,socket:'AM5',ram:'DDR5'},
  {id:'z790',name:'Z790 DDR5',meta:'LGA1700 • DDR5 • ATX',price:9900,socket:'LGA1700',ram:'DDR5'}
 ]},
 storage:{label:'Накопичувач SSD',items:[
  {id:'nvme1',name:'NVMe SSD 1TB Gen4',meta:'M.2 • до 5 000 MB/s клас',price:2600,capacity:1},
  {id:'nvme2',name:'NVMe SSD 2TB Gen4',meta:'M.2 • до 7 000 MB/s клас',price:4900,capacity:2},
  {id:'nvme4',name:'NVMe SSD 4TB Gen4',meta:'M.2 • великий запас ігор',price:9900,capacity:4}
 ]},
 cooler:{label:'Охолодження CPU',items:[
  {id:'air',name:'Баштовий кулер 120mm',meta:'4 теплові трубки • до 180W клас',price:1400,cooling:12,type:'air'},
  {id:'aio',name:'Рідинне охолодження 360mm',meta:'3 вентилятори • радіатор 360mm',price:4300,cooling:26,type:'aio'}
 ]},
 psu:{label:'Блок живлення (PSU)',items:[
  {id:'650w',name:'650W 80+ Bronze',meta:'Базовий запас потужності',price:2400,watts:650},
  {id:'750w',name:'750W 80+ Gold',meta:'Модульні кабелі • запас під апгрейд',price:3900,watts:750},
  {id:'850w',name:'850W 80+ Gold ATX 3.0',meta:'Під потужні GPU',price:4800,watts:850},
  {id:'1000w',name:'1000W 80+ Platinum',meta:'Високий запас потужності',price:6900,watts:1000}
 ]}
};
