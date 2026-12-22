const tag=(t,c='')=>`<span class="tag ${c}">${t}</span>`;
const btn=(t,h='lab',c='')=>`<a class="btn ${c}" href="#${h}">${t}</a>`;
const card=(x,c='')=>`<div class="card ${c}">${x}</div>`;
const row=(a,b,d='')=>`<div class="row"><div><b>${a}</b><small>${d}</small></div>${b}</div>`;
const list=a=>`<div class="list">${a.join('')}</div>`;
const grid=a=>`<div class="grid">${a.join('')}</div>`;
const split=(a,b)=>`<div class="split"><div class="grid" style="grid-template-columns:1fr">${a}</div><div class="grid" style="grid-template-columns:1fr">${b}</div></div>`;
const stat=(l,v,n)=>card(`<small>${l}</small><div class="big">${v}</div><small>${n}</small>`);
const bar=n=>`<div class="bar"><i style="width:${n}%"></i></div>`;
const prac=(m,s,t,d,time,b,c='')=>card(`<div class="row">${tag(m)}${tag(s)}</div><h3>${t}</h3><small>${d}</small><div class="row"><small>${time}</small>${b}</div>`,c);
const badges=a=>grid(a.map(([t,d])=>card(`<b>${t}</b><small>${d}</small>`)));

const S={
dashboard:['Student Dashboard',btn('Open Virtual Lab'),
 card(row('<span class="big">Assalam-o-Alaikum, Ayesha</span>',btn('Browse Practicals','library','ghost')+btn('Resume Lab 10.4'),'You have completed 58% of your Class 10 practical syllabus.'))+
 grid([stat('Practicals Completed','14 / 24','+3 this week'),stat('Average Score','88.5%','Top 15% in Class 10'),stat('Current Level','Level 3','1,420 / 1,800 XP'),stat('Lab Practice Streak','6 Days','4.5 hrs this week')])+
 split(card(`<h2>Learning Progress</h2><div class="chart">${[35,50,25,65,45,70,30].map((n,i)=>`<div>${n}m<i style="height:${n*2}px"></i>${'Mon Tue Wed Thu Fri Sat Sun'.split(' ')[i]}</div>`).join('')}</div>`)+
  card('<h2>Recently Attempted Practicals</h2>'+list([row('10.3 Sum of First 10 Natural Numbers',tag('94 / 100','g'),'Completed yesterday'),row('10.4 Factorial Using For Loop',tag('75% In Progress','y'),'Edited 2 hours ago'),row('9.8 HTML5 Student Registration Form',tag('92 / 100','g'),'Completed 3 days ago')])),
  card('<h3>Factorial Using For Loop</h3>'+bar(75)+row('75% Complete',btn('Continue Lab')))+
  card('<h3>Achievement Badges</h3>'+badges([['First Compile','C Lab 10.1'],['Loop Master','5 Loop Labs'],['Bug Hunter','Fixed 10 errors'],['Array Pro 🔒','Level 4']]))+
  card('<h3>Recommended Next</h3>'+list([row('Find Largest Element in an Array',btn('Start'),'Class 10 · 25 min'),row('11.2 Logic Gates &amp; Truth Tables',btn('Start'),'Class 11 · 25 min')])))],

lab:['Practical 10.4: Factorial Using For Loop',btn('Run Code','lab','ghost')+btn('Submit Practical','assess'),
 `<div class="grid">${card('<h3>Lab Guide</h3><p>Read a positive integer n and calculate n! using a for loop.</p><b>Objectives</b><small>✓ Initialize accumulators<br>✓ Use a counter-controlled loop<br>○ Handle n = 0</small><b>Expected Output</b><pre>Enter a positive integer: 5\nFactorial of 5 = 120</pre>')}
 ${card(`<h3>factorial.c</h3><pre>#include &lt;stdio.h&gt;

int main() {
    int n = 5, i;
    long fact = 0; // Check initial value
    if (n &lt; 0) {
        printf("Error: Negative number\\n");
    } else {
        for (i = 1; i &lt;= n; ++i) {
            fact *= i;
        }
        printf("Factorial of %d = %ld\\n", n, fact);
    }
    return 0;
}</pre><div>${tag('Logic Warning','y')}</div><pre>Factorial of 5 = 0</pre><small>Test cases: 2 / 3 passed · Est. score 75 / 100</small>`)}
 ${card('<h3>AI Lab Assistant</h3>Lab Progress 75%'+bar(75)+'<p><b>Why is my output always 0?</b></p><p>Line 5 sets fact to 0. Anything multiplied by zero stays zero.</p><small>Hint: which number leaves a value unchanged when multiplied?</small><input placeholder="Ask AI Lab Assistant...">')}</div>`],

syllabus:['Class &amp; Syllabus Selection',btn('Open Virtual Lab'),
 card('<h2>Select Your Class &amp; Board</h2><select><option>Punjab Board (BISE)</option><option>FBISE</option></select>'+grid([['Class 9','Flowcharts, HTML5, Excel','12 / 12'],['Class 10','C, Loops, Arrays, Functions','14 / 24'],['Class 11','Logic Gates, Office, Networks','4 / 18'],['Class 12','Databases, SQL, C++ OOP','0 / 22']].map(([a,b,c],i)=>card(`<h3>${a}</h3><small>${b}</small><b>${c} Completed</b>`,i==1?'active':''))))+
 `<div class="grid">${card('<h3>Chapters</h3>'+list([['Class 9 · Ch 5: Website (HTML)','6 / 6 ✓'],['Class 10 · Ch 2: Conditional Logic','6 / 6 ✓'],['Class 10 · Ch 3: Loop Structures','4 / 6 Active'],['Class 11 · Ch 3: Logic Gates','4 / 8 🔒'],['Class 10 · Ch 5: Functions','0 / 4 🔒']].map(([a,b])=>row(a,'',b))))}
 ${prac('Class 9','Completed 92%','9.5 HTML Timetable &amp; Hyperlinks','Tables, rowspan, colspan and links.','20 min',btn('Review Lab'))}${prac('Class 10','In Progress','10.4 Factorial Using For Loop','Compute n! and handle zero.','20 min',btn('Resume Lab'),'active')}${prac('Class 11','Unlocked','11.2 Logic Gates &amp; Truth Tables','Verify gate outputs.','25 min',btn('Start Practical'))}${prac('Class 11','Recommended','11.5 MS Access Student Query','Run SELECT criteria queries.','30 min',btn('Start Practical'))}</div>`],

library:['Practical Library',btn('Open Virtual Lab'),
 card('<input placeholder="Search practicals by title, C programming, HTML...">')+
 grid([['Class 10','In Progress','10.4 Factorial Using For Loop','Factorial with input validation.','20 min','Continue'],['Class 9','Completed 92%','9.5 HTML Timetable &amp; Links','Weekly timetable with HTML tables.','20 min','Review Lab'],['Class 9','Unlocked','9.6 Result Sheet with Formulas','SUM, AVERAGE and IF formulas.','20 min','Start Practical'],['Class 11','AI Recommended','11.2 Logic Gates &amp; Truth Tables','AND, OR, NOT, NAND and XOR.','25 min','Start Practical'],['Class 11','Unlocked','11.5 MS Access Student Query','Primary keys and queries.','30 min','Start Practical'],['Class 10','🔒 Level 4','10.7 Array Bubble Sort','Nested loops and swapping.','35 min','Locked']].map(p=>prac(...p.slice(0,5),p[5]=='Locked'?tag('🔒 Locked'):btn(p[5]))))],

assistant:['AI Lab Assistant',btn('Back to Lab 10.4'),
 `<div class="split" style="grid-template-columns:1fr 2fr">${card('<h3>10.4 Factorial Using For Loop</h3><small>The Debugging Agent reads your code and errors to give hints without spoiling the answer.</small><b>Why 0! equals 1</b><small>Start with fact = 1.</small><b>Integer overflow tip</b><small>Use unsigned long long above 12!.</small>')}
 ${card('<p><b>Ayesha:</b> When I enter 5, it prints "Factorial of 5 = 0". Why?</p><p><b>Agent:</b> Your loop syntax is right. On line 5 you started with long fact = 0.</p><p class="tag">Hint: trace fact = 0 * 1</p><div>'+tag('How does ++i work?')+' '+tag('What if the user enters 0?')+'</div><input placeholder="Ask about your code..."><button class="btn">Ask AI</button>')}</div>`],

assess:['Assessment &amp; Results',btn('Retry Practical','lab','ghost')+btn('Unlock Next Level','levels'),
 card(row('Practical 10.4: Factorial Using For Loop','<span class="big">92 / 100</span>','Passed · Completion 100%'))+
 card('<h2>Automated Test Case Breakdown</h2>'+list([['#1 Standard Input (n = 5)','25 / 25','Expected 120 · Actual 120'],['#2 Boundary Input (n = 0)','25 / 25','Expected 1 · Actual 1'],['#3 Large Input (n = 15)','17 / 25','Minor overflow warning'],['Code Style &amp; Readability','25 / 25','Clean indentation and naming']].map(([a,b,d])=>row(a,tag(b,b<'2'?'y':'g'),d))))+
 grid([card('<h3>Strengths</h3><p>Fixed initialization (fact = 1).<br>Guards negative input.<br>Zero compiler warnings.</p>'),card('<h3>Improvement Areas</h3><p>Use unsigned long long.<br>Comment the n = 0 case.</p><b>Next: 10.5 Multiplication Table</b>')])],

levels:['Levels &amp; Achievements',tag('1,420 XP Earned'),
 grid([['Beginner','HTML, spreadsheets, basic C',100],['Intermediate','Logic, loops, functions',65],['Advanced 🔒','Sorting, SQL joins, C++ OOP',8]].map(([a,b,n],i)=>card(`<h3>${a}</h3><small>${b}</small>${bar(n)}`,i==1?'active':'')))+
 card('<h2>Achievement Badges</h2>'+badges([['First Compile','Zero-error C build'],['Loop Master','5 loop labs solved'],['Bug Hunter','Fixed 10 logic bugs'],['SQL Architect 🔒','Complete 3 DB labs']]))+
 grid([card('<h3>Completed History</h3>'+list([row('10.4 Factorial',tag('92 · +150 XP','g')),row('10.3 Sum of Natural Numbers',tag('94 · +120 XP','g'))])),card('<h3>Unlock Level 4</h3><p>Complete 2 more Intermediate practicals (380 XP needed).</p>'+btn('Start Multiplication Table Lab'))])],

progress:['Student Progress &amp; Analytics',tag('Class 10 · Term 2'),
 grid([stat('Syllabus Completion','58%','14 of 24 practicals'),stat('Average Score','88.5%','+4.2% vs last month'),stat('Weekly Lab Time','5.2 hrs','12 AI hints resolved')])+
 split(card('<h2>Assessment Score History</h2>'+list([row('10.4 Factorial Using For Loop',tag('92 / 100','g'),'Dec 21'),row('10.3 Sum of Natural Numbers',tag('94 / 100','g'),'Dec 19'),row('10.2 Switch-Case Grade Calculator',tag('78 / 100','y'),'Dec 15')])),card('<h3>Weak Topics</h3>'+row('Pointer &amp; Array Indexing',tag('68%','r'),'Off-by-one errors')+row('Switch-Case Break',tag('78%','y'),'Missed break in 10.2')))],

teacher:['Teacher Dashboard',btn('Manage Classes &amp; Labs','settings'),
 grid([stat('Registered Students','128','4 Classes (9–12)'),stat('Active Today','94','73% active'),stat('Avg Class Performance','82.4%','+3.1% this term'),stat('Struggling Students','11','Needs attention')])+
 card(`<h2>Student Performance Overview</h2><small>Class 10 · Section A</small><div class="scroll"><table><tr><th>Student<th>Labs<th>Avg<th>Current Topic<th>Status</tr>${[['Ayesha Tariq','14 / 24','88.5%','Factorial Loop','On Track','g'],['Bilal Ahmed','8 / 24','54.0%','Switch-Case','Struggling','r'],['Zainab Fatima','16 / 24','93.0%','Nested Loops','Top Performer','g'],['Usman Ali','10 / 24','69.5%','While Loop','Needs Help','y']].map(([a,b,c,d,e,f])=>`<tr><td>${a}<td>${b}<td>${c}<td>${d}<td>${tag(e,f)}</tr>`).join('')}</table></div>`)],

settings:['Teacher Settings &amp; Class Management','<button class="btn">Export Reports (CSV)</button>',
 card(row('<span>Manage Classes</span>','<button class="btn ghost">+ Add Class</button>')+grid([card(row('Class 10 · Section A',tag('Active','g'),'34 Students · 24 Practicals')),card(row('Class 12 · ICS Part II',tag('Active','g'),'28 Students · 22 Practicals'))]))+
 card('<h2>Practical Content &amp; AI Monitoring</h2>'+list([['Socratic AI Hint Mode','Never reveal full solutions.'],['Real-Time Activity Alerts','Alert after 3+ failed test runs.'],['Auto-Unlock at 80%','Promote students who pass.']].map(([a,b])=>row(a,'<input type="checkbox" checked style="width:auto">',b))))]
};

const student={dashboard:'Dashboard',lab:'Virtual Lab',syllabus:'Class & Syllabus',library:'Practical Library',assistant:'AI Assistant',assess:'Assessments',levels:'Levels & Badges',progress:'My Progress'};
const staff={teacher:'Teacher Dashboard',settings:'Teacher Settings',library:'Practical Catalog',dashboard:'Student View'};

const login=`<section class="screen" id="s-login"><div class="login">
<div class="hero"><b>VirtuLab</b><h2>Practice real computer science labs, guided by AI.</h2><p>Write code, build web pages, analyze spreadsheets and debug with AI hints aligned to Pakistani Board syllabi.</p><p><b>Interactive Multi-Mode Workspace</b><br>C/C++, HTML, documents and spreadsheets.</p><p><b>Agentic AI Lab Assistant</b><br>Explains errors simply, without spoilers.</p></div>
<form class="card form" onsubmit="event.preventDefault();location.hash=this.role.value"><h2>Sign In</h2>
<label>Select role<select name="role"><option value="dashboard">Student (Class 9–12)</option><option value="teacher">Teacher (Lab Instructor)</option></select></label>
<label>Email address<input type="email" value="ayesha.tariq@student.edu.pk"></label>
<label>Password<input type="password" value="password1234"></label>
<button class="btn">Sign In to VirtuLab</button></form></div></section>`;

document.getElementById('app').innerHTML=login+Object.entries(S).map(([id,[title,actions,body]])=>{
 const t=id=='teacher'||id=='settings';
 const nav=Object.entries(t?staff:student).map(([k,v])=>`<a class="${k==id?'on':''}" href="#${k}">${v}</a>`).join('');
 return `<section class="screen" id="s-${id}"><aside><b>VirtuLab</b>${nav}<a class="user" href="#login">${t?'Prof. Mansoor Khan':'Ayesha Tariq'}<small>Log out</small></a></aside><main><header><h1>${title}</h1><div class="row">${actions}</div></header><div class="body">${body}</div></main></section>`;
}).join('');

function show(){
 const el=document.getElementById('s-'+location.hash.slice(1))||document.getElementById('s-login');
 document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s==el));
 scrollTo(0,0);
}
addEventListener('hashchange',show);show();
