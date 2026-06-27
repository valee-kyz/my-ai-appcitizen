import { useState } from "react";

const C = {
  bg:"#F4FFDD", surface:"#EEFAC8", card:"#DFF2A0", cardBorder:"#B8DC6A",
  purple:"#6C35DE", purpleMid:"#8B5CF6", purpleLight:"#A78BFA",
  gold:"#F59E0B", green:"#16A34A", red:"#DC2626",
  textPri:"#1A2D00", textSec:"#3D6010", textMut:"#6B8C30",
  overlay:"rgba(20,40,0,0.75)", white:"#ffffff",
};

const fmt = (n) => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);

const USER_PROFILE = {
  firstName:"Sally", lastName:"Johnson", fullName:"Sally Johnson", initials:"SJ",
  username:"sally.johnson", password:"Citizen@2026",
  email:"sally.johnson@gmail.com", phone:"(501) 374-8823",
  dob:"March 14, 1988", ssn:"•••-••-6712",
  address:"2847 Magnolia Creek Rd", city:"Little Rock", state:"AR", zip:"72205",
  country:"United States", memberSince:"February 3, 2019",
  branch:"Citizen Bank – Little Rock Branch", routing:"082900872",
  checkingAcct:"••••••4821", savingsAcct:"••••••9034",
  creditScore:764, memberTier:"Gold Member",
};

const USERS = [
  { username:"sally.johnson", password:"Citizen@2026", name:"Sally Johnson", initials:"SJ" },
  { username:"demo", password:"demo", name:"Demo User", initials:"DU" },
];

const INIT_ACCOUNTS = [
  { id:1, label:"Checking", number:"••••4821", balance:12845.75, color:["#6C35DE","#2D1472"], apy:null },
  { id:2, label:"Savings",  number:"••••9034", balance:37500.00, color:["#4338CA","#1E1B4B"], apy:"4.75%" },
];

const INIT_TXN = [
  { id:1,  name:"Direct Deposit – Arkansas DHS", type:"credit", amount:4500,   date:"Jun 24", cat:"Income",        icon:"💼" },
  { id:2,  name:"Kroger – Little Rock",           type:"debit",  amount:187,    date:"Jun 23", cat:"Groceries",     icon:"🛒" },
  { id:3,  name:"Netflix",                        type:"debit",  amount:22.99,  date:"Jun 22", cat:"Entertainment", icon:"🎬" },
  { id:4,  name:"Zelle from Mike Torres",         type:"credit", amount:250,    date:"Jun 21", cat:"Transfer",      icon:"↩️" },
  { id:5,  name:"Entergy Arkansas Bill",          type:"debit",  amount:134.50, date:"Jun 20", cat:"Utilities",     icon:"⚡" },
  { id:6,  name:"Murphy USA Gas Station",         type:"debit",  amount:68.20,  date:"Jun 19", cat:"Gas",           icon:"⛽" },
  { id:7,  name:"Amazon.com",                     type:"debit",  amount:53.41,  date:"Jun 18", cat:"Shopping",      icon:"📦" },
  { id:8,  name:"Starbucks – Markham St",         type:"debit",  amount:7.85,   date:"Jun 17", cat:"Food & Drink",  icon:"☕" },
  { id:9,  name:"Walmart Supercenter",            type:"debit",  amount:212.30, date:"Jun 16", cat:"Shopping",      icon:"🛍" },
  { id:10, name:"AT&T Wireless",                  type:"debit",  amount:89.99,  date:"Jun 15", cat:"Phone",         icon:"📱" },
];

const SCHEDULED = [
  { name:"Entergy Arkansas", date:"Jun 28", amt:134.50, icon:"⚡", acct:"Checking ••••4821" },
  { name:"AT&T Wireless",    date:"Jul 1",  amt:89.99,  icon:"📱", acct:"Checking ••••4821" },
  { name:"Mortgage – WF",   date:"Jul 3",  amt:1475.00, icon:"🏠", acct:"Checking ••••4821" },
  { name:"Hulu",            date:"Jul 5",  amt:17.99,   icon:"📺", acct:"Checking ••••4821" },
];

const STATEMENTS = [
  { month:"June 2026",     credits:4750,   debits:776.24,  closing:12845.75 },
  { month:"May 2026",      credits:4500,   debits:1124.68, closing:8872.99  },
  { month:"April 2026",    credits:4500,   debits:988.41,  closing:5497.67  },
  { month:"March 2026",    credits:4500,   debits:1231.05, closing:1986.08  },
  { month:"February 2026", credits:4500,   debits:902.17,  closing:-244.87  },
];

const NOTIFS_INIT = [
  { icon:"✅", title:"Transfer Completed", sub:"Your transfer of $500 was processed.", time:"2h ago", read:false },
  { icon:"⚠️", title:"Unusual Sign-in Detected", sub:"New device sign-in from Little Rock, AR.", time:"5h ago", read:false },
  { icon:"📄", title:"Statement Ready", sub:"Your June 2026 statement is available.", time:"1d ago", read:true },
  { icon:"💰", title:"Savings Interest Posted", sub:"$148.43 interest credited to Savings.", time:"2d ago", read:true },
  { icon:"🏦", title:"Direct Deposit Received", sub:"$4,500.00 from Arkansas DHS deposited.", time:"3d ago", read:true },
];

const Badge = ({ children, color }) => (
  <span style={{ background:`${color}22`, color, fontSize:10, fontWeight:700,
    borderRadius:20, padding:"2px 8px", border:`1px solid ${color}55` }}>
    {children}
  </span>
);

const Btn = ({ onClick, children, style={}, disabled=false, variant="primary" }) => (
  <button onClick={onClick} disabled={disabled}
    style={{ background: variant==="outline"
      ? "transparent"
      : `linear-gradient(135deg,${C.purple},#4C1D95)`,
      border: variant==="outline" ? `2px solid ${C.purple}` : "none",
      borderRadius:14, padding:"14px 20px",
      color: variant==="outline" ? C.purple : C.white,
      fontSize:14, fontWeight:700, cursor:disabled?"default":"pointer",
      boxShadow: variant==="outline" ? "none" : `0 4px 18px rgba(108,53,222,0.38)`,
      opacity:disabled?0.7:1, width:"100%", ...style }}>
    {children}
  </button>
);

const Modal = ({ title, onClose, children }) => (
  <div style={{ position:"fixed", inset:0, background:C.overlay,
    display:"flex", alignItems:"flex-end", zIndex:300 }}
    onClick={e => e.target===e.currentTarget && onClose()}>
    <div style={{ width:"100%", maxWidth:430, margin:"0 auto",
      background:C.surface, borderRadius:"24px 24px 0 0",
      padding:"24px 22px 44px", border:`1.5px solid ${C.cardBorder}`,
      maxHeight:"92vh", overflowY:"auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <h3 style={{ margin:0, fontSize:17, fontWeight:700, color:C.textPri }}>{title}</h3>
        <button onClick={onClose}
          style={{ background:C.card, border:`1px solid ${C.cardBorder}`,
            color:C.textPri, borderRadius:8, padding:"4px 10px", cursor:"pointer", fontSize:14 }}>✕</button>
      </div>
      {children}
    </div>
  </div>
);

const SuccessScreen = ({ title, subtitle, onDone }) => (
  <div style={{ textAlign:"center", padding:"24px 0 10px" }}>
    <div style={{ fontSize:70, marginBottom:14 }}>✅</div>
    <h3 style={{ margin:"0 0 8px", fontSize:21, fontWeight:800, color:C.textPri }}>{title}</h3>
    <p style={{ margin:"0 0 28px", color:C.textMut, fontSize:14 }}>{subtitle}</p>
    <Btn onClick={onDone}>Done</Btn>
  </div>
);

const Row = ({ label, value, highlight=false }) => (
  <div style={{ display:"flex", justifyContent:"space-between", padding:"11px 0",
    borderBottom:`1px solid ${C.cardBorder}` }}>
    <span style={{ color:C.textMut, fontSize:13 }}>{label}</span>
    <span style={{ fontWeight:700, fontSize:13, color:highlight?C.purple:C.textPri }}>{value}</span>
  </div>
);

const Field = ({ label, value, onChange, placeholder, type="text", readOnly=false }) => (
  <div style={{ marginBottom:14 }}>
    <label style={{ fontSize:12, color:C.textSec, fontWeight:600, display:"block", marginBottom:6 }}>{label}</label>
    <input value={value} onChange={onChange} placeholder={placeholder} type={type} readOnly={readOnly}
      style={{ width:"100%", background: readOnly?"#e8f5c8":C.card,
        border:`1.5px solid ${C.cardBorder}`, borderRadius:12,
        padding:"12px 14px", color:C.textPri, fontSize:14,
        boxSizing:"border-box", outline:"none",
        cursor: readOnly?"default":"text" }} />
  </div>
);

const Select = ({ label, value, onChange, options }) => (
  <div style={{ marginBottom:14 }}>
    <label style={{ fontSize:12, color:C.textSec, fontWeight:600, display:"block", marginBottom:6 }}>{label}</label>
    <select value={value} onChange={onChange}
      style={{ width:"100%", background:C.card, border:`1.5px solid ${C.cardBorder}`,
        borderRadius:12, padding:"12px 14px", color:C.textPri, fontSize:14, outline:"none" }}>
      {options.map(o => <option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}
    </select>
  </div>
);

// ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser]           = useState(null);
  const [screen, setScreen]       = useState("login"); // "login" | "signup"
  const [loginData, setLoginData] = useState({ username:"", password:"" });
  const [loginErr, setLoginErr]   = useState("");
  const [showPw, setShowPw]       = useState(false);
  const [loading, setLoading]     = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([...USERS]);

  // Signup form
  const [signupData, setSignupData] = useState({
    firstName:"", lastName:"", email:"", phone:"",
    dob:"", address:"", city:"", state:"", zip:"",
    username:"", password:"", confirmPw:"", ssn:""
  });
  const [signupStep, setSignupStep] = useState(1);
  const [signupErr, setSignupErr]   = useState("");
  const [signupOk, setSignupOk]     = useState(false);
  const [showSignupPw, setShowSignupPw] = useState(false);

  const [tab, setTab]             = useState("home");
  const [cardIdx, setCardIdx]     = useState(0);
  const [showBal, setShowBal]     = useState(true);
  const [accounts, setAccounts]   = useState(INIT_ACCOUNTS);
  const [txns, setTxns]           = useState(INIT_TXN);
  const [notifs, setNotifs]       = useState(NOTIFS_INIT);
  const [modal, setModal]         = useState(null);

  // Transfer
  const [tStep,setTStep]=useState(1); const [tData,setTData]=useState({from:"1",to:"",amount:"",memo:""}); const [tOk,setTOk]=useState(false);
  // Zelle
  const [zStep,setZStep]=useState(1); const [zData,setZData]=useState({recipient:"",amount:"",note:""}); const [zOk,setZOk]=useState(false);
  // Bills
  const [bStep,setBStep]=useState(1); const [bData,setBData]=useState({biller:"",acctNum:"",amount:"",date:""}); const [bOk,setBOk]=useState(false);
  // Deposit
  const [dStep,setDStep]=useState(1); const [dData,setDData]=useState({acct:"1",amount:"",desc:""}); const [dOk,setDOk]=useState(false);
  // Profile edit
  const [profile, setProfile]     = useState({ ...USER_PROFILE });
  const [profileEdit, setProfileEdit] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  // Security
  const [secData, setSecData]     = useState({ oldPw:"", newPw:"", confirmPw:"" });
  const [secOk, setSecOk]         = useState(false);
  const [pin, setPin]             = useState("••••");
  const [twoFA, setTwoFA]         = useState(true);
  const [biometric, setBiometric] = useState(true);
  // Alerts toggles
  const [alertPrefs, setAlertPrefs] = useState({
    txnAlerts:true, lowBalance:true, loginAlerts:true, promo:false, statement:true, zelle:true
  });
  // Open account
  const [openStep, setOpenStep]   = useState(1);
  const [openData, setOpenData]   = useState({ type:"", fund:"500" });
  const [openOk, setOpenOk]       = useState(false);
  // Support
  const [supportMsg, setSupportMsg] = useState("");
  const [supportOk, setSupportOk]   = useState(false);
  // Settings
  const [settings, setSettings]   = useState({ language:"English", theme:"Light Lemon", paperless:true, faceId:true });
  // Scheduled – cancel
  const [scheduled, setScheduled] = useState(SCHEDULED);
  // Statement detail
  const [stmtDetail, setStmtDetail] = useState(null);

  const unread = notifs.filter(n=>!n.read).length;

  const closeModal = () => {
    setModal(null);
    setTStep(1);setTOk(false);
    setZStep(1);setZOk(false);
    setBStep(1);setBOk(false);
    setDStep(1);setDOk(false);
    setSecOk(false);setProfileEdit(false);setProfileSaved(false);
    setOpenStep(1);setOpenOk(false);setSupportOk(false);
    setStmtDetail(null);setSecData({oldPw:"",newPw:"",confirmPw:""});
  };

  const handleLogin = () => {
    if(!loginData.username||!loginData.password){setLoginErr("Please enter your username and password.");return;}
    setLoading(true);setLoginErr("");
    setTimeout(()=>{
      const found=registeredUsers.find(u=>u.username===loginData.username.trim().toLowerCase()&&u.password===loginData.password);
      setLoading(false);
      found?setUser(found):setLoginErr("Username or password is incorrect. Try the demo credentials below or click New Click to register.");
    },1200);
  };

  const handleLogout=()=>{setUser(null);setLoginData({username:"",password:""});setLoginErr("");setTab("home");setScreen("login");};

  const handleSignup = () => {
    if(signupStep===1){
      if(!signupData.firstName||!signupData.lastName||!signupData.email||!signupData.phone||!signupData.dob){
        setSignupErr("Please fill in all required fields."); return;
      }
      setSignupErr(""); setSignupStep(2); return;
    }
    if(signupStep===2){
      if(!signupData.address||!signupData.city||!signupData.state||!signupData.zip){
        setSignupErr("Please fill in your address details."); return;
      }
      setSignupErr(""); setSignupStep(3); return;
    }
    if(signupStep===3){
      if(!signupData.username||!signupData.password||!signupData.confirmPw){
        setSignupErr("Please fill in all credential fields."); return;
      }
      if(signupData.password!==signupData.confirmPw){
        setSignupErr("Passwords do not match."); return;
      }
      if(registeredUsers.find(u=>u.username===signupData.username.trim().toLowerCase())){
        setSignupErr("Username already taken. Please choose another."); return;
      }
      const newUser = {
        username: signupData.username.trim().toLowerCase(),
        password: signupData.password,
        name: `${signupData.firstName} ${signupData.lastName}`,
        initials: `${signupData.firstName[0]}${signupData.lastName[0]}`.toUpperCase(),
      };
      setRegisteredUsers(prev=>[...prev, newUser]);
      setSignupErr(""); setSignupOk(true);
      setTimeout(()=>{
        setLoginData({ username: newUser.username, password: newUser.password });
        setScreen("login"); setSignupOk(false); setSignupStep(1);
        setSignupData({firstName:"",lastName:"",email:"",phone:"",dob:"",address:"",city:"",state:"",zip:"",username:"",password:"",confirmPw:"",ssn:""});
      }, 2200);
    }
  };

  const addTxn=(name,type,amount,cat,icon)=>{
    setTxns(prev=>[{id:Date.now(),name,type,amount,date:"Jun 26",cat,icon},...prev]);
  };

  const doTransfer=()=>{
    const amt=parseFloat(tData.amount);
    if(!tData.to||!amt||amt<=0)return;
    setAccounts(prev=>prev.map(a=>{
      if(String(a.id)===tData.from)return{...a,balance:a.balance-amt};
      if(String(a.id)===tData.to)return{...a,balance:a.balance+amt};
      return a;
    }));
    const toAcct=accounts.find(a=>String(a.id)===tData.to);
    addTxn(`Transfer to ${toAcct?.label}`,"debit",amt,"Transfer","⇄");
    setTOk(true);
  };

  const doZelle=()=>{
    const amt=parseFloat(zData.amount);
    if(!zData.recipient||!amt||amt<=0)return;
    setAccounts(prev=>prev.map(a=>a.id===1?{...a,balance:a.balance-amt}:a));
    addTxn(`Zelle® to ${zData.recipient}`,"debit",amt,"Zelle","⚡");
    setZOk(true);
  };

  const doBill=()=>{
    const amt=parseFloat(bData.amount);
    if(!bData.biller||!amt||amt<=0)return;
    setAccounts(prev=>prev.map(a=>a.id===1?{...a,balance:a.balance-amt}:a));
    addTxn(`Bill: ${bData.biller}`,"debit",amt,"Bills","📄");
    setBOk(true);
  };

  const doDeposit=()=>{
    const amt=parseFloat(dData.amount);
    if(!amt||amt<=0)return;
    setAccounts(prev=>prev.map(a=>String(a.id)===dData.acct?{...a,balance:a.balance+amt}:a));
    addTxn(`Mobile Deposit${dData.desc?": "+dData.desc:""}`,"credit",amt,"Deposit","📷");
    setDOk(true);
  };

  const doSaveProfile=()=>{setProfileSaved(true);setProfileEdit(false);};

  const doChangePassword=()=>{
    if(!secData.oldPw||!secData.newPw||secData.newPw!==secData.confirmPw)return;
    setSecOk(true);
  };

  const doOpenAccount=()=>{
    const amt=parseFloat(openData.fund)||0;
    const label=openData.type==="checking"?"Checking 2":openData.type==="savings"?"Savings 2":"CD Account";
    setAccounts(prev=>[...prev,{id:Date.now(),label,number:"••••"+Math.floor(1000+Math.random()*9000),balance:amt,color:["#0F766E","#134E4A"],apy:openData.type==="cd"?"5.10%":openData.type==="savings"?"4.75%":null}]);
    if(amt>0)setAccounts(prev=>prev.map(a=>a.id===1?{...a,balance:a.balance-amt}:a));
    setOpenOk(true);
  };

  const doSupport=()=>{if(supportMsg.trim())setSupportOk(true);};

  const acct=accounts[Math.min(cardIdx,accounts.length-1)];

  // ── AUTH SCREENS ───────────────────────────────────────────────
  if(!user) {
    const Logo = () => (
      <div style={{textAlign:"center",marginBottom:32}}>
        <div style={{width:72,height:72,borderRadius:22,background:`linear-gradient(145deg,#7C3AED,#1E0A4E)`,
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,margin:"0 auto 16px",
          boxShadow:`0 12px 40px rgba(108,53,222,0.5),0 2px 8px rgba(0,0,0,0.2)`}}>🏛</div>
        <h1 style={{margin:"0 0 4px",fontSize:28,fontWeight:900,letterSpacing:-0.5,color:C.textPri}}>Citizen Bank</h1>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:6}}>
          <span style={{fontSize:11,color:C.textMut,fontWeight:500}}>🔒 Member FDIC</span>
          <span style={{color:C.cardBorder}}>·</span>
          <span style={{fontSize:11,color:C.textMut,fontWeight:500}}>Equal Housing Lender</span>
        </div>
      </div>
    );

    // ── SIGNUP SUCCESS ──
    if(signupOk) return (
      <div style={{background:`linear-gradient(160deg,#F4FFDD 0%,#E0F5A0 100%)`,minHeight:"100vh",
        display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
        fontFamily:"'Inter','Segoe UI',sans-serif",padding:24}}>
        <div style={{textAlign:"center",maxWidth:340,background:C.surface,borderRadius:28,
          padding:"40px 32px",border:`1.5px solid ${C.cardBorder}`,boxShadow:"0 20px 60px rgba(0,0,0,0.12)"}}>
          <div style={{width:80,height:80,borderRadius:"50%",background:"linear-gradient(135deg,#16A34A,#14532D)",
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,margin:"0 auto 20px",
            boxShadow:"0 8px 24px rgba(22,163,74,0.35)"}}>✅</div>
          <h2 style={{margin:"0 0 8px",fontSize:22,fontWeight:900,color:C.textPri}}>Account Created!</h2>
          <p style={{margin:"0 0 4px",fontSize:16,color:C.purple,fontWeight:700}}>{signupData.firstName} {signupData.lastName}</p>
          <p style={{margin:"0 0 24px",fontSize:13,color:C.textMut}}>Welcome to Citizen Bank. Signing you in now…</p>
          <div style={{background:C.card,borderRadius:14,padding:"14px 18px",border:`1.5px solid ${C.cardBorder}`,textAlign:"left"}}>
            <p style={{margin:"0 0 4px",fontSize:11,color:C.textMut,fontWeight:700,textTransform:"uppercase",letterSpacing:0.8}}>Your Login</p>
            <p style={{margin:0,fontSize:13,fontWeight:700,color:C.textPri}}>@{signupData.username}</p>
          </div>
        </div>
      </div>
    );

    // ── SIGNUP SCREEN ──
    if(screen==="signup") return (
      <div style={{background:`linear-gradient(160deg,#F4FFDD 0%,#E8F5B0 100%)`,minHeight:"100vh",
        display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",
        fontFamily:"'Inter','Segoe UI',sans-serif",color:C.textPri,padding:"36px 20px 50px",overflowY:"auto"}}>
        <Logo/>

        {/* Step progress bar */}
        <div style={{width:"100%",maxWidth:380,marginBottom:20}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            {["Personal Details","Address","Credentials"].map((label,i)=>(
              <div key={label} style={{textAlign:"center",flex:1}}>
                <div style={{width:32,height:32,borderRadius:"50%",margin:"0 auto 4px",
                  background:signupStep>i+1?"#16A34A":signupStep===i+1?C.purple:C.card,
                  border:`2px solid ${signupStep>i+1?"#16A34A":signupStep===i+1?C.purple:C.cardBorder}`,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:12,fontWeight:800,color:signupStep>=i+1?C.white:C.textMut,
                  boxShadow:signupStep===i+1?`0 4px 12px rgba(108,53,222,0.4)`:"none"}}>
                  {signupStep>i+1?"✓":i+1}
                </div>
                <p style={{margin:0,fontSize:9,fontWeight:700,
                  color:signupStep===i+1?C.purple:signupStep>i+1?"#16A34A":C.textMut,
                  textTransform:"uppercase",letterSpacing:0.5}}>{label}</p>
              </div>
            ))}
            {/* connector lines */}
          </div>
          <div style={{position:"relative",height:3,background:C.cardBorder,borderRadius:2,margin:"0 20px"}}>
            <div style={{position:"absolute",left:0,top:0,height:"100%",borderRadius:2,
              background:`linear-gradient(90deg,${C.purple},${C.purpleMid})`,
              width:`${((signupStep-1)/2)*100}%`,transition:"width 0.4s ease"}}/>
          </div>
        </div>

        <div style={{width:"100%",maxWidth:380,background:C.surface,borderRadius:24,
          padding:"28px 24px",border:`1.5px solid ${C.cardBorder}`,
          boxShadow:"0 20px 60px rgba(0,0,0,0.12)"}}>
          <h2 style={{margin:"0 0 2px",fontSize:19,fontWeight:800}}>
            {signupStep===1?"Tell us about you":signupStep===2?"Your home address":"Secure your account"}
          </h2>
          <p style={{margin:"0 0 22px",fontSize:13,color:C.textMut}}>
            {signupStep===1?"Step 1 of 3 — Personal information":
             signupStep===2?"Step 2 of 3 — Residential address":
             "Step 3 of 3 — Create your login credentials"}
          </p>

          {signupErr&&(
            <div style={{background:"#FEF2F2",border:"1.5px solid #FECACA",borderRadius:12,
              padding:"12px 16px",marginBottom:18,fontSize:13,color:C.red,display:"flex",gap:8,alignItems:"center"}}>
              <span style={{fontSize:16}}>⚠</span> {signupErr}
            </div>
          )}

          {signupStep===1&&(<>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <Field label="First Name *" value={signupData.firstName}
                onChange={e=>setSignupData({...signupData,firstName:e.target.value})} placeholder="First"/>
              <Field label="Last Name *" value={signupData.lastName}
                onChange={e=>setSignupData({...signupData,lastName:e.target.value})} placeholder="Last"/>
            </div>
            <Field label="Email Address *" value={signupData.email}
              onChange={e=>setSignupData({...signupData,email:e.target.value})} placeholder="you@email.com" type="email"/>
            <Field label="Phone Number *" value={signupData.phone}
              onChange={e=>setSignupData({...signupData,phone:e.target.value})} placeholder="(555) 000-0000"/>
            <Field label="Date of Birth *" value={signupData.dob}
              onChange={e=>setSignupData({...signupData,dob:e.target.value})} placeholder="MM/DD/YYYY"/>
            <Field label="SSN — Last 4 digits (optional)" value={signupData.ssn}
              onChange={e=>setSignupData({...signupData,ssn:e.target.value})} placeholder="••••"/>
          </>)}

          {signupStep===2&&(<>
            <Field label="Street Address *" value={signupData.address}
              onChange={e=>setSignupData({...signupData,address:e.target.value})} placeholder="123 Main Street"/>
            <Field label="City *" value={signupData.city}
              onChange={e=>setSignupData({...signupData,city:e.target.value})} placeholder="City"/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <Field label="State *" value={signupData.state}
                onChange={e=>setSignupData({...signupData,state:e.target.value})} placeholder="AR"/>
              <Field label="ZIP Code *" value={signupData.zip}
                onChange={e=>setSignupData({...signupData,zip:e.target.value})} placeholder="72201"/>
            </div>
            <div style={{background:"#EFF6FF",border:"1.5px solid #BFDBFE",borderRadius:12,
              padding:"12px 16px",marginBottom:4,display:"flex",gap:10,alignItems:"flex-start"}}>
              <span style={{fontSize:16,flexShrink:0}}>🔒</span>
              <p style={{margin:0,fontSize:12,color:"#1E40AF",lineHeight:1.5}}>
                Your address is used solely for identity verification and is protected by 256-bit encryption.
              </p>
            </div>
          </>)}

          {signupStep===3&&(<>
            <Field label="Choose a Username *" value={signupData.username}
              onChange={e=>setSignupData({...signupData,username:e.target.value})} placeholder="e.g. john.doe"/>
            <div style={{marginBottom:14}}>
              <label style={{fontSize:12,color:C.textSec,fontWeight:600,display:"block",marginBottom:6}}>Password *</label>
              <div style={{position:"relative"}}>
                <input type={showSignupPw?"text":"password"} value={signupData.password}
                  onChange={e=>setSignupData({...signupData,password:e.target.value})}
                  placeholder="Minimum 8 characters"
                  style={{width:"100%",background:C.card,border:`1.5px solid ${C.cardBorder}`,borderRadius:12,
                    padding:"12px 44px 12px 14px",color:C.textPri,fontSize:14,boxSizing:"border-box",outline:"none"}}/>
                <button onClick={()=>setShowSignupPw(!showSignupPw)}
                  style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",
                    background:"none",border:"none",color:C.textSec,cursor:"pointer",fontSize:16}}>
                  {showSignupPw?"🙈":"👁"}
                </button>
              </div>
            </div>
            <Field label="Confirm Password *" value={signupData.confirmPw}
              onChange={e=>setSignupData({...signupData,confirmPw:e.target.value})} placeholder="Repeat password" type="password"/>
            {signupData.password&&signupData.confirmPw&&signupData.password!==signupData.confirmPw&&(
              <p style={{color:C.red,fontSize:12,margin:"-8px 0 14px",fontWeight:600}}>⚠ Passwords do not match</p>
            )}
            <div style={{background:"#F0FDF4",border:"1.5px solid #86EFAC",borderRadius:12,
              padding:"12px 16px",display:"flex",gap:10,alignItems:"flex-start"}}>
              <span style={{fontSize:16,flexShrink:0}}>✅</span>
              <p style={{margin:0,fontSize:12,color:"#166534",lineHeight:1.5}}>
                By creating an account you agree to Citizen Bank's <strong>Terms of Service</strong> and <strong>Privacy Policy</strong>.
              </p>
            </div>
          </>)}

          <div style={{display:"flex",gap:10,marginTop:22}}>
            {signupStep>1&&(
              <button onClick={()=>{setSignupStep(s=>s-1);setSignupErr("");}}
                style={{flex:1,background:"transparent",border:`2px solid ${C.cardBorder}`,
                  borderRadius:14,padding:"14px",cursor:"pointer",fontWeight:700,
                  color:C.textSec,fontSize:14}}>← Back</button>
            )}
            <button onClick={handleSignup}
              style={{flex:2,background:`linear-gradient(135deg,${C.purple},#4C1D95)`,
                border:"none",borderRadius:14,padding:"14px 20px",color:C.white,
                fontSize:14,fontWeight:800,cursor:"pointer",
                boxShadow:`0 4px 18px rgba(108,53,222,0.4)`}}>
              {signupStep<3?"Continue →":"Create My Account"}
            </button>
          </div>
        </div>

        <div style={{marginTop:22,textAlign:"center"}}>
          <span style={{fontSize:13,color:C.textMut}}>Already a member? </span>
          <span onClick={()=>{setScreen("login");setSignupErr("");setSignupStep(1);}}
            style={{fontSize:13,color:C.purple,fontWeight:800,cursor:"pointer",
              borderBottom:`1.5px solid ${C.purple}`,paddingBottom:1}}>Sign In</span>
        </div>
        <p style={{marginTop:16,fontSize:11,color:C.textMut,textAlign:"center"}}>
          🔒 256-bit SSL · FDIC Insured · Equal Housing Lender
        </p>
      </div>
    );

    // ── LOGIN SCREEN ──
    return (
    <div style={{background:C.bg,minHeight:"100vh",display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",fontFamily:"'Inter','Segoe UI',sans-serif",
      color:C.textPri,padding:24}}>
      <Logo/>
      <div style={{width:"100%",maxWidth:380,background:C.surface,borderRadius:24,
        padding:"30px 26px",border:`1.5px solid ${C.cardBorder}`,boxShadow:"0 24px 60px rgba(0,0,0,0.18)"}}>
        <h2 style={{margin:"0 0 4px",fontSize:20,fontWeight:700}}>Sign in</h2>
        <p style={{margin:"0 0 20px",fontSize:13,color:C.textSec}}>Access your accounts securely</p>
        <Field label="Username" value={loginData.username}
          onChange={e=>setLoginData({...loginData,username:e.target.value})} placeholder="Enter username" />
        <div style={{position:"relative",marginBottom:8}}>
          <label style={{fontSize:12,color:C.textSec,fontWeight:600,display:"block",marginBottom:6}}>Password</label>
          <input type={showPw?"text":"password"} value={loginData.password}
            onChange={e=>setLoginData({...loginData,password:e.target.value})}
            onKeyDown={e=>e.key==="Enter"&&handleLogin()} placeholder="Enter password"
            style={{width:"100%",background:C.card,border:`1.5px solid ${C.cardBorder}`,borderRadius:12,
              padding:"12px 44px 12px 14px",color:C.textPri,fontSize:14,boxSizing:"border-box",outline:"none"}}/>
          <button onClick={()=>setShowPw(!showPw)}
            style={{position:"absolute",right:12,bottom:12,background:"none",border:"none",
              color:C.textSec,cursor:"pointer",fontSize:16}}>{showPw?"🙈":"👁"}</button>
        </div>
        <div style={{textAlign:"right",marginBottom:16}}>
          <span style={{fontSize:12,color:C.purple,cursor:"pointer",fontWeight:600}}>Forgot credentials?</span>
        </div>
        {loginErr&&<div style={{background:"#FEE2E2",border:"1px solid #FECACA",borderRadius:10,
          padding:"10px 14px",marginBottom:14,fontSize:13,color:C.red}}>⚠ {loginErr}</div>}
        <Btn onClick={handleLogin} disabled={loading}>{loading?"Signing in…":"Sign In →"}</Btn>

        {/* NEW CLICK signup button */}
        <div style={{display:"flex",alignItems:"center",gap:10,margin:"16px 0"}}>
          <div style={{flex:1,height:1,background:C.cardBorder}}/>
          <span style={{fontSize:12,color:C.textMut,fontWeight:600}}>OR</span>
          <div style={{flex:1,height:1,background:C.cardBorder}}/>
        </div>
        <button onClick={()=>{setScreen("signup");setSignupStep(1);setSignupErr("");}}
          style={{width:"100%",background:`linear-gradient(135deg,#F59E0B,#D97706)`,
            border:"none",borderRadius:14,padding:"14px 20px",color:C.white,
            fontSize:15,fontWeight:800,cursor:"pointer",
            boxShadow:"0 4px 18px rgba(245,158,11,0.45)",letterSpacing:0.5}}>
          ✨ New Click — Open an Account
        </button>
        <p style={{textAlign:"center",margin:"10px 0 0",fontSize:11,color:C.textMut}}>
          Join thousands of Citizen Bank members today
        </p>

        <div style={{marginTop:18,background:C.card,borderRadius:12,padding:"12px 14px",border:`1px solid ${C.cardBorder}`}}>
          <p style={{margin:"0 0 8px",fontSize:11,color:C.textMut,fontWeight:700,textTransform:"uppercase",letterSpacing:0.8}}>Demo — tap to fill</p>
          {USERS.map((u,i)=>(
            <div key={u.username} onClick={()=>setLoginData({username:u.username,password:u.password})}
              style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                padding:"6px 0",borderBottom:i<USERS.length-1?`1px solid ${C.cardBorder}`:"none",cursor:"pointer"}}>
              <div>
                <span style={{fontSize:12,fontWeight:600}}>{u.username}</span>
                <span style={{fontSize:11,color:C.textMut,marginLeft:8}}>{u.password}</span>
              </div>
              <span style={{fontSize:11,color:C.purple,fontWeight:700}}>Use →</span>
            </div>
          ))}
        </div>
      </div>
      <p style={{marginTop:16,fontSize:11,color:C.textMut}}>🔒 256-bit SSL Encryption · FDIC Insured</p>
    </div>
    );
  } // end !user

  // ── MAIN APP ───────────────────────────────────────────────────
  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:"'Inter','Segoe UI',sans-serif",
      color:C.textPri,maxWidth:430,margin:"0 auto",position:"relative"}}>

      {/* Header */}
      <div style={{padding:"16px 20px 10px",display:"flex",alignItems:"center",
        justifyContent:"space-between",borderBottom:`1px solid ${C.cardBorder}`,
        background:C.surface,position:"sticky",top:0,zIndex:10}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:36,height:36,borderRadius:10,background:`linear-gradient(135deg,${C.purple},#2D1472)`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🏛</div>
          <div>
            <p style={{margin:0,fontSize:10,color:C.textMut,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>Citizen Bank</p>
            <p style={{margin:0,fontSize:13,fontWeight:700}}>Hi, {profile.firstName} 👋</p>
          </div>
        </div>
        <div style={{display:"flex",gap:10}}>
          <div style={{position:"relative",cursor:"pointer"}} onClick={()=>setModal("notif")}>
            <div style={{width:36,height:36,borderRadius:10,background:C.card,
              border:`1.5px solid ${C.cardBorder}`,display:"flex",alignItems:"center",justifyContent:"center"}}>🔔</div>
            {unread>0&&<div style={{position:"absolute",top:-3,right:-3,background:C.purple,borderRadius:"50%",
              width:16,height:16,fontSize:9,display:"flex",alignItems:"center",justifyContent:"center",
              color:C.white,fontWeight:700}}>{unread}</div>}
          </div>
          <div onClick={()=>setTab("profile")}
            style={{width:36,height:36,borderRadius:10,cursor:"pointer",
              background:`linear-gradient(135deg,${C.purple},#2D1472)`,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:12,fontWeight:800,color:C.white}}>{profile.initials}</div>
        </div>
      </div>

      {/* Body */}
      <div style={{overflowY:"auto",height:"calc(100vh - 126px)",paddingBottom:16}}>

        {/* ══ HOME ══ */}
        {tab==="home"&&(<>
          <div style={{padding:"16px 20px 0"}}>
            {/* Account selector tabs */}
            <div style={{display:"flex",gap:8,marginBottom:14,overflowX:"auto"}}>
              {accounts.map((a,i)=>(
                <button key={a.id} onClick={()=>setCardIdx(i)}
                  style={{flexShrink:0,minWidth:140,background:i===cardIdx?`linear-gradient(135deg,${a.color[0]},${a.color[1]})`:C.card,
                    border:i===cardIdx?"none":`1.5px solid ${C.cardBorder}`,borderRadius:14,
                    padding:"12px 10px",color:i===cardIdx?C.white:C.textPri,cursor:"pointer",textAlign:"left"}}>
                  <p style={{margin:"0 0 2px",fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:0.8,
                    color:i===cardIdx?"rgba(255,255,255,0.7)":C.textMut}}>{a.label}</p>
                  <p style={{margin:0,fontSize:15,fontWeight:800}}>{showBal?fmt(a.balance):"••••••"}</p>
                  <p style={{margin:"2px 0 0",fontSize:10,color:i===cardIdx?"rgba(255,255,255,0.55)":C.textMut}}>{a.number}</p>
                </button>
              ))}
            </div>
            {/* Big balance card */}
            <div style={{background:`linear-gradient(135deg,${acct.color[0]},${acct.color[1]})`,
              borderRadius:20,padding:"22px 22px 18px",boxShadow:`0 8px 28px rgba(108,53,222,0.35)`,
              position:"relative",overflow:"hidden",marginBottom:2}}>
              <div style={{position:"absolute",right:-18,top:-18,width:120,height:120,
                borderRadius:"50%",background:"rgba(255,255,255,0.05)"}}/>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <p style={{margin:"0 0 4px",fontSize:11,color:"rgba(255,255,255,0.65)",letterSpacing:1,textTransform:"uppercase"}}>Available Balance</p>
                  <p style={{margin:0,fontSize:28,fontWeight:800,color:C.white}}>{showBal?fmt(acct.balance):"••••••••"}</p>
                  <p style={{margin:"6px 0 0",fontSize:11,fontFamily:"monospace",letterSpacing:2,color:"rgba(255,255,255,0.55)"}}>{acct.number}</p>
                  {acct.apy&&<p style={{margin:"4px 0 0",fontSize:11,color:"rgba(255,255,255,0.8)",fontWeight:700}}>APY {acct.apy}</p>}
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8,alignItems:"flex-end"}}>
                  <button onClick={()=>setShowBal(!showBal)}
                    style={{background:"rgba(255,255,255,0.18)",border:"none",borderRadius:8,
                      padding:"6px 10px",color:C.white,cursor:"pointer",fontSize:12}}>{showBal?"Hide":"Show"}</button>
                  <Badge color="#FDE68A">FDIC Insured</Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Quick actions */}
          <div style={{padding:"16px 20px 0"}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
              {[
                {label:"Transfer",icon:"⇄",action:()=>setModal("transfer")},
                {label:"Pay Bills",icon:"📄",action:()=>setModal("paybills")},
                {label:"Zelle®",icon:"⚡",action:()=>setModal("zelle")},
                {label:"Deposit",icon:"📷",action:()=>setModal("deposit")},
              ].map(q=>(
                <div key={q.label} onClick={q.action}
                  style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,cursor:"pointer"}}>
                  <div style={{width:52,height:52,borderRadius:16,background:C.card,
                    border:`1.5px solid ${C.cardBorder}`,display:"flex",alignItems:"center",
                    justifyContent:"center",fontSize:20}}>{q.icon}</div>
                  <span style={{fontSize:10,color:C.textSec,fontWeight:700}}>{q.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div style={{padding:"14px 20px 0",display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[
              {label:"Income",val:txns.filter(t=>t.type==="credit").reduce((s,t)=>s+t.amount,0),color:C.green,icon:"↑"},
              {label:"Spending",val:txns.filter(t=>t.type==="debit").reduce((s,t)=>s+t.amount,0),color:C.red,icon:"↓"},
            ].map(s=>(
              <div key={s.label} style={{background:C.card,borderRadius:16,padding:14,border:`1.5px solid ${C.cardBorder}`}}>
                <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:6}}>
                  <div style={{width:22,height:22,borderRadius:7,background:`${s.color}22`,
                    display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:s.color,fontWeight:800}}>{s.icon}</div>
                  <span style={{fontSize:11,color:C.textMut,fontWeight:700}}>{s.label}</span>
                </div>
                <p style={{margin:0,fontSize:16,fontWeight:800,color:s.color}}>{fmt(s.val)}</p>
                <p style={{margin:"2px 0 0",fontSize:10,color:C.textMut}}>All time</p>
              </div>
            ))}
          </div>

          {/* Credit Score Banner */}
          <div style={{margin:"14px 20px 0",background:`linear-gradient(135deg,#14532D,#166534)`,
            borderRadius:16,padding:"14px 16px",display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:52,height:52,borderRadius:"50%",background:"rgba(255,255,255,0.12)",
              display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              <p style={{margin:0,fontSize:18,fontWeight:900,color:C.white}}>{profile.creditScore}</p>
            </div>
            <div>
              <p style={{margin:0,fontSize:13,fontWeight:700,color:C.white}}>Credit Score — Very Good</p>
              <p style={{margin:"2px 0 0",fontSize:11,color:"rgba(255,255,255,0.7)"}}>Updated Jun 2026 · Next update in 18 days</p>
            </div>
            <span style={{marginLeft:"auto",color:"rgba(255,255,255,0.6)",fontSize:18}}>›</span>
          </div>

          {/* Transactions */}
          <div style={{padding:"16px 20px 0"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <h3 style={{margin:0,fontSize:15,fontWeight:700}}>Recent Activity</h3>
              <span onClick={()=>setModal("payhist")} style={{fontSize:12,color:C.purple,cursor:"pointer",fontWeight:700}}>View all</span>
            </div>
            {txns.slice(0,6).map(tx=>(
              <div key={tx.id} style={{display:"flex",alignItems:"center",gap:12,background:C.card,
                borderRadius:14,padding:"12px 14px",marginBottom:8,border:`1.5px solid ${C.cardBorder}`}}>
                <div style={{width:40,height:40,borderRadius:12,background:C.surface,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{tx.icon}</div>
                <div style={{flex:1,minWidth:0}}>
                  <p style={{margin:0,fontWeight:600,fontSize:13,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{tx.name}</p>
                  <p style={{margin:"2px 0 0",fontSize:11,color:C.textMut}}>{tx.cat} · {tx.date}</p>
                </div>
                <p style={{margin:0,fontWeight:700,fontSize:13,whiteSpace:"nowrap",
                  color:tx.type==="credit"?C.green:C.textPri}}>{tx.type==="credit"?"+":"-"}{fmt(tx.amount)}</p>
              </div>
            ))}
          </div>
        </>)}

        {/* ══ ACCOUNTS ══ */}
        {tab==="cards"&&(
          <div style={{padding:"16px 20px"}}>
            <h3 style={{margin:"0 0 14px",fontSize:17,fontWeight:700}}>My Accounts</h3>
            {accounts.map((a)=>(
              <div key={a.id} style={{background:`linear-gradient(135deg,${a.color[0]},${a.color[1]})`,
                borderRadius:20,padding:"20px 20px 16px",marginBottom:14,
                boxShadow:`0 8px 26px rgba(108,53,222,0.25)`}}>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <div>
                    <p style={{margin:"0 0 3px",fontSize:11,color:"rgba(255,255,255,0.65)",
                      letterSpacing:1,textTransform:"uppercase",fontWeight:700}}>{a.label} Account</p>
                    <p style={{margin:0,fontSize:22,fontWeight:800,color:C.white}}>{showBal?fmt(a.balance):"••••••"}</p>
                    {a.apy&&<p style={{margin:"3px 0 0",fontSize:11,color:"rgba(255,255,255,0.75)",fontWeight:700}}>APY {a.apy}</p>}
                  </div>
                  <Badge color="#FDE68A">FDIC</Badge>
                </div>
                <p style={{margin:"14px 0 0",fontFamily:"monospace",letterSpacing:2,color:"rgba(255,255,255,0.65)",fontSize:12}}>{a.number}</p>
                <div style={{display:"flex",gap:8,marginTop:12}}>
                  {[
                    {label:"Statements",action:()=>setModal("statements")},
                    {label:"Alerts",action:()=>setModal("alerts")},
                    {label:"Details",action:()=>setModal("details")},
                  ].map(btn=>(
                    <div key={btn.label} onClick={btn.action}
                      style={{flex:1,textAlign:"center",background:"rgba(255,255,255,0.15)",
                        borderRadius:10,padding:"8px 4px",cursor:"pointer",fontSize:11,fontWeight:700,color:C.white}}>
                      {btn.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div onClick={()=>setModal("openacct")}
              style={{background:C.card,border:`2px dashed ${C.cardBorder}`,borderRadius:20,
                padding:22,textAlign:"center",cursor:"pointer"}}>
              <div style={{fontSize:26,marginBottom:6}}>＋</div>
              <p style={{margin:0,color:C.purple,fontWeight:700}}>Open a New Account</p>
              <p style={{margin:"4px 0 0",fontSize:12,color:C.textMut}}>Checking, Savings, CD & more</p>
            </div>
          </div>
        )}

        {/* ══ PAY ══ */}
        {tab==="pay"&&(
          <div style={{padding:"16px 20px"}}>
            <h3 style={{margin:"0 0 14px",fontSize:17,fontWeight:700}}>Payments & Transfers</h3>
            {[
              {icon:"⚡",title:"Zelle®",sub:"Send & receive money instantly",action:()=>setModal("zelle"),badge:"Instant"},
              {icon:"⇄",title:"Transfer Funds",sub:"Between your accounts",action:()=>setModal("transfer"),badge:null},
              {icon:"📄",title:"Pay Bills",sub:"Utilities, loans & more",action:()=>setModal("paybills"),badge:null},
              {icon:"📅",title:"Scheduled Payments",sub:`${scheduled.length} upcoming payments`,action:()=>setModal("schedpay"),badge:`${scheduled.length} Upcoming`},
              {icon:"📋",title:"Payment History",sub:"All transactions",action:()=>setModal("payhist"),badge:null},
              {icon:"💳",title:"Wire Transfer",sub:"Domestic & international",action:()=>setModal("wire"),badge:null},
            ].map(item=>(
              <div key={item.title} onClick={item.action}
                style={{display:"flex",alignItems:"center",gap:14,background:C.card,
                  borderRadius:14,padding:15,marginBottom:10,border:`1.5px solid ${C.cardBorder}`,cursor:"pointer"}}>
                <div style={{width:44,height:44,borderRadius:14,background:C.surface,
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{item.icon}</div>
                <div style={{flex:1}}>
                  <p style={{margin:0,fontWeight:700,fontSize:14}}>{item.title}</p>
                  <p style={{margin:"2px 0 0",fontSize:12,color:C.textMut}}>{item.sub}</p>
                </div>
                {item.badge?<Badge color={C.purple}>{item.badge}</Badge>:<span style={{color:C.textMut}}>›</span>}
              </div>
            ))}
          </div>
        )}

        {/* ══ PROFILE ══ */}
        {tab==="profile"&&(
          <div style={{padding:"16px 20px"}}>
            <div style={{textAlign:"center",marginBottom:20}}>
              <div style={{width:72,height:72,borderRadius:"50%",
                background:`linear-gradient(135deg,${C.purple},#2D1472)`,
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:24,fontWeight:800,color:C.white,margin:"0 auto 10px",
                boxShadow:`0 6px 22px rgba(108,53,222,0.38)`}}>{profile.initials}</div>
              <h3 style={{margin:0,fontSize:18,fontWeight:800}}>{profile.fullName}</h3>
              <p style={{margin:"3px 0 5px",fontSize:13,color:C.textMut}}>{profile.email}</p>
              <Badge color={C.gold}>★ {profile.memberTier}</Badge>
            </div>
            {[
              {icon:"👤",label:"Personal Information",action:()=>setModal("personal")},
              {icon:"🔔",label:"Alerts & Notifications",action:()=>setModal("alerts")},
              {icon:"🔒",label:"Security & Privacy",action:()=>setModal("security")},
              {icon:"📄",label:"Statements & Documents",action:()=>setModal("statements")},
              {icon:"🏦",label:"Account Details",action:()=>setModal("details")},
              {icon:"📞",label:"Contact Support",action:()=>setModal("support")},
              {icon:"⚙️",label:"App Settings",action:()=>setModal("settings")},
            ].map(item=>(
              <div key={item.label} onClick={item.action}
                style={{display:"flex",alignItems:"center",gap:14,background:C.card,
                  borderRadius:14,padding:"14px 16px",marginBottom:10,
                  border:`1.5px solid ${C.cardBorder}`,cursor:"pointer"}}>
                <span style={{fontSize:20}}>{item.icon}</span>
                <span style={{flex:1,fontWeight:600,fontSize:14}}>{item.label}</span>
                <span style={{color:C.textMut}}>›</span>
              </div>
            ))}
            <div onClick={handleLogout}
              style={{display:"flex",alignItems:"center",gap:14,background:"#FEF2F2",
                borderRadius:14,padding:"14px 16px",border:`1.5px solid #FECACA`,cursor:"pointer",marginTop:4}}>
              <span style={{fontSize:20}}>🚪</span>
              <span style={{flex:1,fontWeight:700,fontSize:14,color:C.red}}>Sign Out</span>
            </div>
            <p style={{textAlign:"center",fontSize:10,color:C.textMut,marginTop:18}}>
              Citizen Bank · Member FDIC · Equal Housing Lender<br/>
              © 2026 Citizen Bank, N.A. All rights reserved.
            </p>
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",
        width:"100%",maxWidth:430,background:C.surface,
        borderTop:`1.5px solid ${C.cardBorder}`,padding:"10px 0 18px",
        display:"flex",justifyContent:"space-around"}}>
        {[
          {id:"home",icon:"⊞",label:"Home"},
          {id:"cards",icon:"◫",label:"Accounts"},
          {id:"pay",icon:"⇄",label:"Pay"},
          {id:"profile",icon:"◉",label:"Profile"},
        ].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)}
            style={{background:"none",border:"none",cursor:"pointer",
              display:"flex",flexDirection:"column",alignItems:"center",
              gap:3,padding:"0 14px",color:tab===t.id?C.purple:C.textMut}}>
            <span style={{fontSize:22,filter:tab===t.id?`drop-shadow(0 0 5px ${C.purple})`:"none"}}>{t.icon}</span>
            <span style={{fontSize:10,fontWeight:700}}>{t.label}</span>
          </button>
        ))}
      </div>

      {/* ══════════════ MODALS ══════════════ */}

      {/* TRANSFER */}
      {modal==="transfer"&&(
        <Modal title={tOk?"Transfer Complete!":tStep===1?"Transfer Funds":"Confirm Transfer"} onClose={closeModal}>
          {tOk?<SuccessScreen title="Transfer Successful! 🎉"
            subtitle={`${fmt(parseFloat(tData.amount)||0)} transferred successfully between your accounts.`}
            onDone={closeModal}/>
          :tStep===1?(<>
            <Select label="From Account" value={tData.from} onChange={e=>setTData({...tData,from:e.target.value})}
              options={accounts.map(a=>({value:String(a.id),label:`${a.label} ${a.number} — ${fmt(a.balance)}`}))}/>
            <Select label="To Account" value={tData.to} onChange={e=>setTData({...tData,to:e.target.value})}
              options={[{value:"",label:"Select account…"},...accounts.filter(a=>String(a.id)!==tData.from).map(a=>({value:String(a.id),label:`${a.label} ${a.number}`}))]}/>
            <Field label="Amount (USD)" value={tData.amount} onChange={e=>setTData({...tData,amount:e.target.value})} placeholder="0.00" type="number"/>
            <Field label="Memo (optional)" value={tData.memo} onChange={e=>setTData({...tData,memo:e.target.value})} placeholder="What's this for?"/>
            <Btn onClick={()=>{if(tData.to&&tData.amount)setTStep(2);}}>Continue →</Btn>
          </>):(<>
            <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
              <Row label="From" value={accounts.find(a=>String(a.id)===tData.from)?.label+" "+accounts.find(a=>String(a.id)===tData.from)?.number}/>
              <Row label="To" value={accounts.find(a=>String(a.id)===tData.to)?.label+" "+accounts.find(a=>String(a.id)===tData.to)?.number}/>
              <Row label="Amount" value={fmt(parseFloat(tData.amount)||0)} highlight/>
              <Row label="Memo" value={tData.memo||"—"}/>
              <Row label="Date" value="Jun 26, 2026"/>
              <Row label="Processing" value="Instant"/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setTStep(1)}
                style={{flex:1,background:C.card,border:`1.5px solid ${C.cardBorder}`,
                  borderRadius:14,padding:14,cursor:"pointer",fontWeight:700,color:C.textPri}}>← Back</button>
              <div style={{flex:2}}><Btn onClick={doTransfer}>Confirm Transfer ✓</Btn></div>
            </div>
          </>)}
        </Modal>
      )}

      {/* ZELLE */}
      {modal==="zelle"&&(
        <Modal title={zOk?"Sent!":zStep===1?"Send with Zelle®":"Confirm Zelle® Payment"} onClose={closeModal}>
          {zOk?<SuccessScreen title="Zelle® Payment Sent! ⚡"
            subtitle={`${fmt(parseFloat(zData.amount)||0)} sent to ${zData.recipient} instantly.`}
            onDone={closeModal}/>
          :zStep===1?(<>
            <div style={{background:"#EFF6FF",borderRadius:12,padding:12,marginBottom:16,border:"1px solid #BFDBFE"}}>
              <p style={{margin:0,fontSize:12,color:"#1D4ED8",fontWeight:600}}>⚡ Zelle® transfers arrive within minutes. Available 24/7.</p>
            </div>
            <Field label="Recipient (email, phone, or name)" value={zData.recipient}
              onChange={e=>setZData({...zData,recipient:e.target.value})} placeholder="email@example.com or (555) 000-0000"/>
            <Field label="Amount (USD)" value={zData.amount}
              onChange={e=>setZData({...zData,amount:e.target.value})} placeholder="0.00" type="number"/>
            <Field label="Note (optional)" value={zData.note}
              onChange={e=>setZData({...zData,note:e.target.value})} placeholder="What's this for?"/>
            <Btn onClick={()=>{if(zData.recipient&&zData.amount)setZStep(2);}}>Continue →</Btn>
          </>):(<>
            <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
              <Row label="To" value={zData.recipient}/>
              <Row label="Amount" value={fmt(parseFloat(zData.amount)||0)} highlight/>
              <Row label="Note" value={zData.note||"—"}/>
              <Row label="From" value="Checking ••••4821"/>
              <Row label="Speed" value="⚡ Instant"/>
              <Row label="Fee" value="Free"/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setZStep(1)}
                style={{flex:1,background:C.card,border:`1.5px solid ${C.cardBorder}`,
                  borderRadius:14,padding:14,cursor:"pointer",fontWeight:700,color:C.textPri}}>← Back</button>
              <div style={{flex:2}}><Btn onClick={doZelle}>Send Now ⚡</Btn></div>
            </div>
          </>)}
        </Modal>
      )}

      {/* PAY BILLS */}
      {modal==="paybills"&&(
        <Modal title={bOk?"Bill Paid!":bStep===1?"Pay a Bill":"Confirm Payment"} onClose={closeModal}>
          {bOk?<SuccessScreen title="Bill Payment Successful! 📄"
            subtitle={`${fmt(parseFloat(bData.amount)||0)} paid to ${bData.biller}.`}
            onDone={closeModal}/>
          :bStep===1?(<>
            <p style={{margin:"0 0 14px",fontSize:13,color:C.textMut}}>Popular billers</p>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
              {["Entergy AR","AT&T","Walmart","Comcast","Water Dept"].map(b=>(
                <div key={b} onClick={()=>setBData({...bData,biller:b})}
                  style={{background:bData.biller===b?C.purple:C.card,color:bData.biller===b?C.white:C.textPri,
                    border:`1.5px solid ${bData.biller===b?C.purple:C.cardBorder}`,borderRadius:20,
                    padding:"6px 12px",fontSize:12,fontWeight:600,cursor:"pointer"}}>{b}</div>
              ))}
            </div>
            <Field label="Biller Name" value={bData.biller} onChange={e=>setBData({...bData,biller:e.target.value})} placeholder="e.g. Con Edison, AT&T"/>
            <Field label="Biller Account Number" value={bData.acctNum} onChange={e=>setBData({...bData,acctNum:e.target.value})} placeholder="Your account number with biller"/>
            <Field label="Amount (USD)" value={bData.amount} onChange={e=>setBData({...bData,amount:e.target.value})} placeholder="0.00" type="number"/>
            <Field label="Payment Date" value={bData.date||"Jun 26, 2026"} onChange={e=>setBData({...bData,date:e.target.value})} placeholder="Jun 26, 2026"/>
            <Btn onClick={()=>{if(bData.biller&&bData.amount)setBStep(2);}}>Continue →</Btn>
          </>):(<>
            <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
              <Row label="Biller" value={bData.biller}/>
              <Row label="Acct #" value={bData.acctNum||"—"}/>
              <Row label="Amount" value={fmt(parseFloat(bData.amount)||0)} highlight/>
              <Row label="From" value="Checking ••••4821"/>
              <Row label="Date" value={bData.date||"Jun 26, 2026"}/>
              <Row label="Status" value="Pending processing"/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setBStep(1)}
                style={{flex:1,background:C.card,border:`1.5px solid ${C.cardBorder}`,
                  borderRadius:14,padding:14,cursor:"pointer",fontWeight:700,color:C.textPri}}>← Back</button>
              <div style={{flex:2}}><Btn onClick={doBill}>Pay Now ✓</Btn></div>
            </div>
          </>)}
        </Modal>
      )}

      {/* DEPOSIT */}
      {modal==="deposit"&&(
        <Modal title={dOk?"Deposited!":dStep===1?"Mobile Deposit":"Confirm Deposit"} onClose={closeModal}>
          {dOk?<SuccessScreen title="Deposit Successful! 📷"
            subtitle={`${fmt(parseFloat(dData.amount)||0)} will be available by next business day.`}
            onDone={closeModal}/>
          :dStep===1?(<>
            <div style={{background:C.card,border:`2px dashed ${C.cardBorder}`,borderRadius:14,
              padding:20,textAlign:"center",marginBottom:16,cursor:"pointer"}}>
              <div style={{fontSize:36,marginBottom:6}}>📷</div>
              <p style={{margin:0,fontWeight:700,color:C.purple}}>Tap to capture check</p>
              <p style={{margin:"3px 0 0",fontSize:12,color:C.textMut}}>Front side first, then back</p>
            </div>
            <Select label="Deposit To" value={dData.acct} onChange={e=>setDData({...dData,acct:e.target.value})}
              options={accounts.map(a=>({value:String(a.id),label:`${a.label} ${a.number}`}))}/>
            <Field label="Check Amount (USD)" value={dData.amount} onChange={e=>setDData({...dData,amount:e.target.value})} placeholder="0.00" type="number"/>
            <Field label="Description (optional)" value={dData.desc} onChange={e=>setDData({...dData,desc:e.target.value})} placeholder="e.g. paycheck, refund"/>
            <div style={{background:"#FFFBEB",border:"1px solid #FDE68A",borderRadius:10,padding:"10px 14px",marginBottom:14}}>
              <p style={{margin:0,fontSize:12,color:"#92400E"}}>📋 Checks up to $5,000 available next business day. Keep check for 14 days.</p>
            </div>
            <Btn onClick={()=>{if(dData.amount)setDStep(2);}}>Continue →</Btn>
          </>):(<>
            <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
              <Row label="Deposit To" value={accounts.find(a=>String(a.id)===dData.acct)?.label+" "+accounts.find(a=>String(a.id)===dData.acct)?.number}/>
              <Row label="Amount" value={fmt(parseFloat(dData.amount)||0)} highlight/>
              <Row label="Description" value={dData.desc||"—"}/>
              <Row label="Availability" value="Next business day"/>
              <Row label="Date" value="Jun 26, 2026"/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setDStep(1)}
                style={{flex:1,background:C.card,border:`1.5px solid ${C.cardBorder}`,
                  borderRadius:14,padding:14,cursor:"pointer",fontWeight:700,color:C.textPri}}>← Back</button>
              <div style={{flex:2}}><Btn onClick={doDeposit}>Confirm Deposit ✓</Btn></div>
            </div>
          </>)}
        </Modal>
      )}

      {/* WIRE TRANSFER */}
      {modal==="wire"&&(
        <Modal title="Wire Transfer" onClose={closeModal}>
          <div style={{background:"#FEF9C3",border:"1px solid #FDE047",borderRadius:10,padding:12,marginBottom:16}}>
            <p style={{margin:0,fontSize:12,color:"#713F12",fontWeight:600}}>⚠ Wire transfers are final and cannot be reversed. Processing time: 1–3 business days.</p>
          </div>
          {[
            {label:"Recipient Full Name",ph:"Full legal name"},
            {label:"Recipient Bank Name",ph:"Bank name"},
            {label:"Routing Number",ph:"9-digit ABA routing number"},
            {label:"Account Number",ph:"Recipient account number"},
            {label:"Amount (USD)",ph:"0.00"},
            {label:"Purpose / Memo",ph:"Reason for wire"},
          ].map(f=>(
            <Field key={f.label} label={f.label} value="" onChange={()=>{}} placeholder={f.ph}/>
          ))}
          <div style={{background:C.card,borderRadius:12,padding:12,marginBottom:14,border:`1px solid ${C.cardBorder}`}}>
            <p style={{margin:0,fontSize:12,color:C.textMut}}>Wire Fee: <strong>$25.00</strong> domestic · <strong>$45.00</strong> international</p>
          </div>
          <Btn onClick={()=>{setModal(null);}}>Submit Wire Request</Btn>
        </Modal>
      )}

      {/* NOTIFICATIONS */}
      {modal==="notif"&&(
        <Modal title="Notifications" onClose={closeModal}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <p style={{margin:0,fontSize:12,color:C.textMut}}>{notifs.filter(n=>!n.read).length} unread</p>
            <span onClick={()=>setNotifs(prev=>prev.map(n=>({...n,read:true})))}
              style={{fontSize:12,color:C.purple,cursor:"pointer",fontWeight:700}}>Mark all read</span>
          </div>
          {notifs.map((n,i)=>(
            <div key={i} onClick={()=>setNotifs(prev=>prev.map((x,j)=>j===i?{...x,read:true}:x))}
              style={{display:"flex",gap:12,background:n.read?C.card:"#E0F2FE",borderRadius:14,
                padding:14,marginBottom:10,border:`1.5px solid ${n.read?C.cardBorder:"#7DD3FC"}`,cursor:"pointer"}}>
              <div style={{fontSize:22}}>{n.icon}</div>
              <div style={{flex:1}}>
                <p style={{margin:0,fontWeight:700,fontSize:13}}>{n.title}</p>
                <p style={{margin:"2px 0 4px",fontSize:12,color:C.textMut}}>{n.sub}</p>
                <p style={{margin:0,fontSize:11,color:C.purple}}>{n.time}</p>
              </div>
              {!n.read&&<div style={{width:8,height:8,borderRadius:"50%",background:C.purple,marginTop:4,flexShrink:0}}/>}
            </div>
          ))}
        </Modal>
      )}

      {/* PERSONAL INFORMATION */}
      {modal==="personal"&&(
        <Modal title="Personal Information" onClose={closeModal}>
          {profileSaved&&(
            <div style={{background:"#DCFCE7",border:"1px solid #86EFAC",borderRadius:10,
              padding:"10px 14px",marginBottom:14,fontSize:13,color:"#166534",fontWeight:600}}>
              ✅ Profile updated successfully!
            </div>
          )}
          <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
            <Row label="Full Name" value={`${profile.firstName} ${profile.lastName}`}/>
            <Row label="Date of Birth" value={profile.dob}/>
            <Row label="SSN" value={profile.ssn}/>
            <Row label="Member Since" value={profile.memberSince}/>
          </div>
          {profileEdit?(<>
            <Field label="First Name" value={profile.firstName} onChange={e=>setProfile({...profile,firstName:e.target.value})} placeholder="First name"/>
            <Field label="Last Name" value={profile.lastName} onChange={e=>setProfile({...profile,lastName:e.target.value})} placeholder="Last name"/>
            <Field label="Email Address" value={profile.email} onChange={e=>setProfile({...profile,email:e.target.value})} placeholder="email@example.com" type="email"/>
            <Field label="Phone Number" value={profile.phone} onChange={e=>setProfile({...profile,phone:e.target.value})} placeholder="(501) 000-0000"/>
            <Field label="Street Address" value={profile.address} onChange={e=>setProfile({...profile,address:e.target.value})} placeholder="Street address"/>
            <Field label="City" value={profile.city} onChange={e=>setProfile({...profile,city:e.target.value})} placeholder="City"/>
            <Field label="State" value={profile.state} onChange={e=>setProfile({...profile,state:e.target.value})} placeholder="AR"/>
            <Field label="ZIP Code" value={profile.zip} onChange={e=>setProfile({...profile,zip:e.target.value})} placeholder="72205"/>
            <div style={{display:"flex",gap:10,marginTop:4}}>
              <Btn variant="outline" onClick={()=>setProfileEdit(false)}>Cancel</Btn>
              <Btn onClick={doSaveProfile}>Save Changes ✓</Btn>
            </div>
          </>):<>
            <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
              <Row label="Email" value={profile.email}/>
              <Row label="Phone" value={profile.phone}/>
              <Row label="Address" value={profile.address}/>
              <Row label="City / State" value={`${profile.city}, ${profile.state} ${profile.zip}`}/>
              <Row label="Country" value={profile.country}/>
            </div>
            <Btn onClick={()=>setProfileEdit(true)}>✏️ Edit Information</Btn>
          </>}
        </Modal>
      )}

      {/* SECURITY */}
      {modal==="security"&&(
        <Modal title="Security & Privacy" onClose={closeModal}>
          {secOk?<SuccessScreen title="Password Changed! 🔒" subtitle="Your new password is active. Please sign in next time with your new password." onDone={closeModal}/>
          :<>
            <h4 style={{margin:"0 0 10px",fontSize:14,color:C.textSec}}>Change Password</h4>
            <Field label="Current Password" value={secData.oldPw} onChange={e=>setSecData({...secData,oldPw:e.target.value})} placeholder="Current password" type="password"/>
            <Field label="New Password" value={secData.newPw} onChange={e=>setSecData({...secData,newPw:e.target.value})} placeholder="New password" type="password"/>
            <Field label="Confirm New Password" value={secData.confirmPw} onChange={e=>setSecData({...secData,confirmPw:e.target.value})} placeholder="Confirm new password" type="password"/>
            {secData.newPw&&secData.confirmPw&&secData.newPw!==secData.confirmPw&&(
              <p style={{color:C.red,fontSize:12,margin:"-8px 0 10px"}}>Passwords do not match</p>
            )}
            <Btn onClick={doChangePassword} style={{marginBottom:20}}>Update Password</Btn>
            <h4 style={{margin:"0 0 12px",fontSize:14,color:C.textSec}}>Security Settings</h4>
            {[
              {label:"Face ID / Biometric Login",val:biometric,toggle:()=>setBiometric(!biometric)},
              {label:"Two-Factor Authentication",val:twoFA,toggle:()=>setTwoFA(!twoFA)},
            ].map((s,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,background:C.card,
                borderRadius:14,padding:14,marginBottom:10,border:`1.5px solid ${C.cardBorder}`}}>
                <div style={{flex:1}}>
                  <p style={{margin:0,fontWeight:700,fontSize:13}}>{s.label}</p>
                  <p style={{margin:"2px 0 0",fontSize:11,color:C.textMut}}>{s.val?"Enabled":"Disabled"}</p>
                </div>
                <div onClick={s.toggle}
                  style={{width:44,height:24,borderRadius:12,cursor:"pointer",
                    background:s.val?C.purple:C.cardBorder,position:"relative",transition:"background 0.2s"}}>
                  <div style={{position:"absolute",top:3,left:s.val?22:3,width:18,height:18,
                    borderRadius:"50%",background:C.white,transition:"left 0.2s"}}/>
                </div>
              </div>
            ))}
            <div style={{background:C.card,borderRadius:14,padding:14,border:`1.5px solid ${C.cardBorder}`}}>
              <p style={{margin:"0 0 4px",fontWeight:700,fontSize:13}}>ATM PIN</p>
              <p style={{margin:"0 0 8px",fontSize:11,color:C.textMut}}>Your current PIN: {pin}</p>
              <button onClick={()=>setPin("••••")}
                style={{background:C.purple,border:"none",borderRadius:10,padding:"8px 16px",
                  color:C.white,cursor:"pointer",fontSize:12,fontWeight:700}}>Change PIN</button>
            </div>
          </>}
        </Modal>
      )}

      {/* STATEMENTS */}
      {modal==="statements"&&(
        <Modal title={stmtDetail?"Statement Detail":"Statements & Documents"} onClose={closeModal}>
          {stmtDetail?(<>
            <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
              <p style={{margin:"0 0 12px",fontWeight:700,fontSize:15}}>{stmtDetail.month}</p>
              <Row label="Opening Balance" value={fmt(stmtDetail.closing-stmtDetail.credits+stmtDetail.debits)}/>
              <Row label="Total Credits" value={fmt(stmtDetail.credits)} highlight/>
              <Row label="Total Debits" value={fmt(stmtDetail.debits)}/>
              <Row label="Closing Balance" value={fmt(stmtDetail.closing)} highlight/>
              <Row label="Account" value="Checking ••••4821"/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <Btn variant="outline" onClick={()=>setStmtDetail(null)}>← Back</Btn>
              <Btn onClick={()=>{}}>⬇ Download PDF</Btn>
            </div>
          </>):<>
            <p style={{margin:"0 0 14px",fontSize:13,color:C.textMut}}>Your monthly account statements</p>
            {STATEMENTS.map((s,i)=>(
              <div key={i} onClick={()=>setStmtDetail(s)}
                style={{display:"flex",alignItems:"center",gap:12,background:C.card,
                  borderRadius:14,padding:14,marginBottom:10,border:`1.5px solid ${C.cardBorder}`,cursor:"pointer"}}>
                <div style={{fontSize:22}}>📄</div>
                <div style={{flex:1}}>
                  <p style={{margin:0,fontWeight:700,fontSize:13}}>Statement — {s.month}</p>
                  <p style={{margin:"2px 0 0",fontSize:11,color:C.textMut}}>Closing: {fmt(s.closing)}</p>
                </div>
                <span style={{fontSize:18,color:C.purple}}>›</span>
              </div>
            ))}
          </>}
        </Modal>
      )}

      {/* ALERTS */}
      {modal==="alerts"&&(
        <Modal title="Alerts & Notifications" onClose={closeModal}>
          <p style={{margin:"0 0 14px",fontSize:13,color:C.textMut}}>Manage how you receive alerts</p>
          {[
            {key:"txnAlerts",label:"Transaction Alerts",desc:"Notified for every transaction"},
            {key:"lowBalance",label:"Low Balance Alert",desc:"Alert when balance drops below $500"},
            {key:"loginAlerts",label:"Login Alerts",desc:"Notify on new device sign-ins"},
            {key:"zelle",label:"Zelle® Alerts",desc:"Incoming & outgoing Zelle payments"},
            {key:"statement",label:"Statement Ready",desc:"When monthly statement is available"},
            {key:"promo",label:"Promotional Offers",desc:"Special offers from Citizen Bank"},
          ].map(item=>(
            <div key={item.key} style={{display:"flex",alignItems:"center",gap:12,background:C.card,
              borderRadius:14,padding:14,marginBottom:10,border:`1.5px solid ${C.cardBorder}`}}>
              <div style={{flex:1}}>
                <p style={{margin:0,fontWeight:700,fontSize:13}}>{item.label}</p>
                <p style={{margin:"2px 0 0",fontSize:11,color:C.textMut}}>{item.desc}</p>
              </div>
              <div onClick={()=>setAlertPrefs(p=>({...p,[item.key]:!p[item.key]}))}
                style={{width:44,height:24,borderRadius:12,cursor:"pointer",
                  background:alertPrefs[item.key]?C.purple:C.cardBorder,position:"relative",transition:"background 0.2s"}}>
                <div style={{position:"absolute",top:3,left:alertPrefs[item.key]?22:3,
                  width:18,height:18,borderRadius:"50%",background:C.white,transition:"left 0.2s"}}/>
              </div>
            </div>
          ))}
          <Btn onClick={closeModal} style={{marginTop:6}}>Save Preferences ✓</Btn>
        </Modal>
      )}

      {/* ACCOUNT DETAILS */}
      {modal==="details"&&(
        <Modal title="Account Details" onClose={closeModal}>
          <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
            <Row label="Account Holder" value={profile.fullName}/>
            <Row label="Account Type" value="Citizen Checking"/>
            <Row label="Account Number" value={profile.checkingAcct}/>
            <Row label="Routing Number" value={profile.routing} highlight/>
            <Row label="Branch" value={profile.branch}/>
            <Row label="Member Since" value={profile.memberSince}/>
            <Row label="Status" value="✅ Active & In Good Standing"/>
          </div>
          <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
            <p style={{margin:"0 0 10px",fontWeight:700,fontSize:14}}>Savings Account</p>
            <Row label="Account Number" value={profile.savingsAcct}/>
            <Row label="Routing Number" value={profile.routing} highlight/>
            <Row label="APY" value="4.75%" highlight/>
          </div>
          <Btn onClick={closeModal}>Close</Btn>
        </Modal>
      )}

      {/* SCHEDULED PAYMENTS */}
      {modal==="schedpay"&&(
        <Modal title="Scheduled Payments" onClose={closeModal}>
          <p style={{margin:"0 0 14px",fontSize:13,color:C.textMut}}>{scheduled.length} upcoming payments</p>
          {scheduled.length===0&&(
            <div style={{textAlign:"center",padding:"30px 0"}}>
              <div style={{fontSize:40,marginBottom:10}}>📅</div>
              <p style={{color:C.textMut,fontSize:14}}>No scheduled payments</p>
            </div>
          )}
          {scheduled.map((p,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12,background:C.card,
              borderRadius:14,padding:14,marginBottom:10,border:`1.5px solid ${C.cardBorder}`}}>
              <div style={{fontSize:22}}>{p.icon}</div>
              <div style={{flex:1}}>
                <p style={{margin:0,fontWeight:700,fontSize:13}}>{p.name}</p>
                <p style={{margin:"2px 0 0",fontSize:11,color:C.textMut}}>Due {p.date} · {p.acct}</p>
              </div>
              <div style={{textAlign:"right"}}>
                <p style={{margin:"0 0 4px",fontWeight:800,fontSize:13,color:C.red}}>-{fmt(p.amt)}</p>
                <span onClick={()=>setScheduled(prev=>prev.filter((_,j)=>j!==i))}
                  style={{fontSize:11,color:C.red,cursor:"pointer",fontWeight:600}}>Cancel</span>
              </div>
            </div>
          ))}
          <Btn onClick={()=>setModal("paybills")} style={{marginTop:6}}>+ Schedule New Payment</Btn>
        </Modal>
      )}

      {/* PAYMENT HISTORY */}
      {modal==="payhist"&&(
        <Modal title="Payment History" onClose={closeModal}>
          <p style={{margin:"0 0 14px",fontSize:12,color:C.textMut}}>All {txns.length} transactions</p>
          {txns.map(tx=>(
            <div key={tx.id} style={{display:"flex",alignItems:"center",gap:12,background:C.card,
              borderRadius:14,padding:"12px 14px",marginBottom:8,border:`1.5px solid ${C.cardBorder}`}}>
              <div style={{fontSize:18}}>{tx.icon}</div>
              <div style={{flex:1,minWidth:0}}>
                <p style={{margin:0,fontWeight:600,fontSize:13,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{tx.name}</p>
                <p style={{margin:"2px 0 0",fontSize:11,color:C.textMut}}>{tx.cat} · {tx.date}</p>
              </div>
              <p style={{margin:0,fontWeight:700,fontSize:13,color:tx.type==="credit"?C.green:C.textPri}}>
                {tx.type==="credit"?"+":"-"}{fmt(tx.amount)}
              </p>
            </div>
          ))}
        </Modal>
      )}

      {/* OPEN ACCOUNT */}
      {modal==="openacct"&&(
        <Modal title={openOk?"Account Opened!":openStep===1?"Open a New Account":"Confirm & Fund"} onClose={closeModal}>
          {openOk?<SuccessScreen title="New Account Opened! 🏦"
            subtitle="Your new account is active and ready to use."
            onDone={closeModal}/>
          :openStep===1?(<>
            <p style={{margin:"0 0 14px",fontSize:13,color:C.textMut}}>Select account type</p>
            {[
              {type:"checking",icon:"💳",name:"Citizen Checking",desc:"No monthly fees with direct deposit",badge:"Most Popular"},
              {type:"savings",icon:"🏦",name:"High-Yield Savings",desc:"4.75% APY — grow your money faster",badge:"Best Rate"},
              {type:"cd",icon:"📈",name:"Certificate of Deposit",desc:"5.10% APY — lock in for 12 months",badge:null},
              {type:"money",icon:"💰",name:"Money Market Account",desc:"Higher rates with easy withdrawal access",badge:null},
            ].map(a=>(
              <div key={a.type} onClick={()=>setOpenData({...openData,type:a.type})}
                style={{background:openData.type===a.type?`${C.purple}18`:C.card,border:`2px solid ${openData.type===a.type?C.purple:C.cardBorder}`,
                  borderRadius:14,padding:16,marginBottom:10,cursor:"pointer"}}>
                <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                  <div style={{fontSize:24}}>{a.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:3}}>
                      <p style={{margin:0,fontWeight:700,fontSize:14}}>{a.name}</p>
                      {a.badge&&<Badge color={C.purple}>{a.badge}</Badge>}
                    </div>
                    <p style={{margin:0,fontSize:12,color:C.textMut}}>{a.desc}</p>
                  </div>
                  {openData.type===a.type&&<span style={{color:C.purple,fontSize:18}}>✓</span>}
                </div>
              </div>
            ))}
            <Btn onClick={()=>{if(openData.type)setOpenStep(2);}}>Continue →</Btn>
          </>):(<>
            <Field label="Initial Deposit Amount (USD)" value={openData.fund}
              onChange={e=>setOpenData({...openData,fund:e.target.value})} placeholder="500.00" type="number"/>
            <div style={{background:C.card,borderRadius:16,padding:16,border:`1.5px solid ${C.cardBorder}`,marginBottom:16}}>
              <Row label="Account Type" value={openData.type==="checking"?"Citizen Checking":openData.type==="savings"?"High-Yield Savings":openData.type==="cd"?"Certificate of Deposit":"Money Market"}/>
              <Row label="Initial Deposit" value={fmt(parseFloat(openData.fund)||0)} highlight/>
              <Row label="Funded From" value="Checking ••••4821"/>
              <Row label="Minimum" value="$25.00"/>
            </div>
            <div style={{display:"flex",gap:10}}>
              <Btn variant="outline" onClick={()=>setOpenStep(1)}>← Back</Btn>
              <Btn onClick={doOpenAccount}>Open Account ✓</Btn>
            </div>
          </>)}
        </Modal>
      )}

      {/* SUPPORT */}
      {modal==="support"&&(
        <Modal title="Contact Support" onClose={closeModal}>
          {supportOk?<SuccessScreen title="Message Sent! 📞"
            subtitle="Our team will respond within 24 hours to your email on file."
            onDone={closeModal}/>
          :<>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
              {[
                {icon:"📞",label:"Call Us",sub:"1-800-922-9999",action:()=>{}},
                {icon:"💬",label:"Live Chat",sub:"Available 24/7",action:()=>{}},
                {icon:"🏦",label:"Find Branch",sub:"Little Rock, AR",action:()=>{}},
                {icon:"📧",label:"Email Us",sub:"support@citizenbank.com",action:()=>{}},
              ].map(item=>(
                <div key={item.label} onClick={item.action}
                  style={{background:C.card,borderRadius:14,padding:14,border:`1.5px solid ${C.cardBorder}`,cursor:"pointer",textAlign:"center"}}>
                  <div style={{fontSize:24,marginBottom:4}}>{item.icon}</div>
                  <p style={{margin:0,fontWeight:700,fontSize:13}}>{item.label}</p>
                  <p style={{margin:"2px 0 0",fontSize:10,color:C.textMut}}>{item.sub}</p>
                </div>
              ))}
            </div>
            <label style={{fontSize:12,color:C.textSec,fontWeight:600,display:"block",marginBottom:6}}>Send us a message</label>
            <textarea value={supportMsg} onChange={e=>setSupportMsg(e.target.value)}
              placeholder="Describe your issue or question…"
              style={{width:"100%",background:C.card,border:`1.5px solid ${C.cardBorder}`,borderRadius:12,
                padding:"12px 14px",color:C.textPri,fontSize:14,boxSizing:"border-box",outline:"none",
                height:120,resize:"none",fontFamily:"inherit",marginBottom:14}}/>
            <Btn onClick={doSupport}>Send Message →</Btn>
          </>}
        </Modal>
      )}

      {/* SETTINGS */}
      {modal==="settings"&&(
        <Modal title="App Settings" onClose={closeModal}>
          <Select label="Language" value={settings.language}
            onChange={e=>setSettings({...settings,language:e.target.value})}
            options={["English","Spanish","French","Haitian Creole"]}/>
          <Select label="Theme" value={settings.theme}
            onChange={e=>setSettings({...settings,theme:e.target.value})}
            options={["Light Lemon","Dark Purple","Classic White"]}/>
          <h4 style={{margin:"4px 0 12px",fontSize:14,color:C.textSec}}>Preferences</h4>
          {[
            {key:"paperless",label:"Paperless Statements",desc:"Receive statements by email only"},
            {key:"faceId",label:"Face ID Login",desc:"Use biometrics to sign in"},
          ].map(item=>(
            <div key={item.key} style={{display:"flex",alignItems:"center",gap:12,background:C.card,
              borderRadius:14,padding:14,marginBottom:10,border:`1.5px solid ${C.cardBorder}`}}>
              <div style={{flex:1}}>
                <p style={{margin:0,fontWeight:700,fontSize:13}}>{item.label}</p>
                <p style={{margin:"2px 0 0",fontSize:11,color:C.textMut}}>{item.desc}</p>
              </div>
              <div onClick={()=>setSettings(s=>({...s,[item.key]:!s[item.key]}))}
                style={{width:44,height:24,borderRadius:12,cursor:"pointer",
                  background:settings[item.key]?C.purple:C.cardBorder,position:"relative"}}>
                <div style={{position:"absolute",top:3,left:settings[item.key]?22:3,
                  width:18,height:18,borderRadius:"50%",background:C.white,transition:"left 0.2s"}}/>
              </div>
            </div>
          ))}
          <Btn onClick={closeModal} style={{marginTop:6}}>Save Settings ✓</Btn>
          <button onClick={handleLogout}
            style={{width:"100%",marginTop:10,background:"none",border:`1.5px solid ${C.red}`,
              borderRadius:14,padding:14,color:C.red,fontSize:14,fontWeight:700,cursor:"pointer"}}>
            Sign Out of App
          </button>
        </Modal>
      )}

    </div>
  );
}
