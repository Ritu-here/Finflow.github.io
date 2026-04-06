// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn with Ritu
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;


// import React, { useState, useMemo } from 'react';
// import { 
//   LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
//   PieChart, Pie, Cell 
// } from 'recharts';
// import { 
//   LayoutDashboard, List, TrendingUp, Plus, Search, 
//   ArrowUpCircle, ArrowDownCircle, Wallet, User 
// } from 'lucide-react';

// // --- MOCK DATA ---
// const INITIAL_DATA = [
//   { id: 1, date: '2024-03-01', amount: 5000, category: 'Salary', type: 'income' },
//   { id: 2, date: '2024-03-02', amount: 150, category: 'Food', type: 'expense' },
//   { id: 3, date: '2024-03-05', amount: 200, category: 'Transport', type: 'expense' },
//   { id: 4, date: '2024-03-10', amount: 1200, category: 'Rent', type: 'expense' },
//   { id: 5, date: '2024-03-15', amount: 300, category: 'Shopping', type: 'expense' },
// ];

// const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

// const App = () => {
//   const [transactions, setTransactions] = useState(INITIAL_DATA);
//   const [role, setRole] = useState('Admin'); // Roles: Admin, Viewer
//   const [searchTerm, setSearchTerm] = useState('');
//   const [activeTab, setActiveTab] = useState('dashboard');

//   // --- LOGIC: Calculations ---
//   const totals = useMemo(() => {
//     const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
//     const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
//     return { income, expense, balance: income - expense };
//   }, [transactions]);

//   const categoryData = useMemo(() => {
//     const map = {};
//     transactions.filter(t => t.type === 'expense').forEach(t => {
//       map[t.category] = (map[t.category] || 0) + t.amount;
//     });
//     return Object.keys(map).map(key => ({ name: key, value: map[key] }));
//   }, [transactions]);

//   // --- ACTIONS ---
//   const addTransaction = () => {
//     if (role !== 'Admin') return alert("Permission Denied: Viewers cannot add data.");
//     const newTx = {
//       id: Date.now(),
//       date: new Date().toISOString().split('T')[0],
//       amount: Math.floor(Math.random() * 500) + 50,
//       category: 'Misc',
//       type: 'expense'
//     };
//     setTransactions([newTx, ...transactions]);
//   };

//   const filteredTransactions = transactions.filter(t => 
//     t.category.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh', display: 'flex' }}>
      
//       {/* SIDEBAR */}
//       <div style={{ width: '240px', backgroundColor: '#1e293b', color: 'white', padding: '20px' }}>
//         <h2 style={{ fontSize: '1.5rem', marginBottom: '30px', color: '#38bdf8' }}>FinanceD</h2>
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//           <button onClick={() => setActiveTab('dashboard')} style={navBtnStyle(activeTab === 'dashboard')}><LayoutDashboard size={20}/> Dashboard</button>
//           <button onClick={() => setActiveTab('transactions')} style={navBtnStyle(activeTab === 'transactions')}><List size={20}/> Transactions</button>
//         </div>
        
//         <div style={{ marginTop: 'auto', paddingTop: '100px' }}>
//           <label style={{ fontSize: '12px', color: '#94a3b8' }}>Switch Role:</label>
//           <select value={role} onChange={(e) => setRole(e.target.value)} style={selectStyle}>
//             <option value="Admin">Admin (Full Access)</option>
//             <option value="Viewer">Viewer (Read Only)</option>
//           </select>
//         </div>
//       </div>

//       {/* MAIN CONTENT */}
//       <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
//         <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
//           <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//             <span style={{ backgroundColor: '#e2e8f0', padding: '5px 12px', borderRadius: '15px', fontSize: '14px' }}>
//               Logged in as: <strong>{role}</strong>
//             </span>
//           </div>
//         </header>

//         {activeTab === 'dashboard' ? (
//           <div>
//             {/* CARDS */}
//             <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
//               <div style={cardStyle}>
//                 <Wallet color="#3b82f6" />
//                 <p>Total Balance</p>
//                 <h3>${totals.balance}</h3>
//               </div>
//               <div style={cardStyle}>
//                 <ArrowUpCircle color="#22c55e" />
//                 <p>Total Income</p>
//                 <h3>${totals.income}</h3>
//               </div>
//               <div style={cardStyle}>
//                 <ArrowDownCircle color="#ef4444" />
//                 <p>Total Expenses</p>
//                 <h3>${totals.expense}</h3>
//               </div>
//             </div>

//             {/* CHARTS */}
//             <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
//               <div style={{ ...cardStyle, height: '350px' }}>
//                 <h4>Income vs Expense Trend</h4>
//                 <ResponsiveContainer width="100%" height="90%">
//                   <LineChart data={transactions}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="date" />
//                     <YAxis />
//                     <Tooltip />
//                     <Line type="monotone" dataKey="amount" stroke="#3b82f6" />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//               <div style={{ ...cardStyle, height: '350px' }}>
//                 <h4>Spending Breakdown</h4>
//                 <ResponsiveContainer width="100%" height="90%">
//                   <PieChart>
//                     <Pie data={categoryData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
//                       {categoryData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
//                     </Pie>
//                     <Tooltip />
//                   </PieChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>

//             {/* INSIGHTS */}
//             <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#dcfce7', borderRadius: '8px' }}>
//               <h4>💡 Financial Insight</h4>
//               <p>Your highest spending is in the <strong>{categoryData.sort((a,b) => b.value - a.value)[0]?.name}</strong> category. 
//               {totals.balance > 0 ? " You're maintaining a positive balance! Great job." : " Warning: Expenses exceed income!"}</p>
//             </div>
//           </div>
//         ) : (
//           /* TRANSACTIONS SECTION */
//           <div style={cardStyle}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
//               <div style={{ position: 'relative' }}>
//                 <Search size={18} style={{ position: 'absolute', left: '10px', top: '10px', color: '#94a3b8' }} />
//                 <input 
//                   type="text" 
//                   placeholder="Search category..." 
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   style={inputStyle}
//                 />
//               </div>
//               {role === 'Admin' && (
//                 <button onClick={addTransaction} style={btnStyle}><Plus size={18}/> Add Transaction</button>
//               )}
//             </div>
//             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//               <thead>
//                 <tr style={{ textAlign: 'left', borderBottom: '1px solid #e2e8f0' }}>
//                   <th style={thStyle}>Date</th>
//                   <th style={thStyle}>Category</th>
//                   <th style={thStyle}>Type</th>
//                   <th style={thStyle}>Amount</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredTransactions.map(t => (
//                   <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                     <td style={tdStyle}>{t.date}</td>
//                     <td style={tdStyle}>{t.category}</td>
//                     <td style={tdStyle}>
//                       <span style={{ color: t.type === 'income' ? '#22c55e' : '#ef4444', textTransform: 'capitalize' }}>{t.type}</span>
//                     </td>
//                     <td style={tdStyle}><strong>${t.amount}</strong></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // --- STYLES ---
// const navBtnStyle = (active) => ({
//   display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '12px', border: 'none',
//   borderRadius: '8px', cursor: 'pointer', textAlign: 'left',
//   backgroundColor: active ? '#3b82f6' : 'transparent', color: 'white', fontWeight: active ? 'bold' : 'normal'
// });

// const cardStyle = { backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' };
// const selectStyle = { width: '100%', padding: '8px', marginTop: '5px', borderRadius: '5px', backgroundColor: '#334155', color: 'white', border: 'none' };
// const inputStyle = { padding: '8px 8px 8px 35px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' };
// const btnStyle = { display: 'flex', alignItems: 'center', gap: '5px', backgroundColor: '#3b82f6', color: 'white', padding: '10px 15px', border: 'none', borderRadius: '8px', cursor: 'pointer' };
// const thStyle = { padding: '12px', color: '#64748b', fontSize: '14px' };
// const tdStyle = { padding: '12px', fontSize: '14px' };

// export default App;


import React, { useState, useEffect, useContext, createContext, useReducer } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ─── Fonts & Global Styles ───────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap');
    
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    
    :root {
      --bg: #0a0a0f;
      --bg2: #111118;
      --bg3: #18181f;
      --border: #2a2a38;
      --border2: #353545;
      --text: #f0f0f8;
      --text2: #9090a8;
      --text3: #5a5a72;
      --accent: #7c6af7;
      --accent2: #a594ff;
      --green: #3dd68c;
      --red: #f75a5a;
      --amber: #f7c55a;
      --cyan: #5ae4f7;
      --card-shadow: 0 1px 3px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.04);
      --radius: 14px;
    }
    .light {
      --bg: #f4f4f8;
      --bg2: #ffffff;
      --bg3: #ececf2;
      --border: #dcdce8;
      --border2: #c8c8d8;
      --text: #0f0f1a;
      --text2: #5a5a72;
      --text3: #9898b0;
      --card-shadow: 0 1px 4px rgba(0,0,0,.08), 0 0 0 1px rgba(0,0,0,.06);
    }
    html, body, #root { height: 100%; }
    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
    }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }
    
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse-dot {
      0%,100% { opacity: 1; transform: scale(1); }
      50%      { opacity: .5; transform: scale(.75); }
    }
    @keyframes shimmer {
      0%   { background-position: -700px 0; }
      100% { background-position: 700px 0; }
    }
    .fade-up { animation: fadeUp .4s ease both; }
    .fade-up-1 { animation-delay: .05s; }
    .fade-up-2 { animation-delay: .1s; }
    .fade-up-3 { animation-delay: .15s; }
    .fade-up-4 { animation-delay: .2s; }
    .fade-up-5 { animation-delay: .25s; }
    .fade-up-6 { animation-delay: .3s; }
  `}</style>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const INITIAL_TRANSACTIONS = [
  { id:1, date:"2024-06-01", description:"Salary",         category:"Income",       amount:5200,  type:"income" },
  { id:2, date:"2024-06-02", description:"Grocery Store",  category:"Food",         amount:-128,  type:"expense" },
  { id:3, date:"2024-06-03", description:"Netflix",        category:"Entertainment",amount:-18,   type:"expense" },
  { id:4, date:"2024-06-04", description:"Electric Bill",  category:"Utilities",    amount:-94,   type:"expense" },
  { id:5, date:"2024-06-05", description:"Freelance Work", category:"Income",       amount:800,   type:"income" },
  { id:6, date:"2024-06-07", description:"Restaurant",     category:"Food",         amount:-62,   type:"expense" },
  { id:7, date:"2024-06-08", description:"Gym Membership", category:"Health",       amount:-45,   type:"expense" },
  { id:8, date:"2024-06-09", description:"Amazon",         category:"Shopping",     amount:-135,  type:"expense" },
  { id:9, date:"2024-06-10", description:"Dividends",      category:"Income",       amount:220,   type:"income" },
  { id:10,date:"2024-06-11", description:"Uber",           category:"Transport",    amount:-24,   type:"expense" },
  { id:11,date:"2024-06-12", description:"Coffee Shop",    category:"Food",         amount:-12,   type:"expense" },
  { id:12,date:"2024-06-13", description:"Phone Bill",     category:"Utilities",    amount:-55,   type:"expense" },
  { id:13,date:"2024-06-14", description:"Bookstore",      category:"Education",    amount:-38,   type:"expense" },
  { id:14,date:"2024-06-15", description:"Side Project",   category:"Income",       amount:450,   type:"income" },
  { id:15,date:"2024-06-16", description:"Pharmacy",       category:"Health",       amount:-28,   type:"expense" },
  { id:16,date:"2024-06-17", description:"Movie Tickets",  category:"Entertainment",amount:-36,   type:"expense" },
  { id:17,date:"2024-06-18", description:"Fuel",           category:"Transport",    amount:-58,   type:"expense" },
  { id:18,date:"2024-06-19", description:"Clothing Store", category:"Shopping",     amount:-210,  type:"expense" },
  { id:19,date:"2024-06-20", description:"Consulting Fee", category:"Income",       amount:1100,  type:"income" },
  { id:20,date:"2024-06-21", description:"Internet Bill",  category:"Utilities",    amount:-50,   type:"expense" },
  { id:21,date:"2024-05-01", description:"Salary",         category:"Income",       amount:5200,  type:"income" },
  { id:22,date:"2024-05-03", description:"Grocery Store",  category:"Food",         amount:-145,  type:"expense" },
  { id:23,date:"2024-05-08", description:"Freelance Work", category:"Income",       amount:600,   type:"income" },
  { id:24,date:"2024-05-10", description:"Electric Bill",  category:"Utilities",    amount:-102,  type:"expense" },
  { id:25,date:"2024-05-14", description:"Restaurant",     category:"Food",         amount:-88,   type:"expense" },
  { id:26,date:"2024-05-18", description:"Amazon",         category:"Shopping",     amount:-175,  type:"expense" },
  { id:27,date:"2024-05-22", description:"Gym Membership", category:"Health",       amount:-45,   type:"expense" },
  { id:28,date:"2024-05-25", description:"Uber",           category:"Transport",    amount:-31,   type:"expense" },
  { id:29,date:"2024-04-01", description:"Salary",         category:"Income",       amount:5200,  type:"income" },
  { id:30,date:"2024-04-05", description:"Grocery Store",  category:"Food",         amount:-112,  type:"expense" },
  { id:31,date:"2024-04-10", description:"Freelance Work", category:"Income",       amount:950,   type:"income" },
  { id:32,date:"2024-04-15", description:"Utilities",      category:"Utilities",    amount:-148,  type:"expense" },
  { id:33,date:"2024-04-20", description:"Shopping",       category:"Shopping",     amount:-230,  type:"expense" },
  { id:34,date:"2024-04-25", description:"Transport",      category:"Transport",    amount:-75,   type:"expense" },
];

const MONTHLY_TREND = [
  { month:"Jan", income:5800, expenses:3200, balance:2600 },
  { month:"Feb", income:5600, expenses:3400, balance:2200 },
  { month:"Mar", income:6200, expenses:2900, balance:3300 },
  { month:"Apr", income:6150, expenses:3565, balance:2585 },
  { month:"May", income:5800, expenses:3486, balance:2314 },
  { month:"Jun", income:7770, expenses:2555, balance:5215 },
];

const CATEGORIES = ["All","Income","Food","Entertainment","Utilities","Health","Shopping","Transport","Education"];
const PALETTE = { Income:"#3dd68c", Food:"#7c6af7", Entertainment:"#f75a5a", Utilities:"#5ae4f7", Health:"#f7c55a", Shopping:"#a594ff", Transport:"#f7955a", Education:"#5af7c0" };

// ─── State Management ─────────────────────────────────────────────────────────
const AppContext = createContext(null);

function reducer(state, action) {
  switch(action.type) {
    case "SET_ROLE":     return { ...state, role: action.payload };
    case "SET_TAB":      return { ...state, tab: action.payload };
    case "SET_FILTER":   return { ...state, filter: { ...state.filter, ...action.payload } };
    case "SET_SORT":     return { ...state, sortBy: action.payload };
    case "ADD_TX":       return { ...state, transactions: [action.payload, ...state.transactions] };
    case "EDIT_TX":      return { ...state, transactions: state.transactions.map(t => t.id===action.payload.id ? action.payload : t) };
    case "DELETE_TX":    return { ...state, transactions: state.transactions.filter(t => t.id!==action.payload) };
    case "TOGGLE_DARK":  return { ...state, dark: !state.dark };
    default: return state;
  }
}

const initialState = {
  role: "viewer",
  tab: "overview",
  dark: true,
  transactions: INITIAL_TRANSACTIONS,
  filter: { category: "All", type: "all", search: "" },
  sortBy: "date_desc",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n, sign=false) => {
  const s = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(Math.abs(n));
  if(sign) return n<0 ? `-${s}` : `+${s}`;
  return s;
};
const fmtDate = d => new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});

// ─── Sub-components ───────────────────────────────────────────────────────────

function TopBar() {
  const { state, dispatch } = useContext(AppContext);
  return (
    <header style={{
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"0 28px", height:64,
      borderBottom:"1px solid var(--border)",
      background:"var(--bg2)",
      position:"sticky", top:0, zIndex:100,
      backdropFilter:"blur(12px)",
    }}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div style={{
          width:34,height:34,borderRadius:10,
          background:"linear-gradient(135deg,var(--accent),var(--cyan))",
          display:"flex",alignItems:"center",justifyContent:"center",
          fontFamily:"Syne",fontWeight:800,fontSize:15,color:"#fff"
        }}>F</div>
        <span style={{fontFamily:"Syne",fontWeight:700,fontSize:18,letterSpacing:"-0.5px"}}>Finflow</span>
      </div>

      <nav style={{display:"flex",gap:4}}>
        {["overview","transactions","insights"].map(t => (
          <button key={t} onClick={()=>dispatch({type:"SET_TAB",payload:t})} style={{
            padding:"7px 16px", borderRadius:8, border:"none", cursor:"pointer",
            fontFamily:"DM Sans", fontSize:13, fontWeight:500, letterSpacing:".3px",
            background: state.tab===t ? "var(--accent)" : "transparent",
            color: state.tab===t ? "#fff" : "var(--text2)",
            textTransform:"capitalize", transition:"all .2s"
          }}>{t}</button>
        ))}
      </nav>

      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <select value={state.role} onChange={e=>dispatch({type:"SET_ROLE",payload:e.target.value})} style={{
          padding:"6px 12px", borderRadius:8, border:"1px solid var(--border2)",
          background:"var(--bg3)", color:"var(--text)", fontFamily:"DM Mono", fontSize:12,
          cursor:"pointer"
        }}>
          <option value="viewer">👁 Viewer</option>
          <option value="admin">🔑 Admin</option>
        </select>
        <button onClick={()=>dispatch({type:"TOGGLE_DARK"})} style={{
          width:36,height:36,borderRadius:9,border:"1px solid var(--border2)",
          background:"var(--bg3)",color:"var(--text2)",cursor:"pointer",fontSize:16
        }}>{state.dark?"☀️":"🌙"}</button>
      </div>
    </header>
  );
}

function SummaryCard({ label, value, sub, color, delay=0, icon }) {
  return (
    <div className={`fade-up fade-up-${delay}`} style={{
      background:"var(--bg2)", border:"1px solid var(--border)",
      borderRadius:var_radius, padding:"22px 24px",
      boxShadow:"var(--card-shadow)",
      position:"relative", overflow:"hidden",
    }}>
      <div style={{
        position:"absolute",top:0,right:0,width:80,height:80,
        background:`radial-gradient(circle at 80% 20%, ${color}22 0%, transparent 70%)`,
      }}/>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
        <div>
          <p style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text3)",letterSpacing:"1.2px",textTransform:"uppercase",marginBottom:10}}>{label}</p>
          <p style={{fontFamily:"Syne",fontSize:28,fontWeight:700,color,letterSpacing:"-1px"}}>{value}</p>
          {sub && <p style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text2)",marginTop:6}}>{sub}</p>}
        </div>
        <span style={{fontSize:24,opacity:.7}}>{icon}</span>
      </div>
    </div>
  );
}

const var_radius = "var(--radius)";

function OverviewTab() {
  const { state } = useContext(AppContext);
  const txs = state.transactions;

  const jun = txs.filter(t=>t.date.startsWith("2024-06"));
  const may = txs.filter(t=>t.date.startsWith("2024-05"));

  const totalIncome  = jun.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const totalExpense = Math.abs(jun.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0));
  const balance      = totalIncome - totalExpense;

  const mayIncome  = may.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const mayExpense = Math.abs(may.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0));

  const catSpend = {};
  jun.filter(t=>t.type==="expense").forEach(t=>{
    catSpend[t.category] = (catSpend[t.category]||0) + Math.abs(t.amount);
  });
  const pieData = Object.entries(catSpend).map(([name,value])=>({name,value}));

  const incDiff = ((totalIncome-mayIncome)/mayIncome*100).toFixed(1);
  const expDiff = ((totalExpense-mayExpense)/mayExpense*100).toFixed(1);

  return (
    <div style={{display:"grid",gap:20}}>
      {/* Summary Cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14}}>
        <SummaryCard label="Total Balance" value={fmt(balance)} sub="June 2024" color="var(--green)" delay={1} icon="💰"/>
        <SummaryCard label="Monthly Income" value={fmt(totalIncome)} sub={`${incDiff>0?"+":""}${incDiff}% vs May`} color="var(--accent2)" delay={2} icon="📈"/>
        <SummaryCard label="Monthly Expenses" value={fmt(totalExpense)} sub={`${expDiff>0?"+":""}${expDiff}% vs May`} color="var(--red)" delay={3} icon="📉"/>
        <SummaryCard label="Savings Rate" value={`${((balance/totalIncome)*100).toFixed(0)}%`} sub="of income saved" color="var(--cyan)" delay={4} icon="🎯"/>
      </div>

      {/* Charts Row */}
      <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:14}}>
        {/* Area Chart */}
        <div className="fade-up fade-up-5" style={{
          background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
          padding:"22px 24px",boxShadow:"var(--card-shadow)"
        }}>
          <p style={{fontFamily:"Syne",fontWeight:700,fontSize:15,marginBottom:4}}>Balance Trend</p>
          <p style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text3)",marginBottom:20}}>JAN → JUN 2024</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={MONTHLY_TREND}>
              <defs>
                <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#7c6af7" stopOpacity={.35}/>
                  <stop offset="95%" stopColor="#7c6af7" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3dd68c" stopOpacity={.25}/>
                  <stop offset="95%" stopColor="#3dd68c" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="month" tick={{fontFamily:"DM Mono",fontSize:11,fill:"var(--text3)"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontFamily:"DM Mono",fontSize:10,fill:"var(--text3)"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
              <Tooltip contentStyle={{background:"var(--bg3)",border:"1px solid var(--border2)",borderRadius:10,fontFamily:"DM Mono",fontSize:12}} formatter={(v)=>[fmt(v)]}/>
              <Area type="monotone" dataKey="income"   stroke="#3dd68c" strokeWidth={2} fill="url(#incGrad)" name="Income"/>
              <Area type="monotone" dataKey="expenses" stroke="#f75a5a" strokeWidth={2} fill="none" strokeDasharray="4 4" name="Expenses"/>
              <Area type="monotone" dataKey="balance"  stroke="#7c6af7" strokeWidth={2.5} fill="url(#balGrad)" name="Balance"/>
              <Legend iconType="circle" iconSize={7} wrapperStyle={{fontFamily:"DM Mono",fontSize:11,paddingTop:12}}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="fade-up fade-up-6" style={{
          background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
          padding:"22px 24px",boxShadow:"var(--card-shadow)"
        }}>
          <p style={{fontFamily:"Syne",fontWeight:700,fontSize:15,marginBottom:4}}>Spending Breakdown</p>
          <p style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text3)",marginBottom:16}}>JUNE 2024</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {pieData.map((e,i)=><Cell key={i} fill={PALETTE[e.name]||"#888"} stroke="none"/>)}
              </Pie>
              <Tooltip contentStyle={{background:"var(--bg3)",border:"1px solid var(--border2)",borderRadius:10,fontFamily:"DM Mono",fontSize:12}} formatter={v=>[fmt(v)]}/>
            </PieChart>
          </ResponsiveContainer>
          <div style={{display:"flex",flexWrap:"wrap",gap:"6px 12px",marginTop:8}}>
            {pieData.map(e=>(
              <div key={e.name} style={{display:"flex",alignItems:"center",gap:5}}>
                <span style={{width:7,height:7,borderRadius:"50%",background:PALETTE[e.name]||"#888",display:"inline-block"}}/>
                <span style={{fontFamily:"DM Mono",fontSize:10,color:"var(--text2)"}}>{e.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="fade-up" style={{
        background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
        padding:"22px 24px",boxShadow:"var(--card-shadow)",animationDelay:".35s"
      }}>
        <p style={{fontFamily:"Syne",fontWeight:700,fontSize:15,marginBottom:4}}>Income vs Expenses</p>
        <p style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text3)",marginBottom:16}}>MONTHLY COMPARISON</p>
        <ResponsiveContainer width="100%" height={190}>
          <BarChart data={MONTHLY_TREND} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
            <XAxis dataKey="month" tick={{fontFamily:"DM Mono",fontSize:11,fill:"var(--text3)"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontFamily:"DM Mono",fontSize:10,fill:"var(--text3)"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
            <Tooltip contentStyle={{background:"var(--bg3)",border:"1px solid var(--border2)",borderRadius:10,fontFamily:"DM Mono",fontSize:12}} formatter={v=>[fmt(v)]}/>
            <Bar dataKey="income"   fill="#3dd68c" radius={[5,5,0,0]} name="Income"/>
            <Bar dataKey="expenses" fill="#7c6af7" radius={[5,5,0,0]} name="Expenses"/>
            <Legend iconType="circle" iconSize={7} wrapperStyle={{fontFamily:"DM Mono",fontSize:11,paddingTop:10}}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function TxModal({ tx, onSave, onClose }) {
  const [form, setForm] = useState(tx || {
    date: new Date().toISOString().split("T")[0],
    description:"", category:"Food", amount:"", type:"expense"
  });
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const save = () => {
    if(!form.description||!form.amount||!form.date) return;
    const amt = parseFloat(form.amount);
    onSave({ ...form, id: tx?.id||Date.now(), amount: form.type==="expense" ? -Math.abs(amt) : Math.abs(amt) });
  };
  const inp = (extra={}) => ({
    style:{
      width:"100%", padding:"10px 12px", borderRadius:9,
      border:"1px solid var(--border2)", background:"var(--bg3)",
      color:"var(--text)", fontFamily:"DM Sans", fontSize:13,
      outline:"none", ...extra?.style
    }, ...extra
  });
  return (
    <div style={{position:"fixed",inset:0,zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,.6)",backdropFilter:"blur(4px)"}}>
      <div style={{background:"var(--bg2)",border:"1px solid var(--border2)",borderRadius:18,padding:"28px 30px",width:420,maxWidth:"95vw",boxShadow:"0 20px 60px rgba(0,0,0,.5)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <p style={{fontFamily:"Syne",fontWeight:700,fontSize:18}}>{tx?"Edit":"New"} Transaction</p>
          <button onClick={onClose} style={{background:"none",border:"none",color:"var(--text2)",cursor:"pointer",fontSize:20,lineHeight:1}}>×</button>
        </div>
        <div style={{display:"grid",gap:12}}>
          <input {...inp()} placeholder="Description" value={form.description} onChange={set("description")}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <input {...inp()} type="date" value={form.date} onChange={set("date")}/>
            <input {...inp()} type="number" placeholder="Amount" value={form.amount} onChange={set("amount")} min="0"/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <select {...inp()} value={form.category} onChange={set("category")}>
              {["Food","Entertainment","Utilities","Health","Shopping","Transport","Education","Income"].map(c=><option key={c}>{c}</option>)}
            </select>
            <select {...inp()} value={form.type} onChange={set("type")}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <button onClick={save} style={{
            marginTop:6, padding:"12px", borderRadius:10, border:"none",
            background:"var(--accent)", color:"#fff", fontFamily:"Syne",
            fontWeight:700, fontSize:14, cursor:"pointer", letterSpacing:".3px"
          }}>Save Transaction</button>
        </div>
      </div>
    </div>
  );
}

function TransactionsTab() {
  const { state, dispatch } = useContext(AppContext);
  const [modal, setModal] = useState(null); // null | "new" | tx-object
  const isAdmin = state.role === "admin";
  const { category, type, search } = state.filter;

  let txs = [...state.transactions];

  if(category !== "All") txs = txs.filter(t=>t.category===category || (category==="Income"&&t.type==="income"));
  if(type === "income")  txs = txs.filter(t=>t.type==="income");
  if(type === "expense") txs = txs.filter(t=>t.type==="expense");
  if(search) txs = txs.filter(t=>t.description.toLowerCase().includes(search.toLowerCase())||t.category.toLowerCase().includes(search.toLowerCase()));

  const [sortBy,setSortBy] = useState("date_desc");
  txs.sort((a,b)=>{
    if(sortBy==="date_desc") return new Date(b.date)-new Date(a.date);
    if(sortBy==="date_asc")  return new Date(a.date)-new Date(b.date);
    if(sortBy==="amt_desc")  return Math.abs(b.amount)-Math.abs(a.amount);
    if(sortBy==="amt_asc")   return Math.abs(a.amount)-Math.abs(b.amount);
    return 0;
  });

  const filterBtn = (active, label, onClick) => (
    <button onClick={onClick} style={{
      padding:"6px 14px", borderRadius:20, border:"1px solid var(--border2)",
      background: active ? "var(--accent)" : "var(--bg3)",
      color: active ? "#fff" : "var(--text2)",
      fontFamily:"DM Mono", fontSize:11, cursor:"pointer", whiteSpace:"nowrap"
    }}>{label}</button>
  );

  return (
    <div style={{display:"grid",gap:16}}>
      {modal && (
        <TxModal
          tx={modal==="new"?null:modal}
          onClose={()=>setModal(null)}
          onSave={tx=>{
            dispatch({type: modal==="new"?"ADD_TX":"EDIT_TX", payload:tx});
            setModal(null);
          }}
        />
      )}

      {/* Controls */}
      <div className="fade-up" style={{
        background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
        padding:"16px 20px",boxShadow:"var(--card-shadow)",
        display:"flex",flexWrap:"wrap",alignItems:"center",gap:12
      }}>
        <input
          placeholder="🔍  Search transactions…"
          value={search}
          onChange={e=>dispatch({type:"SET_FILTER",payload:{search:e.target.value}})}
          style={{
            flex:"1 1 180px", padding:"9px 14px", borderRadius:10,
            border:"1px solid var(--border2)", background:"var(--bg3)",
            color:"var(--text)", fontFamily:"DM Sans", fontSize:13, outline:"none"
          }}
        />
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {filterBtn(type==="all","All",()=>dispatch({type:"SET_FILTER",payload:{type:"all"}}))}
          {filterBtn(type==="income","Income",()=>dispatch({type:"SET_FILTER",payload:{type:"income"}}))}
          {filterBtn(type==="expense","Expenses",()=>dispatch({type:"SET_FILTER",payload:{type:"expense"}}))}
        </div>
        <select value={category} onChange={e=>dispatch({type:"SET_FILTER",payload:{category:e.target.value}})} style={{
          padding:"8px 12px",borderRadius:10,border:"1px solid var(--border2)",
          background:"var(--bg3)",color:"var(--text)",fontFamily:"DM Mono",fontSize:12
        }}>
          {CATEGORIES.map(c=><option key={c}>{c}</option>)}
        </select>
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{
          padding:"8px 12px",borderRadius:10,border:"1px solid var(--border2)",
          background:"var(--bg3)",color:"var(--text)",fontFamily:"DM Mono",fontSize:12
        }}>
          <option value="date_desc">Newest first</option>
          <option value="date_asc">Oldest first</option>
          <option value="amt_desc">Highest amount</option>
          <option value="amt_asc">Lowest amount</option>
        </select>
        {isAdmin && (
          <button onClick={()=>setModal("new")} style={{
            padding:"9px 18px",borderRadius:10,border:"none",
            background:"var(--accent)",color:"#fff",fontFamily:"Syne",fontWeight:700,
            fontSize:13,cursor:"pointer",whiteSpace:"nowrap"
          }}>+ Add</button>
        )}
      </div>

      {/* Table */}
      <div className="fade-up fade-up-2" style={{
        background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
        boxShadow:"var(--card-shadow)",overflow:"hidden"
      }}>
        {/* Header */}
        <div style={{
          display:"grid",gridTemplateColumns:"1fr 2fr 1fr 1fr 120px",
          padding:"12px 20px", borderBottom:"1px solid var(--border)",
          background:"var(--bg3)"
        }}>
          {["Date","Description","Category","Amount",""].map((h,i)=>(
            <span key={i} style={{fontFamily:"DM Mono",fontSize:10,color:"var(--text3)",letterSpacing:"1px",textTransform:"uppercase"}}>{h}</span>
          ))}
        </div>
        {txs.length === 0 ? (
          <div style={{padding:"60px 20px",textAlign:"center"}}>
            <p style={{fontSize:36,marginBottom:12}}>📭</p>
            <p style={{fontFamily:"Syne",fontWeight:700,fontSize:16,marginBottom:6}}>No transactions found</p>
            <p style={{fontFamily:"DM Mono",fontSize:12,color:"var(--text3)"}}>Try adjusting your filters</p>
          </div>
        ) : txs.map((t,i)=>(
          <div key={t.id} style={{
            display:"grid",gridTemplateColumns:"1fr 2fr 1fr 1fr 120px",
            padding:"14px 20px",
            borderBottom: i<txs.length-1 ? "1px solid var(--border)" : "none",
            alignItems:"center",
            transition:"background .15s",
          }}
          onMouseEnter={e=>e.currentTarget.style.background="var(--bg3)"}
          onMouseLeave={e=>e.currentTarget.style.background="transparent"}
          >
            <span style={{fontFamily:"DM Mono",fontSize:12,color:"var(--text2)"}}>{fmtDate(t.date)}</span>
            <span style={{fontFamily:"DM Sans",fontSize:13,fontWeight:500}}>{t.description}</span>
            <span>
              <span style={{
                display:"inline-block",padding:"3px 10px",borderRadius:20,
                background:`${PALETTE[t.category]||"#888"}22`,
                color:PALETTE[t.category]||"#888",
                fontFamily:"DM Mono",fontSize:10,letterSpacing:".5px"
              }}>{t.category}</span>
            </span>
            <span style={{
              fontFamily:"Syne",fontWeight:700,fontSize:14,
              color: t.type==="income" ? "var(--green)" : "var(--red)"
            }}>{fmt(t.amount, true)}</span>
            {isAdmin ? (
              <div style={{display:"flex",gap:6}}>
                <button onClick={()=>setModal(t)} style={{
                  padding:"5px 11px",borderRadius:7,border:"1px solid var(--border2)",
                  background:"none",color:"var(--text2)",cursor:"pointer",fontFamily:"DM Mono",fontSize:11
                }}>Edit</button>
                <button onClick={()=>dispatch({type:"DELETE_TX",payload:t.id})} style={{
                  padding:"5px 11px",borderRadius:7,border:"1px solid #f75a5a44",
                  background:"none",color:"var(--red)",cursor:"pointer",fontFamily:"DM Mono",fontSize:11
                }}>Del</button>
              </div>
            ) : <span/>}
          </div>
        ))}
        <div style={{padding:"12px 20px",borderTop:"1px solid var(--border)",background:"var(--bg3)"}}>
          <span style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text3)"}}>{txs.length} transaction{txs.length!==1?"s":""}</span>
        </div>
      </div>
    </div>
  );
}

function InsightCard({ icon, title, value, sub, color="#7c6af7", delay=0 }) {
  return (
    <div className={`fade-up fade-up-${delay}`} style={{
      background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
      padding:"22px 24px",boxShadow:"var(--card-shadow)"
    }}>
      <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
        <div style={{
          width:42,height:42,borderRadius:12,
          background:`${color}22`,
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0
        }}>{icon}</div>
        <div>
          <p style={{fontFamily:"DM Mono",fontSize:10,color:"var(--text3)",letterSpacing:"1px",textTransform:"uppercase",marginBottom:6}}>{title}</p>
          <p style={{fontFamily:"Syne",fontSize:22,fontWeight:700,color,marginBottom:4}}>{value}</p>
          <p style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text2)",lineHeight:1.6}}>{sub}</p>
        </div>
      </div>
    </div>
  );
}

function InsightsTab() {
  const { state } = useContext(AppContext);
  const txs = state.transactions;

  const jun  = txs.filter(t=>t.date.startsWith("2024-06"));
  const may  = txs.filter(t=>t.date.startsWith("2024-05"));
  const apr  = txs.filter(t=>t.date.startsWith("2024-04"));

  const junExp = jun.filter(t=>t.type==="expense");
  const junInc = jun.filter(t=>t.type==="income");

  const catMap = {};
  junExp.forEach(t=>{ catMap[t.category]=(catMap[t.category]||0)+Math.abs(t.amount); });
  const topCat   = Object.entries(catMap).sort((a,b)=>b[1]-a[1])[0];
  const bottomCat= Object.entries(catMap).sort((a,b)=>a[1]-b[1])[0];

  const junTotal = jun.reduce((s,t)=>s+t.amount,0);
  const mayTotal = may.reduce((s,t)=>s+t.amount,0);
  const aprTotal = apr.reduce((s,t)=>s+t.amount,0);

  const junSave  = junInc.reduce((s,t)=>s+t.amount,0) - Math.abs(junExp.reduce((s,t)=>s+t.amount,0));
  const savePct  = (junSave / junInc.reduce((s,t)=>s+t.amount,0)*100).toFixed(0);
  const avgTx    = (Math.abs(junExp.reduce((s,t)=>s+t.amount,0))/junExp.length).toFixed(0);

  const monthlyBar = [
    { month:"April", net: aprTotal },
    { month:"May",   net: mayTotal },
    { month:"June",  net: junTotal },
  ];

  return (
    <div style={{display:"grid",gap:16}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:14}}>
        <InsightCard delay={1} icon="🏆" title="Top Spending Category" value={topCat?.[0]||"—"} color={PALETTE[topCat?.[0]]||"#888"}
          sub={topCat?`${fmt(topCat[1])} spent this month — your biggest cost center.`:"No data"}/>
        <InsightCard delay={2} icon="💚" title="Lowest Expense Category" value={bottomCat?.[0]||"—"} color="var(--green)"
          sub={bottomCat?`Only ${fmt(bottomCat[1])} spent — you're doing great here.`:"No data"}/>
        <InsightCard delay={3} icon="🏦" title="Savings Rate" value={`${savePct}%`} color="var(--cyan)"
          sub={`You saved ${fmt(junSave)} in June. ${savePct>20?"Above average! 🎉":"Consider cutting expenses."}` }/>
        <InsightCard delay={4} icon="📊" title="Avg Transaction" value={fmt(avgTx)} color="var(--accent2)"
          sub={`Based on ${junExp.length} expense transactions in June.`}/>
      </div>

      {/* Monthly Comparison */}
      <div className="fade-up fade-up-5" style={{
        background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
        padding:"22px 24px",boxShadow:"var(--card-shadow)"
      }}>
        <p style={{fontFamily:"Syne",fontWeight:700,fontSize:15,marginBottom:4}}>Monthly Net Savings</p>
        <p style={{fontFamily:"DM Mono",fontSize:11,color:"var(--text3)",marginBottom:20}}>Q2 2024 COMPARISON</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyBar} barSize={44}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
            <XAxis dataKey="month" tick={{fontFamily:"DM Mono",fontSize:11,fill:"var(--text3)"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontFamily:"DM Mono",fontSize:10,fill:"var(--text3)"}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
            <Tooltip contentStyle={{background:"var(--bg3)",border:"1px solid var(--border2)",borderRadius:10,fontFamily:"DM Mono",fontSize:12}} formatter={v=>[fmt(v),"Net"]}/>
            <Bar dataKey="net" radius={[6,6,0,0]}>
              {monthlyBar.map((e,i)=><Cell key={i} fill={e.net>0?"#3dd68c":"#f75a5a"}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Breakdown Table */}
      <div className="fade-up fade-up-6" style={{
        background:"var(--bg2)",border:"1px solid var(--border)",borderRadius:var_radius,
        padding:"22px 24px",boxShadow:"var(--card-shadow)"
      }}>
        <p style={{fontFamily:"Syne",fontWeight:700,fontSize:15,marginBottom:16}}>Category Breakdown — June 2024</p>
        <div style={{display:"grid",gap:10}}>
          {Object.entries(catMap).sort((a,b)=>b[1]-a[1]).map(([cat,amt])=>{
            const pct = (amt / Object.values(catMap).reduce((s,v)=>s+v,0)*100).toFixed(0);
            return (
              <div key={cat}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                  <span style={{fontFamily:"DM Sans",fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:8}}>
                    <span style={{width:8,height:8,borderRadius:"50%",background:PALETTE[cat]||"#888",display:"inline-block"}}/>
                    {cat}
                  </span>
                  <span style={{fontFamily:"DM Mono",fontSize:12,color:"var(--text2)"}}>{fmt(amt)} <span style={{color:"var(--text3)"}}>{pct}%</span></span>
                </div>
                <div style={{height:5,borderRadius:4,background:"var(--bg3)",overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${pct}%`,borderRadius:4,background:PALETTE[cat]||"#888",transition:"width 1s ease"}}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── App Shell ────────────────────────────────────────────────────────────────
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(()=>{
    document.documentElement.className = state.dark ? "" : "light";
  },[state.dark]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <GlobalStyle/>
      <div style={{minHeight:"100vh",background:"var(--bg)"}}>
        <TopBar/>
        <main style={{maxWidth:1160,margin:"0 auto",padding:"28px 20px"}}>

          {/* Role Banner */}
          {state.role==="admin" && (
            <div className="fade-up" style={{
              display:"flex",alignItems:"center",gap:10,
              background:"#7c6af722",border:"1px solid var(--accent)",
              borderRadius:10,padding:"10px 16px",marginBottom:18
            }}>
              <span style={{fontSize:16}}>🔑</span>
              <p style={{fontFamily:"DM Mono",fontSize:12,color:"var(--accent2)"}}>
                Admin mode — you can add, edit, and delete transactions.
              </p>
            </div>
          )}
          {state.role==="viewer" && (
            <div className="fade-up" style={{
              display:"flex",alignItems:"center",gap:10,
              background:"#5ae4f711",border:"1px solid #5ae4f744",
              borderRadius:10,padding:"10px 16px",marginBottom:18
            }}>
              <span style={{fontSize:16}}>👁</span>
              <p style={{fontFamily:"DM Mono",fontSize:12,color:"var(--cyan)"}}>
                Viewer mode — read-only access. Switch to Admin to manage transactions.
              </p>
            </div>
          )}

          {state.tab==="overview"      && <OverviewTab/>}
          {state.tab==="transactions"  && <TransactionsTab/>}
          {state.tab==="insights"      && <InsightsTab/>}
        </main>
      </div>
    </AppContext.Provider>
  );
}
