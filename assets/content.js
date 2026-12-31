/* All site content in one place. Every layout and the game's sign dialogs read from here.
   Source: Shaun's LinkedIn profile (linkedin.com/in/shaunkarani), read Dec 2026.
   txt  = the short line shown on the handheld when a sign is read
   html = the full page shown beside the device */
(function(){
const LI='https://www.linkedin.com/in/shaunkarani';
const POSTS=LI+'/recent-activity/all/';
window.SITE={
name:'Shaun Karani',
tagline:'CS and Math @ Princeton',
place:'New York City',
linkedin:LI,
stats:[['$80K+','raised for HackPrinceton'],['150','student leaders at Business Today\'s 50th'],['200+','students tutored in 14 countries'],['2×','hackathon wins']],
ticker:['SWE Intern @ LinkedIn, Feed Recommendations','Campus Growth @ Anthropic','Won Emory Hacks with KinVoice','1st place, LinkedIn Possibilities Hackathon','Technology Intern @ NBCUniversal (Peacock)','Quant Research @ Balyasny','Princeton CS, Class of 2027'],
stops:[
{mi:0,name:'Battery Park',sec:'About',
 txt:"I'm Shaun: CS and math at Princeton, Class of 2027, from New York City. Every ride started here, bike unlocked, river on the left.",
 html:`<p>I'm Shaun, a computer science and math student at Princeton (Class of 2027), from New York City.</p>
 <p>I landed on CS after six major switches. Along the way I've worked on recommendation systems at LinkedIn and Peacock, done quant and private-equity research at Balyasny, and spent a lot of time running things for other students: a hackathon, a conference, a private equity club.</p>
 <p>Before any of that I spent four years behind the register at Flushing Food Mart, and some of my favorite days as a kid on a blue bike going up the Hudson. This site is that ride.</p>
 <dl class="tl"><dt>2023 – 2027</dt><dd><b>Princeton University</b>B.S.E., Computer Science</dd><dt>Before</dt><dd><b>The Bronx High School of Science</b>New York City</dd></dl>`},
{mi:1,name:'Chambers St Footbridge',sec:'Now',
 txt:"Right now: last year at Princeton, Campus Growth at Anthropic, and fresh off winning Emory Hacks with KinVoice.",
 html:`<p>Under the white truss bridge, past the three bollards. What I'm up to at the moment.</p>
 <ul><li><b>Finishing at Princeton.</b> Final year of a B.S.E. in Computer Science.</li>
 <li><b>Campus Growth at Anthropic.</b> Scaling Claude at Princeton, spring and fall 2026.</li>
 <li><b>KinVoice.</b> Just won Emory Hacks with a tool that helps families and caregivers pass on how a loved one communicates.</li>
 <li><b>Vibe-a-thon.</b> Co-ambassador for Princeton's second one: more than half the room had never built anything, and the day ended with 20 projects.</li></ul>`},
{mi:3,name:'Chelsea Piers',sec:'Projects',
 txt:"Things I've built, lined up like boats at the pier: Comida, KinVoice, RADAR, and one empty slip for whatever's next.",
 html:`<p>Things I've built, lined up like boats at the pier.</p>
 <div class="cards">
 <div><b>COMIDA</b><span>Helping people facing food insecurity find food near them.</span><em>Community</em></div>
 <div><b>KINVOICE</b><span>For people whose way of speaking is only understood by those closest to them. A caregiver records one short conversation and does a little labeling, and KinVoice turns that into something a teacher, doctor or new caregiver can understand.</span><em>Winner, Emory Hacks 2026</em></div>
 <div><b>RADAR</b><span>Road Assessment and Damage Analysis for Repairs: a computer vision system that detects cracks and potholes in dashboard phone video. It maps each detection to a road segment and ranks Princeton's roads by observed damage, giving the town a basis for prioritizing repairs. Built on a YOLO26 object detection model (Ultralytics) trained on the RDD2022 road damage dataset on Princeton's Adroit cluster, with detections located by GPS and matched to New Jersey's public road map.</span><em>CEE 420, Princeton</em></div>
 <div class="new"><b>NEW</b></div>
 </div>`},
{mi:4.5,name:'Pier 84',sec:'Experience',
 txt:"Work, docked beside the big gray ship: LinkedIn, Anthropic, NBCUniversal, Balyasny, NYC DOT, and four years at Flushing Food Mart.",
 html:`<p>Work, docked beside the big gray ship.</p>
 <dl class="tl">
 <dt>Summer 2026</dt><dd><b>LinkedIn</b>Software Engineer Intern. Feed Recommendations.</dd>
 <dt>2026</dt><dd><b>Anthropic</b>Campus Growth. Scaling Claude at Princeton.</dd>
 <dt>Summer 2025</dt><dd><b>NBCUniversal</b>Technology Intern. Peacock: ML content recommendation and AI search; NBA on Peacock.</dd>
 <dt>Summer 2024</dt><dd><b>Balyasny Asset Management</b>Quantitative Research Summer Associate. Leveraged ETFs, semiconductors.</dd>
 <dt>Spring 2024</dt><dd><b>Code in Place</b>Student Instructor for Stanford's CS106A.</dd>
 <dt>Summer 2023</dt><dd><b>Balyasny Asset Management</b>Private Equity Summer Associate. Cybersecurity and LLMs.</dd>
 <dt>Summer 2022</dt><dd><b>NYC Department of Transportation</b>Data Science Intern. Hit-and-runs, Vision Zero.</dd>
 <dt>2018 – 2022</dt><dd><b>Flushing Food Mart</b>Cashier, stocker, attendant. Foundations.</dd>
 </dl>
 <h3 class="px">HONORS</h3>
 <ul><li>National Cybersecurity Scholarship Foundation Scholar, twice. Top 5% of 50,000 in CyberStart.</li>
 <li>DECA: two-time New York State Champion, North Atlantic Champion, ICDC qualifier.</li>
 <li>Congressional Debate: 3× national and 6× regional finalist, 2× Tournament of Champions qualifier.</li>
 <li>President's Volunteer Service Award (Gold), twice. 400+ hours.</li>
 <li>National Merit Commended Scholar; AP Scholar with Distinction.</li></ul>`},
{mi:6,name:'Riverside Park',sec:'Campus',
 txt:"The long shady stretch: Business Today, HackPrinceton, Princeton Private Equity, career advising, and 200+ students tutored.",
 html:`<p>The long, shady stretch. What I've run and joined at Princeton and beyond.</p>
 <dl class="tl">
 <dt>Business Today</dt><dd>Assistant Director of Student Relations. Ran the 50th International Conference: 150 student leaders, picked from tens of thousands of applicants, with business executives for three days.</dd>
 <dt>HackPrinceton</dt><dd>Operations, then Director of Partnerships. Raised over $80,000 from partners like Capital One, D. E. Shaw and Google Cloud Security, and helped build New to Tech for first-time hackers.</dd>
 <dt>Career Development</dt><dd>Peer Career Adviser. Workshops on resumes, networking, and breaking into tech and finance.</dd>
 <dt>Y Combinator</dt><dd>Built the Princeton connection and led 50 students to Startup School East in Boston.</dd>
 <dt>Schoolhouse.world</dt><dd>Volunteer SAT tutor for 200+ students in 14 countries.</dd>
 <dt>EcoReps</dt><dd>Sustainability lead. Ran a campus clothing swap.</dd>
 <dt>Congressional Clash</dt><dd>Director since 2021. Debate tournaments for high-schoolers where every registration dollar goes to Doctors Without Borders.</dd>
 </dl>
 <p class="chips"><span>Princeton Private Equity</span><span>Daily Princetonian</span><span>Outdoor Action</span><span>Tower Club</span><span>Engineering Adviser</span><span>U-Store Board of Trustees</span></p>`},
{mi:10,name:'Little Red Lighthouse',sec:'Writing',
 txt:"Notes from under the great gray bridge. Every May I write up the year: what I ran, what I built, what changed.",
 html:`<p>Notes from under the great gray bridge. Every May I write up the year.</p>
 <div class="posts">
 <a href="${POSTS}" target="_blank" rel="noopener"><small>NOV 2026</small><b>We won Emory Hacks</b><span>"We built KinVoice because we believe everyone deserves to be understood, however they speak."</span></a>
 <a href="${POSTS}" target="_blank" rel="noopener"><small>MAY 2025</small><b>Wrapping up my second year at Princeton</b><span>"Officially declared a major in Computer Science (after six major switches!). Found a strong sense of direction and community this semester."</span></a>
 <a href="${POSTS}" target="_blank" rel="noopener"><small>MAY 2024</small><b>As my first year at Princeton comes to a close</b><span>"It was amazing to compete in my first hackathon after running one."</span></a>
 </div>`},
{mi:11,name:'Inwood',sec:'Contact',
 txt:"End of the path. Dock the bike and say hello. I'm easiest to reach on LinkedIn.",
 html:`<p>End of the path. Dock the bike and say hello. I'm always up for talking about startups, recommendation systems, hackathons, or the best stretch of the greenway.</p>
 <p class="links"><a href="${LI}" target="_blank" rel="noopener">LinkedIn</a></p>`}
]};

SITE.page=i=>{const s=SITE.stops[i];return `<p class="kick">MILE ${s.mi} &middot; ${s.name.toUpperCase()}</p><h2>${s.sec}</h2>${s.html}`};
SITE.resume=`SHAUN KARANI
New York City  |  linkedin.com/in/shaunkarani

EDUCATION
  Princeton University                           2023 - 2027
    B.S.E., Computer Science
  The Bronx High School of Science

EXPERIENCE
  LinkedIn                                       Summer 2026
    Software Engineer Intern, Feed Recommendations
  Anthropic                                             2026
    Campus Growth, scaling Claude at Princeton
  NBCUniversal                                   Summer 2025
    Technology Intern, Peacock: ML recommendations,
    AI search, NBA on Peacock
  Balyasny Asset Management                      Summer 2024
    Quantitative Research Summer Associate
  Code in Place (Stanford CS106A)                Spring 2024
    Student Instructor
  Balyasny Asset Management                      Summer 2023
    Private Equity Summer Associate
  NYC Department of Transportation               Summer 2022
    Data Science Intern, Vision Zero
  Flushing Food Mart                             2018 - 2022
    Cashier, stocker, attendant

PROJECTS
  Comida     Helps people facing food insecurity find food
  KinVoice   Makes a loved one's way of speaking
             understandable to anyone. Won Emory Hacks 2026
  RADAR      Computer vision that finds potholes from a
             dashboard phone and ranks roads for repair

LEADERSHIP
  Business Today     Asst. Director, Student Relations
  HackPrinceton      Director of Partnerships, raised $80K+
  Princeton Private Equity                     Co-founder
  Career Development                  Peer Career Adviser
  The Congressional Clash                        Director

HONORS
  National Cybersecurity Scholar (2x), top 5% of 50,000
  DECA: 2x NY State Champion, North Atlantic Champion
  Congressional Debate: 3x national finalist
  President's Volunteer Service Award, Gold (2x)
`;
})();
