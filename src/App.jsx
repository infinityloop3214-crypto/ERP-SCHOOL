import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from "recharts";

const C = { primary:"#2563eb",success:"#16a34a",danger:"#dc2626",warning:"#d97706",purple:"#7c3aed",pink:"#db2777",teal:"#0d9488",orange:"#ea580c",dark:"#1e293b",muted:"#64748b" };
const avatarBg = n => ["#6366f1","#8b5cf6","#ec4899","#14b8a6","#f97316","#2563eb","#16a34a","#dc2626"][([...n].reduce((a,c)=>a+c.charCodeAt(0),0))%8];
const initials = n => n.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
const CC = ["#2563eb","#16a34a","#dc2626","#d97706","#7c3aed","#0d9488"];

const Badge  = ({c,t}) => <span style={{display:"inline-block",padding:"2px 10px",borderRadius:20,fontSize:11,fontWeight:600,background:c+"22",color:c}}>{t}</span>;
const Av     = ({n,sz=32}) => <div style={{width:sz,height:sz,borderRadius:"50%",background:avatarBg(n),color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:sz*0.35,fontWeight:700,flexShrink:0}}>{initials(n)}</div>;
const Card   = ({children,style}) => <div style={{background:"#fff",borderRadius:12,padding:20,boxShadow:"0 1px 4px rgba(0,0,0,.07)",...style}}>{children}</div>;
const Th     = ({cols}) => <thead><tr>{cols.map(c=><th key={c} style={{padding:"9px 12px",textAlign:"left",background:"#f8fafc",color:"#64748b",fontWeight:600,fontSize:12,borderBottom:"1px solid #e2e8f0",whiteSpace:"nowrap"}}>{c}</th>)}</tr></thead>;
const Td     = ({children,style}) => <td style={{padding:"10px 12px",borderBottom:"1px solid #f1f5f9",fontSize:13,color:"#334155",...style}}>{children}</td>;
const Btn    = ({c=C.primary,sm,outline,children,onClick,disabled}) => <button disabled={disabled} onClick={onClick} style={{background:outline?"transparent":c,color:outline?c:"#fff",border:outline?`1.5px solid ${c}`:"none",borderRadius:7,padding:sm?"5px 12px":"8px 18px",fontSize:sm?12:13,fontWeight:600,cursor:disabled?"not-allowed":"pointer",opacity:disabled?.6:1}}>{children}</button>;
const Input  = ({style,...p}) => <input {...p} style={{width:"100%",padding:"8px 12px",border:"1.5px solid #e2e8f0",borderRadius:7,fontSize:13,outline:"none",boxSizing:"border-box",...style}}/>;
const Sel    = ({children,style,...p}) => <select {...p} style={{padding:"8px 12px",border:"1.5px solid #e2e8f0",borderRadius:7,fontSize:13,background:"#fff",outline:"none",...style}}>{children}</select>;
const SecTitle = ({children}) => <div style={{fontWeight:700,fontSize:15,color:C.dark,marginBottom:14}}>{children}</div>;
const StatCard = ({icon,label,value,color,sub}) => (
  <div style={{background:color,borderRadius:12,padding:"18px 20px",color:"#fff"}}>
    <div style={{fontSize:26,marginBottom:6}}>{icon}</div>
    <div style={{fontSize:28,fontWeight:800,lineHeight:1}}>{value}</div>
    <div style={{fontSize:13,opacity:.85,marginTop:4}}>{label}</div>
    {sub&&<div style={{fontSize:11,opacity:.7,marginTop:2}}>{sub}</div>}
  </div>
);
const RowFlex   = ({children,style}) => <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16,flexWrap:"wrap",...style}}>{children}</div>;
const SearchBar = ({value,onChange,placeholder}) => <input value={value} onChange={onChange} placeholder={placeholder||"🔍 Search..."} style={{padding:"8px 14px",border:"1.5px solid #e2e8f0",borderRadius:8,fontSize:13,width:220,outline:"none"}}/>;
const MiniBar   = ({label,value,max,color,suffix=""}) => (
  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
    <div style={{fontSize:11,color:C.dark,width:80,flexShrink:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{label}</div>
    <div style={{flex:1,height:14,background:color+"22",borderRadius:4,overflow:"hidden"}}>
      <div style={{height:"100%",width:Math.round(value/max*100)+"%",background:color,borderRadius:4,transition:"width .3s"}}/>
    </div>
    <div style={{fontSize:11,color,fontWeight:700,width:110,flexShrink:0,textAlign:"right"}}>{suffix}{value.toLocaleString()}</div>
  </div>
);
const PanelCard = ({title,accent,onReset,children}) => (
  <Card style={{marginBottom:16,border:`1.5px solid ${accent}22`,background:accent+"08"}}>
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
      <div style={{fontWeight:700,fontSize:14,color:C.dark}}>{title}</div>
      <button onClick={onReset} style={{fontSize:11,color:accent,background:"none",border:`1px solid ${accent}`,borderRadius:6,padding:"2px 8px",cursor:"pointer"}}>↺ Reset</button>
    </div>
    {children}
  </Card>
);
const StatMini  = ({label,value,color}) => (
  <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${color}22`,minWidth:0}}>
    <div style={{fontSize:10,fontWeight:600,color:C.muted,marginBottom:3}}>{label}</div>
    <div style={{fontSize:15,fontWeight:800,color}}>{value}</div>
  </div>
);
const FLabel    = ({label,children}) => <div><label style={{fontSize:10,fontWeight:600,color:C.muted,display:"block",marginBottom:3}}>{label}</label>{children}</div>;
const FDate     = ({value,onChange}) => <input type="date" value={value} onChange={e=>onChange(e.target.value)} style={{width:"100%",padding:"6px 8px",border:"1.5px solid #e2e8f0",borderRadius:6,fontSize:11,outline:"none",boxSizing:"border-box"}}/>;
const FSel      = ({value,onChange,children}) => <Sel value={value} onChange={e=>onChange(e.target.value)} style={{width:"100%",fontSize:11,padding:"6px 8px"}}>{children}</Sel>;
const ProgressBar = ({pct,color}) => (
  <div style={{height:8,background:"#e2e8f0",borderRadius:20,overflow:"hidden",marginBottom:4}}>
    <div style={{height:"100%",width:pct+"%",background:color,borderRadius:20,transition:"width .4s"}}/>
  </div>
);
const Toggle = ({open,setOpen,label}) => (
  <button onClick={()=>setOpen(p=>!p)} style={{fontSize:11,fontWeight:600,color:C.primary,background:"none",border:`1px solid ${C.primary}`,borderRadius:6,padding:"4px 12px",cursor:"pointer",marginTop:8}}>
    {open?"▲ Hide":"▼ Show"} {label}
  </button>
);

function Modal({title,onClose,children,wide}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:999}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
      <div style={{background:"#fff",borderRadius:14,padding:28,width:wide?620:440,maxWidth:"95vw",maxHeight:"88vh",overflowY:"auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <span style={{fontWeight:700,fontSize:16,color:C.dark}}>{title}</span>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:"#94a3b8"}}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Confirm({msg,onOk,onNo}) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}} onClick={e=>{if(e.target===e.currentTarget)onNo();}}>
      <div style={{background:"#fff",borderRadius:14,padding:28,width:360,textAlign:"center"}}>
        <div style={{fontSize:40,marginBottom:10}}>⚠️</div>
        <div style={{fontWeight:700,fontSize:16,color:C.dark,marginBottom:8}}>Confirm Action</div>
        <div style={{color:"#475569",fontSize:14,marginBottom:24}}>{msg}</div>
        <div style={{display:"flex",gap:10,justifyContent:"center"}}>
          <Btn outline onClick={onNo}>Cancel</Btn>
          <Btn c={C.danger} onClick={onOk}>Confirm</Btn>
        </div>
      </div>
    </div>
  );
}

const CLASSES    = ["Nursery","KG","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"];
const SUBJECTS   = ["Mathematics","English","Physics","Chemistry","Biology","Computer Science","Urdu","Islamiat","Pakistan Studies","Social Studies","Accounting","Economics"];
const DEPARTMENTS= ["Science","Arts","Commerce","Primary","Administration"];

const ROLE_PAGES = {
  "Super Admin": ["dashboard","superadmin","students","teachers","fees","accounting","reports","communications","admissions","exams","attendance","homework","timetable","library","transport","hostel","inventory","leave","certificates","parent"],
  "School Admin": ["dashboard","admissions","students","teachers","attendance","fees","exams","homework","timetable","library","transport","hostel","inventory","accounting","communications","leave","certificates","reports","parent"],
  "Teacher":     ["dashboard","attendance","homework","timetable","exams","students","communications"],
  "Student":     ["dashboard","homework","exams","attendance","library","communications"],
  "Parent":      ["parent","communications"],
  "Accountant":  ["dashboard","fees","accounting","reports"],
};
const ROLE_COLORS = {"Super Admin":C.danger,"School Admin":C.primary,"Teacher":C.purple,"Student":C.teal,"Parent":C.success,"Accountant":C.orange};

const STUDENTS_INIT = [
  {id:"STD001",name:"Ahmed Ali",cls:"Grade 6",section:"A",age:12,gender:"Male",parent:"Mr. Ali Hassan",contact:"0300-1234567",email:"ahmed@email.com",enrolled:"2022-04-01",fee:"Paid",status:"Active",address:"House 12, Abbottabad",blood:"B+",dob:"2012-03-15"},
  {id:"STD002",name:"Fatima Noor",cls:"Grade 5",section:"B",age:11,gender:"Female",parent:"Mrs. Noor Bibi",contact:"0301-2345678",email:"fatima@email.com",enrolled:"2022-04-01",fee:"Unpaid",status:"Active",address:"House 45, Model Town",blood:"A+",dob:"2013-06-20"},
  {id:"STD003",name:"Usman Tariq",cls:"Grade 7",section:"A",age:13,gender:"Male",parent:"Mr. Tariq Mehmood",contact:"0302-3456789",email:"usman@email.com",enrolled:"2021-04-01",fee:"Paid",status:"Active",address:"Flat 3, Block B",blood:"O+",dob:"2011-01-10"},
  {id:"STD004",name:"Ayesha Malik",cls:"Grade 4",section:"C",age:10,gender:"Female",parent:"Mr. Malik Zafar",contact:"0303-4567890",email:"ayesha@email.com",enrolled:"2023-04-01",fee:"Paid",status:"Active",address:"Village Road, Havelian",blood:"AB+",dob:"2014-09-05"},
  {id:"STD005",name:"Bilal Khan",cls:"Grade 8",section:"A",age:14,gender:"Male",parent:"Mr. Khan Sahib",contact:"0304-5678901",email:"bilal@email.com",enrolled:"2020-04-01",fee:"Unpaid",status:"Active",address:"Near Mosque, Mansehra",blood:"B-",dob:"2010-11-22"},
  {id:"STD006",name:"Zainab Shah",cls:"Grade 6",section:"B",age:12,gender:"Female",parent:"Mr. Shah Nawaz",contact:"0305-6789012",email:"zainab@email.com",enrolled:"2022-04-01",fee:"Paid",status:"Active",address:"Officer Colony",blood:"A-",dob:"2012-07-18"},
  {id:"STD007",name:"Hassan Raza",cls:"Grade 9",section:"A",age:15,gender:"Male",parent:"Mr. Raza Hussain",contact:"0306-7890123",email:"hassan@email.com",enrolled:"2019-04-01",fee:"Paid",status:"Active",address:"Main Bazar, Haripur",blood:"O-",dob:"2009-04-30"},
  {id:"STD008",name:"Mariam Iqbal",cls:"Grade 7",section:"C",age:13,gender:"Female",parent:"Mr. Iqbal Ahmed",contact:"0307-8901234",email:"mariam@email.com",enrolled:"2021-04-01",fee:"Unpaid",status:"Suspended",address:"Street 7, Kohat Road",blood:"B+",dob:"2011-12-01"},
  {id:"STD009",name:"Tariq Jamil",cls:"Grade 5",section:"A",age:11,gender:"Male",parent:"Mr. Jamil Baig",contact:"0308-9012345",email:"tariq@email.com",enrolled:"2022-04-01",fee:"Paid",status:"Active",address:"House 89, F-7",blood:"A+",dob:"2013-02-14"},
  {id:"STD010",name:"Sana Butt",cls:"Grade 10",section:"B",age:16,gender:"Female",parent:"Mr. Butt Sahib",contact:"0309-0123456",email:"sana@email.com",enrolled:"2018-04-01",fee:"Paid",status:"Active",address:"Mall Road, Lahore",blood:"O+",dob:"2008-08-08"},
  {id:"STD011",name:"Imran Aziz",cls:"Grade 8",section:"B",age:14,gender:"Male",parent:"Mr. Aziz Rehman",contact:"0310-1234567",email:"imran@email.com",enrolled:"2020-04-01",fee:"Paid",status:"Active",address:"Satellite Town",blood:"AB-",dob:"2010-05-25"},
  {id:"STD012",name:"Hira Baig",cls:"Grade 4",section:"A",age:10,gender:"Female",parent:"Mrs. Baig Sahiba",contact:"0311-2345678",email:"hira@email.com",enrolled:"2023-04-01",fee:"Unpaid",status:"Active",address:"New Colony, Rawalpindi",blood:"A+",dob:"2014-03-12"},
];
const TEACHERS_INIT = [
  {id:"TCH001",name:"Mr. Khalid Mahmood",subject:"Mathematics",dept:"Science",qual:"M.Sc Math",exp:"12 years",contact:"0321-1111111",email:"khalid@school.edu",salary:45000,joined:"2012-08-01",status:"Active"},
  {id:"TCH002",name:"Ms. Sadia Rehman",subject:"English",dept:"Arts",qual:"MA English",exp:"8 years",contact:"0322-2222222",email:"sadia@school.edu",salary:40000,joined:"2016-08-01",status:"Active"},
  {id:"TCH003",name:"Mr. Asif Nawaz",subject:"Physics",dept:"Science",qual:"M.Sc Physics",exp:"10 years",contact:"0323-3333333",email:"asif@school.edu",salary:48000,joined:"2014-08-01",status:"Active"},
  {id:"TCH004",name:"Ms. Rukhsana Bibi",subject:"Urdu",dept:"Arts",qual:"MA Urdu",exp:"6 years",contact:"0324-4444444",email:"rukhsana@school.edu",salary:38000,joined:"2018-08-01",status:"Active"},
  {id:"TCH005",name:"Mr. Faisal Mehmood",subject:"Computer Science",dept:"Science",qual:"BS CS",exp:"5 years",contact:"0325-5555555",email:"faisal@school.edu",salary:42000,joined:"2019-08-01",status:"Active"},
  {id:"TCH006",name:"Ms. Amna Qureshi",subject:"Islamiat",dept:"Arts",qual:"MA Islamiat",exp:"9 years",contact:"0326-6666666",email:"amna@school.edu",salary:36000,joined:"2015-08-01",status:"Active"},
  {id:"TCH007",name:"Mr. Naveed Akhtar",subject:"Chemistry",dept:"Science",qual:"M.Sc Chemistry",exp:"15 years",contact:"0327-7777777",email:"naveed@school.edu",salary:52000,joined:"2009-08-01",status:"Active"},
  {id:"TCH008",name:"Ms. Samina Kausar",subject:"Biology",dept:"Science",qual:"M.Sc Biology",exp:"11 years",contact:"0328-8888888",email:"samina@school.edu",salary:47000,joined:"2013-08-01",status:"On Leave"},
];
const ADMISSIONS_INIT = [
  {id:"ADM001",name:"Zaid Hussain",applied:"2024-03-01",cls:"Grade 7",status:"Pending",parent:"Mr. Hussain",contact:"0331-1111111",fatherCnic:"35201-1234567-1",motherCnic:"35201-7654321-8",photo:null},
  {id:"ADM002",name:"Sara Khan",applied:"2024-03-03",cls:"Grade 5",status:"Approved",parent:"Mrs. Khan",contact:"0332-2222222",fatherCnic:"35202-2345678-2",motherCnic:"35202-8765432-9",photo:null},
  {id:"ADM003",name:"Omar Farooq",applied:"2024-03-05",cls:"Grade 9",status:"Pending",parent:"Mr. Farooq",contact:"0333-3333333",fatherCnic:"35203-3456789-3",motherCnic:"35203-9876543-0",photo:null},
  {id:"ADM004",name:"Maryam Ali",applied:"2024-03-07",cls:"Grade 3",status:"Rejected",parent:"Mr. Ali",contact:"0334-4444444",fatherCnic:"35204-4567890-4",motherCnic:"35204-0987654-1",photo:null},
  {id:"ADM005",name:"Ibrahim Shah",applied:"2024-03-10",cls:"Grade 6",status:"Approved",parent:"Mr. Shah",contact:"0335-5555555",fatherCnic:"35205-5678901-5",motherCnic:"35205-1098765-2",photo:null},
];
const NOTICES_INIT = [
  {id:1,title:"Annual Sports Day",date:"2024-03-20",cat:"Event",body:"Annual sports day on March 25th. All students must participate.",priority:"High"},
  {id:2,title:"Mid-Term Exams Schedule",date:"2024-03-15",cat:"Academic",body:"Mid-term exams begin April 1st. Timetable on notice board.",priority:"High"},
  {id:3,title:"Eid Holiday Notice",date:"2024-03-10",cat:"Holiday",body:"School closed April 10–12 for Eid ul-Fitr.",priority:"Medium"},
  {id:4,title:"Parent-Teacher Meeting",date:"2024-03-05",cat:"Event",body:"PTM scheduled March 30th, 9 AM to 1 PM.",priority:"Medium"},
];
const HOMEWORK_INIT = [
  {id:"HW001",subject:"Mathematics",teacher:"Mr. Khalid",cls:"Grade 6",title:"Chapter 5 Exercise",deadline:"2024-03-20",submissions:18,total:25,status:"Active"},
  {id:"HW002",subject:"English",teacher:"Ms. Sadia",cls:"Grade 7",title:"Essay Writing",deadline:"2024-03-18",submissions:22,total:28,status:"Active"},
  {id:"HW003",subject:"Physics",teacher:"Mr. Asif",cls:"Grade 9",title:"Motion Problems",deadline:"2024-03-15",submissions:30,total:30,status:"Completed"},
  {id:"HW004",subject:"Computer Science",teacher:"Mr. Faisal",cls:"Grade 8",title:"HTML Project",deadline:"2024-03-25",submissions:5,total:26,status:"Active"},
];
const BOOKS_INIT = [
  {id:"BK001",title:"Mathematics Class 9",author:"Punjab Textbook Board",category:"Textbook",copies:15,available:8},
  {id:"BK002",title:"English Literature",author:"Oxford Press",category:"Literature",copies:10,available:10},
  {id:"BK003",title:"Physics Fundamentals",author:"Dr. Halliday",category:"Textbook",copies:8,available:3},
  {id:"BK004",title:"Urdu Adab",author:"Various Authors",category:"Literature",copies:12,available:12},
  {id:"BK005",title:"Computer Science A Level",author:"Cambridge",category:"Textbook",copies:6,available:1},
];
const LEAVE_INIT = [
  {id:"LV001",name:"Ms. Samina Kausar",type:"Sick Leave",from:"2024-03-11",to:"2024-03-15",days:5,reason:"Medical treatment",status:"Approved"},
  {id:"LV002",name:"Mr. Naveed Akhtar",type:"Casual Leave",from:"2024-03-20",to:"2024-03-21",days:2,reason:"Personal work",status:"Pending"},
  {id:"LV003",name:"Ms. Sadia Rehman",type:"Annual Leave",from:"2024-04-01",to:"2024-04-05",days:5,reason:"Family visit",status:"Pending"},
];
const SCHOOLS_INIT = [
  {id:"SCH001",name:"EduManage Academy",campus:"Main Campus",city:"Abbottabad",students:248,teachers:32,status:"Active",plan:"Premium",email:"admin@edumanage.pk",phone:"0992-123456",address:"Jinnah Road, Abbottabad",principal:"Mr. Irfan Siddiqui",founded:"2010",subscription:"2024-12-31"},
  {id:"SCH002",name:"Bright Future School",campus:"Mansehra Campus",city:"Mansehra",students:180,teachers:24,status:"Active",plan:"Basic",email:"info@brightfuture.pk",phone:"0997-234567",address:"Main Bazar, Mansehra",principal:"Ms. Ayesha Tariq",founded:"2015",subscription:"2024-09-30"},
  {id:"SCH003",name:"Excellence College",campus:"Haripur Campus",city:"Haripur",students:320,teachers:45,status:"Active",plan:"Enterprise",email:"contact@excellence.edu.pk",phone:"0995-345678",address:"College Road, Haripur",principal:"Dr. Naveed Khan",founded:"2008",subscription:"2025-03-31"},
];
const SCHOOL_USERS_INIT = [
  {id:1,name:"Mr. Irfan Siddiqui",role:"School Admin",email:"admin@school.edu",status:"Active",last:"2024-03-15",password:"admin123",studentId:null,cls:null},
  {id:2,name:"Mr. Khalid Mahmood",role:"Teacher",email:"khalid@school.edu",status:"Active",last:"2024-03-14",password:"teach123",studentId:null,cls:null},
  {id:3,name:"Ahmed Ali",role:"Student",email:"ahmed@email.com",status:"Active",last:"2024-03-13",password:"stud123",studentId:"STD001",cls:"Grade 6"},
  {id:4,name:"Ms. Nadia Pervaiz",role:"Accountant",email:"accounts@school.edu",status:"Active",last:"2024-03-12",password:"acc123",studentId:null,cls:null},
  {id:5,name:"Mr. Ali Hassan",role:"Parent",email:"parent@edumanage.pk",status:"Active",last:"2024-03-14",password:"parent123",studentId:"STD001",cls:"Grade 6"},
];
const DEMO_ACCOUNTS = [
  {role:"Super Admin", email:"superadmin@edumanage.pk",password:"super123", name:"Dr. Tahir Qureshi"},
  {role:"School Admin",email:"admin@edumanage.pk",      password:"admin123", name:"Mr. Irfan Siddiqui"},
  {role:"Teacher",     email:"teacher@edumanage.pk",    password:"teach123", name:"Mr. Khalid Mahmood"},
  {role:"Student",     email:"student@edumanage.pk",    password:"stud123",  name:"Ahmed Ali",studentId:"STD001"},
  {role:"Parent",      email:"parent@edumanage.pk",     password:"parent123",name:"Mr. Ali Hassan",studentId:"STD001"},
  {role:"Accountant",  email:"accounts@edumanage.pk",   password:"acc123",   name:"Ms. Nadia Pervaiz"},
];

const enrollChart=[{m:"Apr",s:180},{m:"May",s:185},{m:"Jun",s:182},{m:"Jul",s:190},{m:"Aug",s:210},{m:"Sep",s:230},{m:"Oct",s:228},{m:"Nov",s:235},{m:"Dec",s:233},{m:"Jan",s:240},{m:"Feb",s:245},{m:"Mar",s:248}];
const feeChart=[{m:"Oct",col:380,exp:320},{m:"Nov",col:410,exp:340},{m:"Dec",col:395,exp:310},{m:"Jan",col:425,exp:350},{m:"Feb",col:440,exp:360},{m:"Mar",col:460,exp:380}];
const attChart=[{d:"Mon",p:88},{d:"Tue",p:82},{d:"Wed",p:91},{d:"Thu",p:85},{d:"Fri",p:79}];
const perfChart=[{sub:"Math",avg:72},{sub:"Eng",avg:78},{sub:"Phy",avg:65},{sub:"Chem",avg:68},{sub:"Bio",avg:74},{sub:"CS",avg:81}];
const expPie=[{name:"Salaries",value:520},{name:"Utilities",value:57},{name:"Maintenance",value:28},{name:"Purchases",value:15}];
const activityLog=[
  {id:1,user:"Admin",action:"Added new student: Ahmed Ali",time:"2024-03-15 09:30",module:"Students"},
  {id:2,user:"Admin",action:"Updated fee record for STD005",time:"2024-03-15 10:15",module:"Fees"},
  {id:3,user:"Mr. Khalid",action:"Submitted grades for Grade 6 Math",time:"2024-03-15 11:00",module:"Exams"},
  {id:4,user:"Admin",action:"Approved admission ADM002",time:"2024-03-15 11:45",module:"Admissions"},
];
const EXPENSES_DATA=[
  {id:"EXP001",category:"Salaries",desc:"Staff Salaries - March",amount:520000,date:"2024-03-01",by:"Admin"},
  {id:"EXP002",category:"Utilities",desc:"Electricity Bill",amount:45000,date:"2024-03-05",by:"Admin"},
  {id:"EXP003",category:"Maintenance",desc:"Building Repair",amount:28000,date:"2024-03-10",by:"Admin"},
  {id:"EXP004",category:"Purchases",desc:"Stationery Purchase",amount:15000,date:"2024-03-12",by:"Admin"},
  {id:"EXP005",category:"Utilities",desc:"Water & Gas",amount:12000,date:"2024-03-15",by:"Admin"},
  {id:"EXP006",category:"Salaries",desc:"Staff Salaries - Feb",amount:510000,date:"2024-02-01",by:"Admin"},
  {id:"EXP007",category:"Maintenance",desc:"Plumbing Work",amount:18000,date:"2024-02-14",by:"Admin"},
  {id:"EXP008",category:"Purchases",desc:"Lab Equipment",amount:75000,date:"2024-02-20",by:"Admin"},
];
const ATT_DATA=[
  {cls:"Grade 6",present:22,absent:3,leave:1,total:26},{cls:"Grade 7",present:25,absent:2,leave:0,total:27},
  {cls:"Grade 8",present:20,absent:4,leave:2,total:26},{cls:"Grade 9",present:28,absent:1,leave:1,total:30},
  {cls:"Grade 10",present:23,absent:2,leave:0,total:25},{cls:"Grade 5",present:19,absent:3,leave:1,total:23},
];
const timetableData={Mon:["Math","English","Physics","—","Chemistry","Computer"],Tue:["English","Math","Biology","—","Urdu","Physics"],Wed:["Physics","Chemistry","Math","—","English","Biology"],Thu:["Computer","Urdu","English","—","Math","Chemistry"],Fri:["Biology","Physics","Urdu","—","Math","English"]};
const routes=[
  {id:"RT001",name:"Route A - North",driver:"Mr. Akram",vehicle:"Toyota Coaster",capacity:30,students:24,stops:"Main Bazar → Hospital → School",fare:1500,status:"Active"},
  {id:"RT002",name:"Route B - South",driver:"Mr. Bashir",vehicle:"Suzuki Bus",capacity:25,students:20,stops:"New Colony → Park → School",fare:1200,status:"Active"},
];
const rooms=[
  {id:"RM101",number:"101",type:"Single",hostel:"Boys Hostel",student:"Ahmed Ali",capacity:1,occupied:1,fee:8000,status:"Occupied"},
  {id:"RM102",number:"102",type:"Double",hostel:"Boys Hostel",student:"Bilal / Usman",capacity:2,occupied:2,fee:6000,status:"Occupied"},
  {id:"RM201",number:"201",type:"Single",hostel:"Girls Hostel",student:"Fatima Noor",capacity:1,occupied:1,fee:8000,status:"Occupied"},
  {id:"RM202",number:"202",type:"Double",hostel:"Girls Hostel",student:"—",capacity:2,occupied:0,fee:6000,status:"Available"},
];
const inventory=[
  {id:"INV001",name:"Desktop Computer",category:"Electronics",qty:45,available:38,condition:"Good",location:"Computer Lab",value:35000},
  {id:"INV002",name:"Projector",category:"Electronics",qty:8,available:6,condition:"Good",location:"Classrooms",value:55000},
  {id:"INV003",name:"Student Chair",category:"Furniture",qty:300,available:280,condition:"Good",location:"Classrooms",value:3500},
  {id:"INV004",name:"Lab Microscope",category:"Lab Equipment",qty:20,available:18,condition:"Good",location:"Biology Lab",value:25000},
];
const exams=[
  {id:"EX001",name:"Mid-Term Examination",session:"2023-2024",classes:"All",start:"2024-03-15",end:"2024-03-25",status:"Completed"},
  {id:"EX002",name:"Final Examination",session:"2023-2024",classes:"All",start:"2024-05-10",end:"2024-05-25",status:"Upcoming"},
];

function LoginScreen({onLogin,schoolUsers}) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [showPass,setShowPass]=useState(false);
  const su = schoolUsers||[];

  function doLogin() {
    if(!email.trim()||!password){setError("Please enter email and password.");return;}
    setError("");
    const em = email.trim().toLowerCase();
    for(let i=0;i<DEMO_ACCOUNTS.length;i++){
      const a=DEMO_ACCOUNTS[i];
      if(a.email.toLowerCase()===em&&a.password===password){
        onLogin({...a,pages:ROLE_PAGES[a.role]||["dashboard"]});return;
      }
    }
    for(let i=0;i<su.length;i++){
      const u=su[i];
      if(u.email.toLowerCase()===em&&u.password===password){
        if(u.status!=="Active"){setError(`Account is ${u.status}. Contact administrator.`);return;}
        onLogin({role:u.role,email:u.email,name:u.name,studentId:u.studentId||null,pages:ROLE_PAGES[u.role]||["dashboard"]});return;
      }
    }
    setError("Invalid email or password. Please try again.");
  }

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#1e293b 0%,#1e3a5f 50%,#1e293b 100%)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Segoe UI',sans-serif",padding:20}}>
      <div style={{width:"100%",maxWidth:940,display:"grid",gridTemplateColumns:"1fr 1fr",gap:0,borderRadius:20,overflow:"hidden",boxShadow:"0 25px 60px rgba(0,0,0,.4)"}}>
        <div style={{background:"linear-gradient(160deg,#2563eb,#1e40af)",padding:40,display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:40,marginBottom:12}}>🏫</div>
            <div style={{color:"#fff",fontSize:26,fontWeight:800,marginBottom:8}}>EduManage ERP</div>
            <div style={{color:"#93c5fd",fontSize:14,marginBottom:32}}>Complete School Management System</div>
            <div style={{display:"grid",gap:12}}>
              {["📊 Real-time Dashboard & Analytics","👨‍🎓 Student & Teacher Management","💰 Fee & Accounting System","🎓 Exams, Results & Report Cards","📚 Library, Hostel & Transport","📢 Communication & Notices"].map(f=>(
                <div key={f} style={{display:"flex",alignItems:"center",gap:10,color:"#bfdbfe",fontSize:13}}><span style={{color:"#34d399",fontSize:16}}>✓</span>{f}</div>
              ))}
            </div>
          </div>
          <div style={{color:"#60a5fa",fontSize:12,marginTop:24}}>© 2024 EduManage — Abbottabad, KPK</div>
        </div>
        <div style={{background:"#fff",padding:40,display:"flex",flexDirection:"column",justifyContent:"center"}}>
          <div style={{fontWeight:800,fontSize:22,color:C.dark,marginBottom:4}}>Welcome Back 👋</div>
          <div style={{color:C.muted,fontSize:13,marginBottom:24}}>Sign in to your account to continue</div>
          <div style={{marginBottom:12}}>
            <label style={{display:"block",fontSize:12,fontWeight:600,color:C.muted,marginBottom:4}}>Email Address</label>
            <Input value={email} onChange={e=>{setEmail(e.target.value);setError("");}} placeholder="Enter your email" onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
          </div>
          <div style={{marginBottom:8}}>
            <label style={{display:"block",fontSize:12,fontWeight:600,color:C.muted,marginBottom:4}}>Password</label>
            <div style={{position:"relative"}}>
              <Input type={showPass?"text":"password"} value={password} onChange={e=>{setPassword(e.target.value);setError("");}} placeholder="Enter your password" onKeyDown={e=>e.key==="Enter"&&doLogin()} style={{paddingRight:40}}/>
              <button onClick={()=>setShowPass(p=>!p)} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",fontSize:16,color:C.muted}}>{showPass?"🙈":"👁️"}</button>
            </div>
          </div>
          {error&&<div style={{color:C.danger,fontSize:12,marginBottom:8,padding:"8px 12px",background:"#fef2f2",borderRadius:7}}>{error}</div>}
          <button onClick={doLogin} style={{width:"100%",padding:11,background:C.primary,color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:700,cursor:"pointer",marginBottom:24,marginTop:8}}>Sign In →</button>
          <div style={{borderTop:"1px solid #e2e8f0",paddingTop:16}}>
            <div style={{fontSize:12,fontWeight:600,color:C.muted,marginBottom:10}}>🔑 Quick Login — Click to fill</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {DEMO_ACCOUNTS.map(a=>(
                <button key={a.role} onClick={()=>{setEmail(a.email);setPassword(a.password);setError("");}} style={{padding:"7px 10px",border:`1.5px solid ${ROLE_COLORS[a.role]}33`,borderRadius:8,background:ROLE_COLORS[a.role]+"0d",cursor:"pointer",textAlign:"left"}}>
                  <div style={{fontSize:11,fontWeight:700,color:ROLE_COLORS[a.role]}}>{a.role}</div>
                  <div style={{fontSize:10,color:C.muted,marginTop:1}}>{a.password}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(null);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [studentsList, setStudentsList] = useState(STUDENTS_INIT);
  const [teachersList, setTeachersList] = useState(TEACHERS_INIT);
  const [admissionsList, setAdmissionsList] = useState(ADMISSIONS_INIT);
  const [homeworkList, setHomeworkList] = useState(HOMEWORK_INIT);
  const [noticesList, setNoticesList] = useState(NOTICES_INIT);
  const [booksList, setBooksList] = useState(BOOKS_INIT);
  const [leaveList, setLeaveList] = useState(LEAVE_INIT);
  const [feesList, setFeesList] = useState([]);
  const [schoolsList, setSchoolsList] = useState(SCHOOLS_INIT);
  const [schoolUsers, setSchoolUsers] = useState(SCHOOL_USERS_INIT);

  if (!loggedIn) return <LoginScreen onLogin={setLoggedIn} schoolUsers={schoolUsers} />;

  const canAccess = (page) => (loggedIn?.pages || []).includes(page);
  const role = loggedIn?.role || "Student";

  return (
    <div style={{minHeight:"100vh",background:"#f1f5f9",fontFamily:"'Segoe UI',sans-serif"}}>
      {/* HEADER */}
      <div style={{background:"#fff",borderBottom:"1.5px solid #e2e8f0",padding:"12px 20px",display:"flex",alignItems:"center",gap:20,position:"sticky",top:0,zIndex:100}}>
        <div style={{fontSize:24,fontWeight:800,color:C.primary}}>🏫 EduManage</div>
        <div style={{flex:1}}/>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:13,fontWeight:600,color:C.dark}}>{loggedIn?.name}</div>
            <div style={{fontSize:11,color:C.muted}}>{role}</div>
          </div>
          <Av n={loggedIn?.name||"User"} sz={36}/>
          <Btn sm c={C.danger} onClick={()=>setLoggedIn(null)}>Logout</Btn>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"220px 1fr",gap:0,minHeight:"calc(100vh - 56px)"}}>
        {/* SIDEBAR */}
        <div style={{background:"#1e293b",padding:"12px 0",overflowY:"auto"}}>
          {loggedIn?.pages?.map(page => {
            const label = page === "dashboard" ? "📊 Dashboard" :
              page === "students" ? "👨‍🎓 Students" :
              page === "teachers" ? "👩‍🏫 Teachers" :
              page === "attendance" ? "📋 Attendance" :
              page === "fees" ? "💰 Fees" :
              page === "exams" ? "🎓 Exams" :
              page === "admissions" ? "📝 Admissions" :
              page === "homework" ? "📚 Homework" :
              page === "library" ? "📖 Library" :
              page === "communications" ? "📢 Communications" :
              page === "timetable" ? "📅 Timetable" :
              page === "accounting" ? "💳 Accounting" :
              page === "reports" ? "📈 Reports" :
              page === "transport" ? "🚌 Transport" :
              page === "hostel" ? "🏠 Hostel" :
              page === "inventory" ? "📦 Inventory" :
              page === "leave" ? "🏖️ Leave" :
              page === "certificates" ? "📜 Certificates" :
              page === "parent" ? "👨‍👩‍👧 Parent Portal" :
              page === "superadmin" ? "🔐 Super Admin" : "Page";

            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                style={{
                  width:"100%",
                  padding:"10px 16px",
                  textAlign:"left",
                  border:"none",
                  background:currentPage===page?C.primary+"20":"transparent",
                  color:currentPage===page?C.primary:"#94a3b8",
                  cursor:"pointer",
                  fontSize:13,
                  fontWeight:currentPage===page?700:400,
                  borderLeft:currentPage===page?`3px solid ${C.primary}`:"3px solid transparent"
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* MAIN CONTENT */}
        <div style={{padding:"20px",overflowY:"auto"}}>
          {currentPage === "dashboard" && <Dashboard feesList={feesList} studentsList={studentsList} teachersList={teachersList}/>}
          {currentPage === "students" && <Students list={studentsList} setList={setStudentsList}/>}
          {currentPage === "teachers" && <Teachers list={teachersList} setList={setTeachersList}/>}
          {currentPage === "attendance" && <Attendance stdList={studentsList}/>}
          {currentPage === "fees" && <Fees list={feesList} setList={setFeesList}/>}
          {currentPage === "exams" && <Exams/>}
          {currentPage === "admissions" && <Admissions list={admissionsList} setList={setAdmissionsList}/>}
          {currentPage === "homework" && <Homework list={homeworkList} setList={setHomeworkList}/>}
          {currentPage === "library" && <Library list={booksList} setList={setBooksList}/>}
          {currentPage === "communications" && <Communications list={noticesList} setList={setNoticesList}/>}
          {currentPage === "timetable" && <Timetable/>}
          {currentPage === "accounting" && <Accounting/>}
          {currentPage === "reports" && <Reports/>}
          {currentPage === "transport" && <Transport/>}
          {currentPage === "hostel" && <Hostel/>}
          {currentPage === "inventory" && <Inventory/>}
          {currentPage === "leave" && <LeaveManagement list={leaveList} setList={setLeaveList}/>}
          {currentPage === "certificates" && <Certificates studentsList={studentsList}/>}
          {currentPage === "parent" && <ParentPortal studentsList={studentsList} loggedIn={loggedIn} noticesList={noticesList}/>}
          {currentPage === "superadmin" && <Dashboard feesList={feesList} studentsList={studentsList} teachersList={teachersList}/>}
        </div>
      </div>
    </div>
  );
}

export default App;
