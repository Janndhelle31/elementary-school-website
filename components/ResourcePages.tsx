'use client';
import Link from 'next/link';
import {useState} from 'react';
import {ArrowRight,Download} from 'lucide-react';
import {PageFrame} from '@/components/PublicPages';
import {downloadText} from '@/lib/school';
const sections=[{title:'School policies',items:['Attendance & tardiness','Dress code & uniform','Behavior expectations','Electronic device policy','Bullying prevention']},{title:'Academic guidelines',items:['Grading system','Homework policy','Assessment schedule','Academic honesty','Special accommodations']},{title:'Safety & security',items:['Emergency procedures','Visitors policy','Health & wellness','Transportation safety','Campus security']}];
  const weeklyMenu = {
    'Monday': {
      entrees: ['Grilled Chicken Tenders', 'Veggie Pasta', 'Cheese Pizza'],
      sides: ['Steamed Broccoli', 'Fresh Fruit Cup', 'Whole Grain Roll'],
      special: 'Local Apple Day'
    },
    'Tuesday': {
      entrees: ['Turkey & Cheese Sandwich', 'Black Bean Burgers', 'Chicken Noodle Soup'],
      sides: ['Carrot Sticks', 'Yogurt Parfait', 'Sweet Potato Fries'],
      special: 'Vegetarian Focus'
    },
    'Wednesday': {
      entrees: ['Beef Tacos', 'Bean & Cheese Burritos', 'Garden Salad'],
      sides: ['Corn', 'Sliced Peaches', 'Brown Rice'],
      special: 'Mexican Fiesta'
    },
    'Thursday': {
      entrees: ['Baked Fish Sticks', 'Mac & Cheese', 'Veggie Stir Fry'],
      sides: ['Green Beans', 'Apple Slices', 'Dinner Roll'],
      special: 'Seafood Special'
    },
    'Friday': {
      entrees: ['Cheese Pizza', 'Chicken Nuggets', 'Pasta Marinara'],
      sides: ['Salad Bar', 'Fruit Salad', 'Garlic Bread'],
      special: 'Pizza Party Day'
    },
  };
  const approvedItems = {
    tops: [
      'Navy or white polo shirts (short or long sleeve)',
      'Navy or white dress shirts',
      'Navy cardigan or sweater (optional)',
      'School spirit shirts on designated days'
    ],
    bottoms: [
      'Navy or khaki dress pants',
      'Navy or khaki shorts (length at or below knee)',
      'Navy or khaki skorts/skirts (length at or below knee)',
      'Navy jumpers (girls only)'
    ],
    footwear: [
      'Closed-toe shoes (required for safety)',
      'Athletic shoes for PE days',
      'Solid black, brown, or navy shoes',
      'Socks must be worn at all times'
    ]
  };

  const prohibitedItems = [
    'Jeans or denim of any color',
    'Leggings or yoga pants (except under skirts)',
    'Graphic t-shirts (except spirit wear)',
    'Hoodies or sweatshirts (except school-approved)',
    'Flip-flops, sandals, or open-toe shoes',
    'Clothing with tears, holes, or excessive wear',
    'Hats or caps inside the building'
  ];
  const busRoutes = [
    { 
      id: 'route1', 
      name: 'North Route', 
      color: 'bg-blue-100 text-blue-800',
      pickup: '7:00 AM - 7:20 AM',
      dropoff: '3:15 PM - 3:35 PM',
      areas: ['Maplewood', 'Oak Hills', 'Cedar Grove']
    },
    { 
      id: 'route2', 
      name: 'South Route', 
      color: 'bg-emerald-100 text-emerald-800',
      pickup: '7:10 AM - 7:30 AM',
      dropoff: '3:20 PM - 3:40 PM',
      areas: ['Pine Valley', 'Riverbend', 'Meadowbrook']
    },
    { 
      id: 'route3', 
      name: 'East Route', 
      color: 'bg-amber-100 text-amber-800',
      pickup: '7:20 AM - 7:40 AM',
      dropoff: '3:25 PM - 3:45 PM',
      areas: ['Sunset Hills', 'Greenfield', 'Hillcrest']
    },
    { 
      id: 'route4', 
      name: 'West Route', 
      color: 'bg-violet-100 text-violet-800',
      pickup: '7:30 AM - 7:50 AM',
      dropoff: '3:30 PM - 3:50 PM',
      areas: ['Westgate', 'Parkview', 'Lakewood']
    },
  ];

  const safetyRules = [
    'Arrive at bus stop 5 minutes early',
    'Wait 10 feet back from curb',
    'Cross only in front of bus when signaled',
    'Remain seated while bus is moving',
    'Keep aisles clear of backpacks',
    'No eating or drinking on the bus',
    'Follow driver instructions immediately'
  ];
export function Handbook(){const [q,setQ]=useState('');const matching=sections.map(s=>({...s,items:s.items.filter(i=>(s.title+' '+i).toLowerCase().includes(q.toLowerCase()))})).filter(s=>s.items.length);return <PageFrame tag="FAMILY RESOURCES" title="Student and parent handbook." desc="The original concept contains these policy topics, not a verified school handbook. Confirm actual policies with school staff."><div className="nx-list-head"><input className="nx-field-search" aria-label="Search handbook topics" placeholder="Search handbook topics" value={q} onChange={e=>setQ(e.target.value)}/><button className="nx-button nx-outline" onClick={()=>downloadText('sample-handbook-topics.txt','Sample topics — not official school policies\n'+matching.map(s=>s.title+'\n'+s.items.join('\n')).join('\n\n'))}><Download size={17}/> Download topics</button></div><div className="nx-grid3">{matching.map(s=><article className="nx-panel" key={s.title}><h2>{s.title}</h2><ul className="nx-resource-list">{s.items.map(i=><li key={i}>{i}</li>)}</ul></article>)}</div>{!matching.length&&<p>No matching topics.</p>}<Link className="nx-text-link" href="/resources">All resources <ArrowRight size={17}/></Link></PageFrame>}
export function Lunch(){const [day,setDay]=useState<keyof typeof weeklyMenu>('Monday');const m=weeklyMenu[day];return <PageFrame tag="FAMILY RESOURCES" title="School lunch program." desc="Explore the sample weekly menu. Ingredients, allergens, prices and meal availability must be confirmed with the school."><div className="nx-filters">{(Object.keys(weeklyMenu) as (keyof typeof weeklyMenu)[]).map(d=><button key={d} aria-pressed={day===d} onClick={()=>setDay(d)}>{d}</button>)}</div><article className="nx-panel"><span className="nx-eyebrow">{m.special}</span><h2>{day}</h2><div className="nx-split">{[{title:'Entrées',items:m.entrees},{title:'Sides',items:m.sides}].map(s=><div key={s.title}><h3>{s.title}</h3><ul className="nx-resource-list">{s.items.map(i=><li key={i}>{i}</li>)}</ul></div>)}</div></article><Link className="nx-text-link" href="/resources">All resources <ArrowRight size={17}/></Link></PageFrame>}
export function Uniform(){const [active,setActive]=useState('tops');const items=active==='other'?prohibitedItems:approvedItems[active as keyof typeof approvedItems];return <PageFrame tag="FAMILY RESOURCES" title="Uniform guide." desc="Sample dress code from the existing school concept. Confirm official uniform requirements before buying anything."><div className="nx-filters">{[{id:'tops',t:'Tops'},{id:'bottoms',t:'Bottoms'},{id:'footwear',t:'Footwear'},{id:'other',t:'Sample restrictions'}].map(s=><button key={s.id} aria-pressed={active===s.id} onClick={()=>setActive(s.id)}>{s.t}</button>)}</div><article className="nx-panel"><h2>{active==='other'?'Sample restrictions':'Sample approved items'}</h2><ul className="nx-resource-list">{items.map(i=><li key={i}>{i}</li>)}</ul></article><Link className="nx-text-link" href="/resources">All resources <ArrowRight size={17}/></Link></PageFrame>}
export function Transport(){const [active,setActive]=useState(busRoutes[0].id);const r=busRoutes.find(x=>x.id===active)||busRoutes[0];return <PageFrame tag="FAMILY RESOURCES" title="Transportation." desc="Browse illustrative bus routes and times. No real routes, pickup locations or services are confirmed."><div className="nx-filters">{busRoutes.map(b=><button key={b.id} aria-pressed={active===b.id} onClick={()=>setActive(b.id)}>{b.name}</button>)}</div><div className="nx-split"><article className="nx-panel"><h2>{r.name}</h2><p>Sample pickup: {r.pickup}</p><p>Sample drop-off: {r.dropoff}</p><h3>Example areas</h3><ul className="nx-resource-list">{r.areas.map(a=><li key={a}>{a}</li>)}</ul></article><article className="nx-panel"><h2>Sample safety topics</h2><ul className="nx-resource-list">{safetyRules.map(s=><li key={s}>{s}</li>)}</ul></article></div><Link className="nx-text-link" href="/resources">All resources <ArrowRight size={17}/></Link></PageFrame>}
