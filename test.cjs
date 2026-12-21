// Run "node test.cjs" next to the single-file app. Uses only the Node standard library.
const assert = require('node:assert/strict');
const fs=require('node:fs');
const page=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const P=Function(page.match(/<script>([\s\S]*?)<\/script>/)[1]+'\nreturn Proof;')();
const m={date:'2027-05-22',time:'19:30',url:'https://example.org/night/07',asset:'v3'};
let n=0;
const check=(a,b)=>{assert.deepEqual(a,b);n++};
const matches=text=>P.scan(text).map(x=>x.value);
const changes=text=>P.compare(text,m).filter(x=>x.can);
const edit=text=>P.change(text,changes(text));
check(matches('5月22日19:30，海报_v3.png'),['05-22','19:30','v3']);
check(matches('时间：１９：３０，链接 https://example.org/2026/06/27/v2?utm=abc。'),['19:30','https://example.org/2026/06/27/v2?utm=abc']);
check(matches('5月22号　晚上7点半　v3.1'),['05-22','19:30','v3.1']);
check(matches('2027/05/22 上午9点05分 海报_V10.1.7.jpg'),['2027-05-22','09:05','v10.1.7']);
check(matches('May 22nd, 2027 at 7:30 PM · 12:00 am, 12:25 pm'),['2027-05-22','19:30','00:00','12:25']);
check(matches('2月30日，2025-02-29，25:00，19:60'),[null,null,null,null]);
check(matches('2月29日 2024-02-29'),['02-29','2024-02-29']);
check(matches('http://EXAMPLE.ORG/a?x=1&v=2。 12:00:00'),['http://example.org/a?x=1&v=2']);
check(matches('https://example.org/v2.1/file(3) 版本2'),['https://example.org/v2.1/file(3)','v2']);
check(matches('链接：https://example.org/night/07。 5/22  19:30'),['https://example.org/night/07','05-22','19:30']);
check(P.compare('5月22日19:30，https://example.org/night/07 配图_v3.png',m),[]);
check(P.compare('2027-05-22 19:30 https://example.org/night/07 V3',m),[]);
check(edit('📢5月21日 18:00 https://example.org/r 配图_v1.1.png'), '📢5月22日 19:30 https://example.org/night/07 配图_v3.png');
check(edit('May 2 at 6:05 PM'), 'May 22 at 7:30 PM');
check(edit('5月20号，早上8点半。'), '5月22号，19:30。');
check(edit('2026/09/03 7:30 pm'), '2027/05/22 7:30 pm');
check(edit('入场18:45，开映19:30。'), '入场18:45，开映19:30。');
check(edit('https://example.org/old?ref=partner v3'), 'https://example.org/old?ref=partner v3');
check(edit('展期5月20日到5月25日，集合 19:00'), '展期5月20日到5月25日，集合 19:30');
check(edit('周五 5月21日 19:30'), '周五 5月21日 19:30');
check(edit('Friday, May 21 at 7:30 PM'), 'Friday, May 21 at 7:30 PM');
check(edit('2月30日 19:60'), '2月30日 19:60');
check(P.compare('暂未定稿',m).map(x=>x.status),['missing','missing','missing','missing']);
check(P.compare('v2',{asset:'v2'}),[]);
check(P.compare('📎_v1.png',{asset:'v2'})[0].start,3);
check(P.actual('url','javascript:void(0)'),null);
check(P.actual('url','https://guest:pass@example.org/'),null);
check(P.actual('date','2023-02-29'),null);
check(P.actual('asset','v0.9'),'v0.9');
check(P.actual('time','24:00'),null);
// Context pairs use the same value for the event and a secondary purpose.
const old='https://example.org/previous';
const pairs=[
 ['time','开映 18:45','入场 18:45'],
 ['time','18:45 开始','18:45 签到'],
 ['time','19:00 正片开始','19:00 停止检票'],
 ['time','Start 6:00 PM','Doors open at 6:00 PM'],
 ['time','Screening at 19:00','Registration closes at 19:00'],
 ['time','19:10 Screen time','19:10 Check-in'],
 ['date','放映日期为 5月20日','报名截止至 5月20日'],
 ['date','5月20日 举行','5月20日 截止'],
 ['date','Premiere on May 21','RSVP by May 21'],
 ['date','Show date 2027-05-18','Refund deadline 2027-05-18'],
 ['url','报名链接：'+old,'路线导航：'+old],
 ['url','购票 → '+old,'场地地图 → '+old],
 ['url','Tickets at '+old,'Directions at '+old],
 ['url','Reserve seats: '+old,'Accessibility: '+old],
 ['asset','海报版本 v2','播放器版本 v2'],
 ['asset','Flyer v2','App version v2']
];
for(const [key,draft,exception] of pairs){
 const f=s=>P.compare(s,{[key]:m[key]});
 const a=f(draft),b=f(exception);
 check([a.length,b.length],[1,1]);
 check(a[0].raw,b[0].raw);
 check([a[0].can,b[0].can],[true,false]);
 check(edit(exception),exception);
}
check(matches('6 pm, 12 AM, 11:40 pm'),['18:00','00:00','23:40']);
check(edit('Doors 6 pm'),'Doors 6 pm');
check(edit('Start 6 pm'),'Start 7:30 PM');
check(edit('19:00 UTC'),'19:00 UTC');
check(edit('北京时间 19:00'),'北京时间 19:00');
check(edit('19:00-0400'),'19:00-0400');
check(edit('地图 https://example.org/路线'),'地图 https://example.org/路线');
check(edit('指引见 https://example.org/guide请收藏'),'指引见 https://example.org/guide请收藏');
check(edit('5月21日，18:45 入场。导航：https://example.org/a。海报_v2.png'),
 '5月22日，18:45 入场。导航：https://example.org/a。海报_v3.png');
check(edit('May 21. Doors at 6:30 PM. Map: https://example.org/a. Flyer v2.'),
 'May 22. Doors at 6:30 PM. Map: https://example.org/a. Flyer v3.');
assert.throws(()=>P.change('old',changes('19:00')),/Stale/); n++;
assert.throws(()=>P.change('19:00',[...changes('19:00'),...changes('19:00')]),/Stale/);n++;
console.log(n+' rule checks passed.');
