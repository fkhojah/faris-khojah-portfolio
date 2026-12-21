function zinePages(volume,count){
 return Array.from({length:count},(_,index)=>['footnotes/v'+volume+'-'+String(index+1).padStart(2,'0'),'FOOTNOTES · Volume '+volume+' · Page '+(index+1)])
}
// A study's preview and its reader can each be the first point of entry.
// Source page numbers refer to the original presentation, poster or sketchbook.
const studies = [
 {
  id:'steelcase', title:'Steelcase × UT', coverTitle:'Steelcase', area:'AI and workplace design', year:'2026', course:'UT 430', place:'University of Michigan',
  type:'Speculative design study by a team of four Urban Technology students',
  role:'I interviewed students outside the class, helped plan prototyping workshops and built a working desk divider. My design proposal used forms found in nature to signal when AI was active. I also co-wrote the research paper.',
  hero:'whiteboard.jpg', alt:'Our team comparing the time horizon and level of AI use for each workspace scenario',
  headline:'In my senior studio (UT 430), I partnered with Steelcase, a workplace furniture manufacturer, to explore what designers might need from their workspaces as AI becomes part of daily work in 2045.',
  intro:'Steelcase designs and manufactures furniture for offices, classrooms and healthcare settings. In my senior studio at the University of Michigan, I partnered with Steelcase to explore how the company could prepare for 2045. My team imagined a design studio where AI could help turn a conversation into a prototype. What would the tables, desks and dividers in that room need to do?',
  sources:{label:'View selected slides',pages:[
   ['early-question','Early presentation · Slide 2 · The original workspace hypothesis'],
   ['early-direction','Early presentation · Slide 11 · The shift to speculative design'],
   ['s-17','Slide 17 · The question for Steelcase'],
   ['s-18','Slide 18 · Our research question for 2045'],
   ['s-21','Slide 21 · Comparing three levels of AI use in the same year'],
   ['s-24','Slide 24 · Two directions for prototyping']
  ]},
  parts:[
   ['A workplace on campus','The layout of Taubman College’s Urban Technology studio resembles the collaborative workplaces in our research. It also gave me a place to observe different kinds of work side by side. In the time-lapse I filmed, students work alone at desks just a few feet from a group discussion.',[],'film'],
   ['What the interviews revealed','The team conducted ten interviews with students, faculty and administrators, surveyed students and spoke with design professionals. Noise came up most often. Participants also wanted to build prototypes faster and rearrange their workspaces as their activities changed. Those needs guided the workshops I helped plan.',[
    ['quiet.webp','Individual work at the edge of a shared studio'],
    ['board.webp','A group gathering around the whiteboard during my observation film']
   ],'boards'],
   ['Three versions of 2045','At first, we were looking for ways to make the studio smarter. Could the room help people work together more efficiently? In the workshops I helped plan, my team imagined the same activities in 2045 with three levels of AI use, from minimal assistance to extensive automation.',[
    ['workshop.webp','Sorting ideas from our workshops into scenarios'],
    ['matrix.webp','Each colored square represents a different level of AI use in 2045']
   ],'matrix'],
   ['The risk of feeling watched','One idea on our workshop board was to track movement through the studio so the room could respond to people. An expert described a different project where large cameras felt intrusive. It brought up a problem with our own ideas. The smarter we made the room, the harder it was to tell what it knew about you.',[],'enquiry'],
   ['A signal in the leaves','I imagined a studio that felt alive, where you could tell what the technology was doing by watching the plants around you. I proposed a leaf that would change shape when AI became active. The team also explored sensing movement without cameras. A signal could make the system easier to read, but we still had to decide what information it needed.',[
    ['tree.jpg','Studies of natural forms as indicators of AI activity'],
    ['model.jpg','Reviewing a physical model with a collaborator']
   ],'pondStudy'],
   ['A boundary at the desk','One interviewee imagined a bubble that could separate a workspace from the noise around it. The team developed The Nautilus, a canopy that could close around a desk. I built a divider with movable leaves to explore visual privacy. A person could adjust how much of the desk was visible while staying in the same room.',[
    ['shell.webp','The Nautilus, a concept for an adjustable enclosure'],
    ['leaf.webp','Leaf divider · A physical screen for a desk, separate from the AI signal']
   ],'drawings enclosure'],
   ['From a physical model to a digital one','One participant described the difficulty of translating work made on paper into a digital format. We sketched a station where a designer could scan a physical model, work with it digitally and project it at a different scale. The designer could keep working by hand and bring a digital version to a group critique.',[
    ['projector.webp','A team sketch tracing a model from the scanner to a projection']
   ],'wide'],
   ['Group work at The Pond','The Pond is a shared table concept. During a discussion, AI would map ideas as connected bubbles on the tabletop. Anyone at the table could swipe one aside to start a prototype. We simulated that interaction by projecting the interface onto a physical model.',[
    ['pond.jpg','Concept drawing for The Pond and its tabletop interface'],
    ['studioTest.webp','A projection study simulating how the table would work']
   ],'pond'],
   ['Two directions for Steelcase','The work gave Steelcase two possibilities to consider. A shared surface could speed up the move between a physical model and a digital file. Furniture could also communicate when an AI system was active. The prototypes let us demonstrate both ideas, while the question of how people would interpret those signals remains open.',[]]
  ],
  album:'Studio observations and models',
  photos:[
   ['table.webp','A group meeting at the shared tables, from my studio film'],
   ['quiet.webp','Individual work beside the group tables'],
   ['board.webp','A discussion moves to the whiteboard'],
   ['hub.webp','Individual desks along the studio windows'],
   ['studio.jpg','Setting up the tabletop projection for The Pond'],
   ['group.jpg','Comparing ideas at the studio wall'],
   ['team.jpg','Looking over the nature-inspired studies'],
   ['notes.webp','Sorting ideas for different studio activities'],
   ['projector.webp','Team study for moving a physical model into a digital workspace']
  ],
  credit:'Team project with Elijah Stowell, Pranav Boopalam and Ty Anderson. The scenarios, concept drawings and prototypes were collaborative work.'
 },
 {
  id:'detroit', title:'A New Way for Detroiters', area:'Public services and AI', year:'2026', course:'UT 360', place:'Detroit',
  type:'Service design proposal for Detroit’s Department of Neighborhoods',
  role:'I proposed converting vacant buildings into neighborhood offices that could also host community events. I designed a way for staff to use AI to draft reports while talking face-to-face with residents.',
  hero:'district.jpg', alt:'A resident arrives at a proposed Neighborhood City Hall in our team’s storyboard',
  headline:'Detroit piloted an AI phone assistant in two districts. My team studied how residents could speak directly to city staff, report a problem and track the city’s response.',
  intro:'Detroit’s district managers field calls about blight while organizing community groups and handling complex cases. The city tested an AI phone assistant to help manage those calls. My team studied how to make reporting easier for residents and reduce the time staff spend entering each case.',
  sources:{label:'View selected slides',pages:[
   ['d-5','Slide 5 · Detroit’s twelve-week EMILY pilot'],
   ['d-6','Slide 6 · Our initial question about public services'],
   ['d-8','Slide 8 · What we heard in interviews'],
   ['d-13','Slide 13 · Neighborhood City Halls'],
   ['d-21','Slide 21 · Staff review and approval of an AI draft'],
   ['d-25','Slide 25 · Proposed benchmarks for a future pilot']
  ]},
  parts:[
   ['Who should talk to the AI?','Detroit piloted EMILY for twelve weeks in Districts 2 and 3. It logged calls and passed complex issues to district managers. My team started by asking how a resident could trust an AI assistant. In one of four interviews, a resident drew a useful distinction. She was open to help finding the right service, provided she could still reach a person. She also wanted staff to verify anything AI produced.',[]],
   ['Neighborhood City Halls','That distinction changed where we put the technology. A resident could walk in and talk to an employee. AI would help the employee with the paperwork. The team proposed three or four offices per district. I suggested renovating vacant houses and other buildings within walking distance, particularly for older neighbors and people with limited internet access. A resident could report a problem during the day and return for a community meeting in the same room that evening.',[
    ['morning.webp','Daytime plan with worktables, a lounge and a play area'],
    ['event.webp','After-hours plan with seating and a stage for a neighborhood event']
   ],'plans'],
   ['Reporting a street hazard','The team’s storyboard follows Ron, a fictional resident who spots a missing manhole cover and walks to his nearest office. I wanted the employee to be able to look at Ron while listening, without missing the details a repair crew would need.',[
    ['problem.webp','Ron discovers the open manhole in our team’s storyboard'],
    ['desk.jpg','At the front desk, he gives the location of the hazard']
   ],'boards'],
   ['Staff review before submission','I proposed running AI in the background on a tablet. As Ron explains the problem, the tablet organizes the details into a draft. Ron and the employee check it together. Only after the employee corrects any errors and approves the report does it enter the city’s database.',[
    ['service.jpg','Ron and the employee review the report together']
   ],'service'],
   ['From the district office to the repair team','A missing cover presents an immediate hazard. Our service blueprint traces the escalation to the district manager, the handoff to the repair team and the updates Ron would receive. The system would flag cases still open after two weeks.',[
    ['blueprint.webp','Service blueprint for a missing manhole cover, from discovery through follow-up']
   ],'wide'],
   ['Following up with residents','Residents could opt into text messages when the status of a report changed. I proposed updates every two weeks for unresolved cases. The sample texts below show how that could work for a pothole report.',[
    ['barricade.webp','A temporary barrier in the manhole storyboard'],
    ['updates.webp','Proposed text updates for a pothole repair']
   ],'messages'],
   ['How close is a neighborhood office?','Choosing a physical service meant that access depended on the location of each office. The team set a target of putting more than 80% of Detroiters within a ten-minute walk. For staff, the goal was to file a ticket in under three minutes on average after a conversation. Both were targets for evaluating the proposal.',[]]
  ],
  album:'City hall studies and storyboards',
  photos:[
   ['brick.webp','Building concepts from our team’s adaptive reuse study'],
   ['play.webp','An alternative floor plan for recreation after hours'],
   ['entry.webp','An early sketch of a hazard in the street'],
   ['office.webp','The walk to the district office'],
   ['discussion.webp','Early storyboard study of a conversation inside the office'],
   ['blueprint.webp','The in-person reporting process, from discovery to resolution']
  ],
  credit:'Neighborhood City Halls is a studio proposal. My teammates created the architectural drawings and illustrated Ron’s visit.'
 },
 {
  id:'footnotes', title:'FOOTNOTES', area:'Crosswalk safety', year:'2025', course:'Design and Urban Inquiries', place:'Ann Arbor',
  type:'Crosswalk field study · Ann Arbor',
  roleLabel:'Project team', role:'Faris Khojah, Tyler Spitzer-Wu, Mark Kerekes and Rio Tanabe. Together we documented the crossing, grouped the observations and developed design proposals for the site.',
  hero:'footnotes/v1-01.webp', alt:'FOOTNOTES, volume one of the team’s crosswalk study',
  headline:'Who uses a crosswalk, and what do they do before stepping into the street? My team turned observations of 134 people in Ann Arbor into two zines about pedestrian safety.',
  intro:'At a busy campus crosswalk, some people stopped to look both ways. Others stepped off the curb without looking up. In two zines, my team explored how pedestrians and drivers share responsibility for a safe crossing and what street designers can do to help.',
  sources:{label:'Read Volume 1',pages:zinePages(1,20)},
  parts:[
   ['Volume 1 · At the curb','Our site was the crosswalk on North University Avenue between Fletcher and Church, beside the Central Campus Transit Center. After an initial visit, we used field observations, photos and video to record six things about each person crossing the street. We noted where they looked, their pace, approximate age, group size, use of bikes or scooters and use of technology.',[
    ['footnotes/v1-04.webp','The site and six observation criteria'],
    ['footnotes/v1-07.webp','Glances and walking speeds at the crossing']
   ],'zinePair'],
   ['Who looked up?','We grouped recurring behaviors into six archetypes. Of the 134 people we observed, 23 fit none of them. The largest group consisted of 37 students walking alone while listening to music, looking at a screen or taking a call. Within that group, 40.5% crossed without a visible glance at traffic.',[],'crossCounts'],
   ['Volume 2 · A close call','For the second zine, we wrote a fictional story for each archetype. Ava steps into the street against the light. A driver swerves. What could have helped either of them notice the danger sooner?',[
    ['footnotes/v2-04.webp','Ava’s story, based on the Digitally Consumed Student archetype'],
    ['footnotes/v2-05.webp','Ideas for changing what drivers and pedestrians see']
   ],'zinePair'],
   ['Two ways to reach Ava','A raised crossing could slow approaching cars and make Ava easier to see. Lights embedded in the pavement could put the signal where she is already looking. One idea asks the driver to slow down. The other gives Ava a cue to stop.',[],''],
   ['Margaret is still crossing','Margaret, the Traditionalist in our second zine, waits for the signal and checks both ways. Halfway across, the light starts flashing and a driver inches forward. Margaret has followed every rule, yet the light changes before she reaches the other side. We explored two ways to give her more time. The signal could give pedestrians a three- to seven-second head start before cars turn, or extend the crossing time when someone is still in the road.',[
    ['footnotes/v2-14.webp','Traditionalist · Meet Margaret'],
    ['footnotes/v2-15.webp','Adapting to the Adaptable']
   ],'zinePair'],
   ['One signal for six scenarios','Margaret might set the pace when she walks with her grandchildren or follow someone else in a crowd. Across all six stories, we asked how a signal could respond to the people at the crossing. Our proposal used walking speed, the number of people waiting and whether anyone was still in the street to adjust the timing. It remained a concept.',[
    ['footnotes/v2-16.webp','A proposed adaptive signal across the six scenarios'],
    ['footnotes/v2-17.webp','How circumstances can change the way someone crosses']
   ],'zinePair']
  ],
  album:'Inside FOOTNOTES',
  photos:[
    ['footnotes/v1-06.webp','Volume 1 · Technology use'],
    ['footnotes/v1-08.webp','Volume 1 · Social groups'],
    ['footnotes/v1-14.webp','Volume 1 · Crossing in a hurry'],
    ['footnotes/v2-05.webp','Volume 2 · Environmental cues'],
    ['footnotes/v2-09.webp','Volume 2 · Auditory cues'],
    ['footnotes/v2-13.webp','Volume 2 · Proposed scooter speed zones']
  ],
  credit:'FOOTNOTES, volumes 1 and 2 · April 2025. Counts come from the team’s first volume. The characters and situations in the second volume are fictional.'
 },
 {
  id:'market', title:'Farmers Market', fullTitle:'Ann Arbor Farmers Market', area:'Print and web design', year:'2025', course:'UT 330', place:'Ann Arbor',
  type:'Team website and print prototypes',
  role:'I worked with Maggie Scott and Karla Gonzalez on interviews, wayfinding research and website prototypes. The Market Match cards were a team design.',
  hero:'busy.webp', alt:'The covered aisles of the Ann Arbor Farmers Market on a market morning',
  headline:'Kerrytown shops wanted a closer connection to the Ann Arbor Farmers Market. I explored how shoppers discover nearby businesses, find vendors and check what’s available on market day.',
  intro:'At the Ann Arbor Farmers Market, I studied how shoppers find their way from one stall to the next. The interviews also took the project beyond the market sheds. Shopkeepers in Kerrytown wanted visitors to know what they could find just a short walk away.',
  sources:{label:'View selected slides',pages:[
   ['m-5','Slide 5 · What shoppers, vendors and nearby businesses told us'],
   ['m-7','Slide 7 · Three problems from our fieldwork'],
   ['m-20','Slide 20 · Market Match pairing cards'],
   ['m-14','Slide 14 · Feedback on the first prototype'],
   ['m-18','Slide 18 · Map for a single market day'],
   ['m-24','Slide 24 · Working within the city’s existing website']
  ]},
  parts:[
   ['Choosing what to change','People raised concerns about parking, heating and weather protection. The interviews also revealed a problem that the market could address through its existing website and stalls. Vendors knew what they had that morning, but visitors couldn’t easily find out before arriving. Nearby shops had few ways to reach those visitors once they got there.',[
    ['talk.webp','Sharing a paper survey with a market visitor'],
    ['field.jpg','Information available to shoppers at the market entrance']
   ],'marketField'],
   ['Market Match pairing cards','We designed a set of pocket-sized cards that pair a market purchase with a product from a nearby shop. A vendor selling bread could tuck a card into the bag pointing the shopper upstairs to Fustini’s for olive oil. That gave the two businesses a way to share customers within the market’s local sourcing rules.',[
    ['cards.webp','Early print proofs · Collectible cards and the bread and olive oil pairing']
   ],'cards'],
   ['When “available” is too definite','“People DM me if I’m here. I’d rather just check a box on the website,” one vendor told us. The PDF directory couldn’t keep up. Testing the editor raised a second question. What could a vendor promise when stock was running low? One version of the prototype lets them choose “while supplies last.”',[
    ['availability.webp','Bakery prototype · The availability menu expanded'],
    ['vendor.jpg','The shopper’s view of the searchable directory']
   ],'market vendorStudy'],
   ['Finding a stall','The map connects a vendor’s listing to a stall under the sheds on a particular day. Colors distinguish produce, prepared food, artisan goods, and plants and flowers. A shopper could check who planned to attend before leaving home and use the same page to navigate on arrival.',[
    ['mapUI.webp','The market-day map prototype with a vendor selected']
   ],'market wide']
  ],
  album:'Interviews and wayfinding',
  photos:[
   ['asking.webp','Talking with visitors under the market roof'],
   ['row.webp','Following the central aisle between stalls'],
   ['sign.webp','An overhead notice asks visitors to keep the walkway clear'],
   ['entrance.webp','A temporary sign at the market entrance'],
   ['signage.webp','Produce stands along the covered walkway'],
   ['stalls.webp','The same roof over a quieter section of the market']
  ],
  credit:'Three shoppers and two vendors responded to the Wednesday surveys. Those responses helped shape the prototypes, but the small sample leaves open how well they would work for the Saturday crowd.'
 },
 {
  id:'lights', title:'Street Lights', area:'Field research', year:'2025', course:'UT 230', place:'Ann Arbor',
  type:'Making Data · Civic Space',
  role:'I designed the survey, photographed and classified fixtures, took nighttime light readings and created the maps and research poster.',
  hero:'corner.webp', alt:'Two lamps above the sidewalk at dusk in Ann Arbor',
  headline:'I mapped about 400 streetlights in Ann Arbor. When I saw clusters of bulbs at intersections, I went back at night to measure how much light reached the pavement.',
  intro:'My first solo field assignment called for 25 observations of civic space. I mapped about 400 streetlights across Ann Arbor. Clusters of bulbs near intersections led me to a second question. How much brighter was the pavement where people crossed?',
  sources:{label:'View original poster',pages:[
   ['l-1','Street Lights · Field photographs, maps and nighttime measurements']
  ]},
  parts:[
   ['Photographing the grid','My field log contains 405 geotagged photographs. I recorded the number of bulbs per pole, whether each fixture was shaded and whether the pole had electrical modifications. Shaded fixtures with outlets clustered along State Street. Unshaded globes without outlets were more common around campus.',[
    ['crossing.webp','A single lamp above a crossing'],
    ['plug.webp','Twin globes on a shared crossbar'],
    ['globe.webp','A cluster of lamps at dusk']
   ],'strip survey'],
   ['Returning after dark','A cluster of bulbs on a map tells me little about how much light reaches the pavement. I returned to a smaller set of locations with a lux sensor and compared crosswalks, intersection centers and points along the block. The nighttime readings cover only part of the area I photographed.',[
    ['lights.jpg','Bulb density across the survey area'],
    ['fittings.webp','Fixture types, modifications and locations'],
    ['lux.jpg','Nighttime readings at a subset of locations']
   ],'maps'],
   ['From counting bulbs to measuring light','Crosswalks in my nighttime sample averaged about 5.3 lux and intersection centers about 3.4. Counting bulbs had helped me decide where to look. Measuring illuminance told me how much light reached each spot. Neither measurement tells me where a pedestrian would choose to cross.',[],'chart']
  ],
  album:'Street survey and original figures',
  photos:[
   ['shade.webp','A hooded lamp with a street banner'],
   ['pole.webp','A box attached to the pole below the fixture'],
   ['campus.webp','A flat light housing along a campus street'],
   ['twin.webp','Two lamps mounted at different heights'],
   ['plot.webp','My original chart of average light levels by location'],
   ['lux.jpg','Nighttime readings plotted over the street grid']
  ],
  credit:'Independent fieldwork for Design & Urban Inquiries, University of Michigan, winter 2025.'
 },
 {
  id:'sketchbook', title:'The Incomplete City', area:'Urban design', year:'2024', course:'UT 103', place:'Digital sketchbook',
  type:'Field sketchbook and collaborative city plan',
  role:'I documented streets and transit, designed the Stars Hollow neighborhood and studied the plaza it shares with the next neighborhood.',
  hero:'plan.webp', alt:'Our class city assembled from individual neighborhood drawings on a shared grid',
  headline:'In Detroit, Cleveland and Chicago, I documented where people could sit, find shelter and change transit lines. Back in the studio, each of us designed a neighborhood for a city we drew together.',
  intro:'My first field notes are about a place to sit. By the end of the course I was drawing an entire neighborhood. These pages follow that change in scale from Detroit’s riverfront to a city assembled on the studio wall.',
  sources:{label:'View sketchbook pages',pages:[
   ['b-4','Page 4 · Shelter along Detroit’s Dequindre Cut'],
   ['b-14','Page 14 · Sketch from the train to Shaker Square, Cleveland'],
   ['b-23','Page 23 · Our group’s mobility hub in Chicago'],
   ['b-25','Page 25 · The Stars Hollow neighborhood'],
   ['b-27','Page 27 · Assembling the class city'],
   ['b-28','Page 28 · The public plaza between neighborhoods']
  ]},
  parts:[
   ['Detroit · Shelter and rest','At the Dequindre Cut, most of our group passed up a chance to sit because the metal benches had grown too hot in the sun. Near the RiverWalk, I saw a family celebrating a birthday under a canopy. Outside the Renaissance Center, almost every shaded bench was taken.',[
    ['seating.webp','Metal seating in direct sun near the Dequindre Cut'],
    ['detroitSeat.webp','Shade and places to sit near the Renaissance Center']
   ],'observations'],
   ['Cleveland and Chicago · Transit','On the train to Shaker Square, I sketched the view from my seat. In Chicago the question of where to sit came up again, this time in a group design for older women traveling with grandchildren. We put seating within sight of a play area so caregivers could rest and still watch the children.',[
    ['train.webp','My sketch from the train in Cleveland'],
    ['study.webp','Our group’s Chicago mobility hub study']
   ],'drawings'],
   ['Designing Stars Hollow','Each student designed for a particular community. I chose fans of romantic comedies. I drew a car-free neighborhood around a central avenue of bookstores, cafés and shops. Wide sidewalks, bike routes and metro stops connected it to the rest of our class city.',[
    ['inProgress.webp','Laying out the first blocks on the shared grid'],
    ['block.webp','Working out paths, storefronts and green space']
   ],'boards'],
   ['A plaza shared by two neighborhoods','When we joined the drawings, Stars Hollow met a neighborhood designed for remote workers. I studied the plaza between them, looking at how the walking trails through the park connected shops and cafés to the transit stops around its edges.',[
    ['plaza.webp','The park between Stars Hollow and the neighborhood for remote workers'],
    ['station.webp','A transit connection in the class city'],
    ['park.jpg','The metro line through the assembled city']
   ],'plates']
  ],
  album:'Pages from my sketchbook',
  photos:[
   ['shadeWalk.webp','A bridge on the Dequindre Cut offers shelter'],
   ['renCen.webp','My drawing of the Renaissance Center walkways'],
   ['shelter.webp','Marking a sheltered transit stop in Cleveland'],
   ['street.webp','Street-level signs and transit in Chicago'],
   ['citywide.webp','An intermediate view of the city on the studio wall'],
   ['green.jpg','A land-use study outside Loose Café in NOSO Village']
  ],
  credit:'May–June 2024. The field notes and Stars Hollow design are mine. The transit hub was a group exercise, and the assembled city includes drawings by my classmates.'
 }
];
