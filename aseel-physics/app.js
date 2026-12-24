/* ---------- content: lessons ---------- */
const LESSONS = [
{id:"c4-1",ch:4,tag:"4.1 · Forces",
 title:"A force is a push or a pull, with a direction",
 en:["A force is a push or a pull between two objects. It is a vector: it has a size in newtons (N) and a direction, so it is drawn as an arrow.","The resultant (net) force is the single force that has the same effect as all the forces together. There are only three situations to recognise: forces on the same line, forces at right angles, and forces at any other angle."],
 formula:"ΣF = F₁ ± F₂ (same line) &nbsp;·&nbsp; ΣF = √(F₁² + F₂²) (right angles)",
 fnote:"For any other angle, split each force into x and y components, then add.",
 ar:"القوة سحب أو دفع، وليها مقدار واتجاه. المحصلة هي قوة واحدة بتعمل نفس تأثير كل القوى مع بعض.",
 ex:{q:"Two forces act on a box: 6 N to the right and 8 N upward. Find the size and direction of the net force.",
 steps:["The forces are at right angles, so use Pythagoras.","ΣF = √(6² + 8²) = √100 = 10 N","θ = tan⁻¹(8 ÷ 6) = 53.1° above the horizontal."],
 ans:"10 N at 53.1° above the +x axis"}},

{id:"c4-2",ch:4,tag:"4.2 · Mass, inertia, weight",
 title:"Mass stays the same; weight does not",
 en:["Mass is the amount of matter in an object, measured in kilograms. It does not change if you move the object to the Moon.","Inertia is how strongly an object resists a change in its motion — a bigger mass means more inertia.","Weight is the gravitational force on that mass: W = m g. On Earth g = 9.8 N/kg, so a 10 kg object weighs 98 N."],
 formula:"W = m g", fnote:"g = 9.8 N/kg on Earth. Mass in kg, weight in N — never mix them.",
 ar:"الكتلة ثابتة في أي مكان، أما الوزن فهو قوة الجذب وبيتغير حسب المكان: الوزن = الكتلة × ٩٫٨.",
 ex:{q:"A student has a mass of 50 kg. What is her weight on Earth, and what is her mass on the Moon?",
 steps:["Weight: W = m g = 50 × 9.8 = 490 N","Mass does not depend on gravity.","On the Moon the weight would be about one sixth, but the mass stays the same."],
 ans:"W = 490 N on Earth; mass = 50 kg everywhere"}},

{id:"c4-3",ch:4,tag:"4.3 · Components",
 title:"One force, two components",
 en:["Any force can be replaced by two perpendicular components without changing anything. That is how slanted forces are handled.","The x component is F cos θ and the y component is F sin θ, where θ is measured from the x-axis.","To add slanted forces: find the components of each, add all the x parts, add all the y parts, then recombine with Pythagoras."],
 formula:"Fₓ = F cos θ &nbsp;&nbsp; F_y = F sin θ", fnote:"sin 37° = 0.6, cos 37° = 0.8 — the pair used in almost every question.",
 ar:"أي قوة مائلة بتتفك لمركبتين: الأفقية F cos θ والرأسية F sin θ، وبعدها نجمع كل مركبة مع اللي زيها.",
 ex:{q:"A force of 100 N acts at 37° above the horizontal. Find its components.",
 steps:["Fₓ = 100 cos 37° = 100 × 0.8 = 80 N","F_y = 100 sin 37° = 100 × 0.6 = 60 N","Check: √(80² + 60²) = 100 N ✓"],
 ans:"80 N horizontal and 60 N vertical"}},

{id:"c4-4",ch:4,tag:"4.4 · Newton's first law",
 title:"No net force means no change in motion",
 en:["An object at rest stays at rest, and an object moving stays moving at constant velocity, unless a net external force acts on it.","This is why a car at a steady 20 m/s has zero net force: the engine's push exactly balances friction and air resistance.","Moving does not mean a force is acting. Changing motion does."],
 formula:"ΣF = 0 &nbsp;→&nbsp; a = 0", fnote:"Constant velocity and rest are the same physics: no acceleration.",
 ar:"القانون الأول: الجسم الساكن يفضل ساكن، والمتحرك يفضل بنفس السرعة والاتجاه، إلا لو فيه قوة محصلة بتأثر عليه.",
 ex:{q:"A car travels at a steady 20 m/s in a straight line. What is the net force on it?",
 steps:["Steady velocity means the acceleration is zero.","From Newton's second law, ΣF = m a = m × 0.","So the driving force and the resistive forces are equal and opposite."],
 ans:"Zero net force"}},

{id:"c4-5",ch:4,tag:"4.5 · Newton's second law",
 title:"The equation that does the work",
 en:["The net force on an object equals its mass times its acceleration: ΣF = m a.","The acceleration is always in the same direction as the net force. Double the force and you double the acceleration; double the mass and you halve it.","Write it once for x and once for y. That is the whole method."],
 formula:"ΣF = m a", fnote:"Force in N, mass in kg, acceleration in m/s². Convert grams and centimetres first.",
 ar:"القانون التاني: القوة المحصلة = الكتلة × التسارع، والتسارع دايمًا في اتجاه القوة المحصلة.",
 ex:{q:"A resultant force of 16 N acts on a mass and gives it an acceleration of 8 m/s². Find the mass.",
 steps:["Write the law: ΣF = m a","Substitute: 16 = m × 8","Divide both sides by 8."],
 ans:"m = 2 kg"}},

{id:"c4-6",ch:4,tag:"4.6 · Newton's third law",
 title:"Every push has a push back",
 en:["If A exerts a force on B, then B exerts an equal and opposite force on A. The two forces are the same size, opposite in direction, and act on two different objects.","They never cancel, because they are never on the same free-body diagram.","Walking works this way: you push the ground backwards, and the ground pushes you forwards."],
 formula:"F(A on B) = − F(B on A)", fnote:"Same size, opposite direction, two different bodies.",
 ar:"القانون التالت: لكل فعل رد فعل مساوي له في المقدار ومضاد له في الاتجاه — وكل واحد بيأثر على جسم مختلف.",
 ex:{q:"A book rests on a table. Which pair of forces is an action–reaction pair?",
 steps:["The book pushes down on the table; the table pushes up on the book.","Those two act on different bodies, so they are the pair.","The book's weight and the normal force act on the same body — they balance, they are not a pair."],
 ans:"The book on the table and the table on the book"}},

{id:"c4-7",ch:4,tag:"4.7 · Free-body diagrams",
 title:"Draw one object, and only the forces on it",
 en:["A free-body diagram shows one object, alone, with every force acting on it drawn as an arrow from its centre.","Only forces on that object belong in the diagram. Forces it exerts on other things do not.","Label each arrow, choose a positive direction, then write ΣF = m a along each axis."],
 formula:"ΣFₓ = m aₓ &nbsp;&nbsp; ΣF_y = m a_y", fnote:"Weight always points down; normal force is always perpendicular to the surface.",
 ar:"ارسم الجسم لوحده، وحط كل القوى اللي بتأثر عليه هو بس، وبعدها اكتب معادلة لكل محور.",
 ex:{q:"Draw the free-body diagram of a box pulled to the right by a rope on a rough floor.",
 steps:["Tension T to the right.","Friction f to the left.","Weight W down, normal force N up.","Nothing else — the box's pull on the rope is not on the box."],
 ans:"Four arrows: T, f, W, N"}},

{id:"c4-8",ch:4,tag:"4.8 · Friction and normal force",
 title:"The two forces that always show up",
 en:["The normal force is the push of a surface on an object, perpendicular to the surface. On a flat floor it equals the weight when nothing else pushes vertically.","Friction acts along the surface, always against the motion or against the attempt to move.","Net force with friction: subtract it. Never add it."],
 formula:"N = m g (flat floor) &nbsp;&nbsp; ΣF = F − f", fnote:"Friction is a force, so it goes into ΣF with a minus sign when it opposes motion.",
 ar:"القوة العمودية هي دفع السطح للجسم، والاحتكاك دايمًا عكس الحركة — فبيتطرح مش بيتجمع.",
 ex:{q:"A 1000 kg box is pulled with 3500 N while friction is 500 N. Find its acceleration.",
 steps:["Net force: ΣF = 3500 − 500 = 3000 N","ΣF = m a → 3000 = 1000 a","a = 3 m/s²"],
 ans:"a = 3 m/s² to the right"}},

{id:"c4-9",ch:4,tag:"4.9 · Lifts",
 title:"Why you feel heavier in a lift",
 en:["The scale reads the normal force, not your weight. When the lift accelerates upward, N must be bigger than mg, so the scale reads more.","When the lift accelerates downward, N is smaller than mg, and the scale reads less.","At constant speed (or at rest) the acceleration is zero, so the scale reads your true weight."],
 formula:"Up: N = m(g + a) &nbsp;&nbsp; Down: N = m(g − a)", fnote:"If the cable snapped, a = g and N = 0 — that is free fall.",
 ar:"الميزان بيقرأ القوة العمودية مش الوزن. لو الأسانسير بيطلع بسرعة متزايدة القراءة بتزيد، ولو بينزل بسرعة متزايدة بتقل.",
 ex:{q:"A 70 kg student stands on a scale in a lift accelerating upward at 2 m/s². What does the scale read?",
 steps:["Upward acceleration means N − m g = m a","N = m(g + a) = 70(9.8 + 2)","N = 70 × 11.8 = 826 N"],
 ans:"826 N — heavier than the true weight of 686 N"}},

{id:"c5-1",ch:5,tag:"5.1 · Torque",
 title:"The turning effect of a force",
 en:["Torque is the turning effect of a force about a pivot. It is the product of the force and the perpendicular distance from the pivot to the line of the force.","Only the component of the force perpendicular to the arm turns the object. The component along the arm does nothing.","Torque is measured in N·m and has a direction: clockwise (c.w) or counter-clockwise (c.c.w)."],
 formula:"τ = r F sin θ", fnote:"r is the distance to the pivot, θ is the angle between r and F.",
 ar:"العزم هو تأثير الدوران، وبيتحسب: القوة × المسافة × جا الزاوية. المركبة العمودية بس هي اللي بتلف.",
 ex:{q:"A force of 500 N acts perpendicular to an 8 m beam at its end. Find the torque about the pivot.",
 steps:["θ = 90°, so sin 90° = 1.","τ = r F sin θ = 8 × 500 × 1","τ = 4000 N·m"],
 ans:"4000 N·m, counter-clockwise"}},

{id:"c5-2",ch:5,tag:"5.2 · Calculating torque",
 title:"Same formula, four situations",
 en:["Distance matters: a longer arm gives more torque for the same force.","Force matters: doubling the force doubles the torque.","Angle matters: at 90° you get the full value, at 0° or 180° you get nothing, because the line of the force passes through the pivot."],
 formula:"τ = r F sin θ", fnote:"θ is the angle between the arm and the force, not the angle with the ground.",
 ar:"العزم بيكبر لما المسافة أو القوة تزيد، وبيبقى صفر لما القوة تمر على المحور نفسه.",
 ex:{q:"The biceps exerts 700 N vertically, attached 0.05 m from the elbow. Find the torque for (a) the arm at 90° and (b) at 120°.",
 steps:["(a) τ = 0.05 × 700 × sin 90° = 35 N·m","(b) τ = 0.05 × 700 × sin 120° = 30.3 N·m","Both are counter-clockwise about the elbow."],
 ans:"(a) 35 N·m (b) 30.3 N·m"}},

{id:"c5-3",ch:5,tag:"5.3 · Equilibrium",
 title:"Two conditions, not one",
 en:["An object in static equilibrium must satisfy two conditions at the same time.","First, translational equilibrium: the vector sum of all forces is zero, so it does not slide.","Second, rotational equilibrium: the sum of all torques about any pivot is zero, so it does not rotate. Forces can cancel while the object still spins — that is why you need both."],
 formula:"ΣF = 0 &nbsp;&nbsp;and&nbsp;&nbsp; Στ = 0", fnote:"You may choose any pivot. Choose the one that removes an unknown force from the equation.",
 ar:"الاتزان له شرطين: مجموع القوى صفر، ومجموع العزوم حوالين أي محور صفر. الاتنين لازم يتحققوا مع بعض.",
 ex:{q:"A system of forces satisfies translational equilibrium with F₁ + F₃ − F₂ − F₄ = 0, where F₂ = 400 N. Find F₁ if F₃ = F₄ = 0.",
 steps:["Write the condition: F₁ + F₃ − F₂ − F₄ = 0","Substitute: F₁ − 400 = 0","So F₁ = 400 N, upward."],
 ans:"F₁ = 400 N upward"}},

{id:"c5-4",ch:5,tag:"5.4 · Balance problems",
 title:"Two children on a board",
 en:["A board on a pivot is balanced when the clockwise torques equal the counter-clockwise torques about the pivot.","The heavier child must sit closer to the pivot: the product of weight and distance must match on both sides.","Double the weight and you halve the distance. That single sentence solves most balance questions."],
 formula:"w₁ r₁ = w₂ r₂", fnote:"About the same pivot, and both weights perpendicular to the board.",
 ar:"اللوحة بتتزن لما العزم في الناحية اليمين يساوي العزم في الناحية الشمال. الأتقل يقعد أقرب.",
 ex:{q:"Two children of weights 200 N and 400 N sit on a board pivoted at its centre. If the lighter child sits 2.5 m from the pivot, where must the heavier one sit?",
 steps:["Left torque: 2.5 × 200 = 500 N·m (c.c.w)","Right torque: r₂ × 400 (c.w)","Set equal: 400 r₂ = 500 → r₂ = 1.25 m"],
 ans:"r₂ = 1.25 m from the pivot"}},

{id:"c5-5",ch:5,tag:"5.5 · Levers",
 title:"Your bones are levers",
 en:["A lever is a bar that turns about a pivot, used to move a load. Every joint in the body is one.","Levers are classified by what sits in the middle: the pivot (first class), the load (second class), or the effort (third class).","Almost every lever in the body is third class: the muscle pulls between the joint and the load. That means it must pull much harder than the load — but the hand moves fast and far."],
 formula:"First: pivot between &nbsp;·&nbsp; Second: load between &nbsp;·&nbsp; Third: effort between", fnote:"To classify a lever, find the pivot first, then ask which of the other two is closer to it.",
 ar:"كل مفصل في جسمك رافعة من النوع التالت: العضلة في النص، فبتشد أقوى من الحمل بكتير، بس الإيد بتتحرك أسرع.",
 ex:{q:"A wheelchair user pushes the rim, far from the axle, rather than the spokes near the hub. Why?",
 steps:["The push is the effort and the axle is the pivot.","A larger distance from the pivot gives a larger torque for the same force.","Pushing near the hub would need far more force for the same rotation."],
 ans:"A longer lever arm gives more torque for the same push"}},

{id:"c5-6",ch:5,tag:"5.6 · The forearm",
 title:"The forces inside your arm",
 en:["Model the forearm as a bar pivoted at the elbow. The biceps pulls upward 0.05 m from the elbow; the load hangs at the hand, about 0.35 m away.","Use rotational equilibrium to find the muscle force, then translational equilibrium to find the force at the joint.","The muscle force always comes out much larger than the load. If your answer is smaller, you have swapped the two distances."],
 formula:"Rotational: r_T T = Σ r_load w &nbsp;·&nbsp; Translational: T − E − Σw = 0", fnote:"The joint force E is not the weight — it is what the joint must supply to keep the arm still.",
 ar:"العضلة بتشد على مسافة قصيرة جدًا من الكوع، فقوتها لازم تبقى أكبر بكتير من الحمل، والمفصل بيشيل الاتنين.",
 ex:{q:"A model forearm weighs 12 N and holds a 12 N ball. The biceps attaches 0.05 m from the elbow, the forearm's weight acts at 0.15 m, the ball at 0.35 m. Find the tension T and the joint force E.",
 steps:["Torques: 0.15 × 12 = 1.8 N·m and 0.35 × 12 = 4.2 N·m","Rotational: 1.8 + 4.2 = 0.05 T → T = 120 N","Translational: T − E − 12 − 12 = 0","120 − E − 24 = 0 → E = 96 N"],
 ans:"T = 120 N · E = 96 N"}},

{id:"c5-7",ch:5,tag:"5.7 · Why it works",
 title:"The trade the body makes",
 en:["A short effort arm means the muscle must pull about seven times the load — that is a mechanical disadvantage in force.","In exchange, the hand moves about seven times further than the muscle shortens, so the hand is fast. That is what a throw or a punch needs.","It also explains why joints are so heavily loaded, and why holding a weight further from your body is so much harder."],
 formula:"Force ratio = load arm ÷ effort arm", fnote:"Same load, longer arm → bigger torque → harder to hold.",
 ar:"الجسم بيخسر في القوة وبيكسب في السرعة والمدى. وكل ما تبعّد الحمل عن جسمك، العزم يزيد والتمرين يبقى أصعب.",
 ex:{q:"Why is it harder to hold a bag with a straight arm than with a bent elbow?",
 steps:["A straight arm puts the load further from the shoulder.","A longer lever arm gives a bigger torque about the shoulder.","Bigger torque needs a bigger muscle force to hold it still."],
 ans:"The load arm is longer, so the torque is larger"}}
];

/* ---------- practice bank ---------- */
const QUESTIONS = [
{ch:4,q:"A 5 kg object accelerates at 4 m/s². What is the net force on it?",opts:["9 N","20 N","1.25 N","45 N"],a:1,why:"ΣF = m a = 5 × 4 = 20 N.",ar:"القوة المحصلة = الكتلة × التسارع."},
{ch:4,q:"Two forces of 3 N and 4 N act at right angles on the same object. The net force is:",opts:["7 N","1 N","5 N","12 N"],a:2,why:"Right angles: √(3² + 4²) = √25 = 5 N.",ar:"قوى متعامدة: بنستخدم فيثاغورس."},
{ch:4,q:"A car moves at a steady 20 m/s in a straight line. The net force on it is:",opts:["20 N forward","zero","equal to its weight","increasing"],a:1,why:"Constant velocity means a = 0, so ΣF = 0. The engine balances friction.",ar:"السرعة الثابتة معناها القوى متزنة."},
{ch:4,q:"An action–reaction pair always acts on:",opts:["the same object","two different objects","one object at rest","nothing"],a:1,why:"The two forces act on two different bodies, which is why they never cancel.",ar:"الفعل ورد الفعل على جسمين مختلفين."},
{ch:4,q:"The weight of a 10 kg box on Earth (g = 9.8 m/s²) is:",opts:["10 N","9.8 N","98 N","0"],a:2,why:"W = m g = 10 × 9.8 = 98 N. The mass stays 10 kg.",ar:"الوزن = الكتلة × ٩٫٨."},
{ch:4,q:"A lift accelerates downward. Compared with its weight, the cable tension is:",opts:["bigger","smaller","equal","zero"],a:1,why:"Downward acceleration means gravity helps: T = m(g − a) < mg.",ar:"لما الأسانسير ينزل بتسارع، الشد بيقل عن الوزن."},
{ch:4,q:"A force of 100 N acts at 37° above the horizontal. Its vertical component is:",opts:["80 N","60 N","100 N","37 N"],a:1,why:"F_y = 100 sin 37° = 100 × 0.6 = 60 N.",ar:"المركبة الرأسية = القوة × جا الزاوية."},
{ch:4,q:"A 1000 kg box is pulled with 3500 N against 500 N of friction. Its acceleration is:",opts:["3.5 m/s²","3 m/s²","4 m/s²","0.5 m/s²"],a:1,why:"ΣF = 3500 − 500 = 3000 N, so a = 3000 ÷ 1000 = 3 m/s².",ar:"الاحتكاك بيتطرح: ٣٠٠٠ ÷ ١٠٠٠."},
{ch:4,q:"Which force does NOT belong on the free-body diagram of a box sliding on a rough floor?",opts:["weight","normal force","friction","the box's push on the floor"],a:3,why:"Only forces on the box belong in its diagram. Its push on the floor acts on the floor.",ar:"ارسم القوى على الجسم بس."},
{ch:4,q:"Two forces act in the same direction, 20 N and 40 N. The resultant is:",opts:["20 N","40 N","60 N","zero"],a:2,why:"Same direction: add the sizes, 20 + 40 = 60 N.",ar:"نفس الاتجاه: بنجمع."},
{ch:4,q:"A 70 kg student stands on a scale in a lift accelerating upward at 2 m/s². The scale reads about:",opts:["546 N","686 N","826 N","zero"],a:2,why:"N = m(g + a) = 70 × 11.8 = 826 N.",ar:"في الصعود: القراءة = الكتلة × (٩٫٨ + التسارع)."},
{ch:4,q:"An object moves in a circle at constant speed. Its acceleration is:",opts:["zero","towards the centre","away from the centre","along the motion"],a:1,why:"The speed is constant but the direction changes, so there is a net force towards the centre.",ar:"السرعة ثابتة بس الاتجاه بيتغير، ففي تسارع ناحية المركز."},
{ch:5,q:"The torque of a force F at distance r from the pivot is:",opts:["r F","r F sin θ","F sin θ","r F cos θ"],a:1,why:"Only the perpendicular component turns the object, so τ = r F sin θ.",ar:"العزم = المسافة × القوة × جا الزاوية."},
{ch:5,q:"A force whose line of action passes through the pivot produces:",opts:["maximum torque","half torque","zero torque","negative mass"],a:2,why:"θ = 0° or 180°, so sin θ = 0 and the torque is zero.",ar:"لو القوة عدّت على المحور، العزم صفر."},
{ch:5,q:"The unit of torque is:",opts:["N","N/m","kg·m","N·m"],a:3,why:"Torque is a force times a distance, so the unit is N·m.",ar:"وحدة العزم نيوتن·متر."},
{ch:5,q:"For an object in static equilibrium:",opts:["ΣF = 0 only","Στ = 0 only","ΣF = 0 and Στ = 0","ΣF = m a"],a:2,why:"Both conditions are needed: forces can cancel while the object still spins.",ar:"الاتزان محتاج الشرطين مع بعض."},
{ch:5,q:"The biceps attaches 0.05 m from the elbow, and the load is 0.35 m away. The muscle force is:",opts:["smaller than the load","equal to the load","much larger than the load","zero"],a:2,why:"The torques must be equal, and the muscle arm is 7 times shorter, so it pulls about 7 times harder.",ar:"الذراع القصير بيخلي قوة العضلة أكبر بكتير."},
{ch:5,q:"Two children balance a board: 300 N at 2 m from the pivot. Where must a 600 N child sit?",opts:["4 m","2 m","1 m","0.5 m"],a:2,why:"300 × 2 = 600 × r → r = 1 m. Double the weight, half the distance.",ar:"ضعف الوزن يعني نص المسافة."},
{ch:5,q:"In a third-class lever, which is between the other two?",opts:["the pivot","the load","the effort","nothing"],a:2,why:"Third class: the effort (muscle) acts between the pivot (joint) and the load.",ar:"الرافعة من النوع التالت: القوة في النص."},
{ch:5,q:"A 200 N force acts perpendicular to a 0.4 m spanner. The torque is:",opts:["20 N·m","80 N·m","500 N·m","0"],a:1,why:"τ = 0.4 × 200 × sin 90° = 80 N·m.",ar:"العزم = ٠٫٤ × ٢٠٠ = ٨٠."},
{ch:5,q:"A crane lifts 3500 N at 7.7 m from the tower. Where must the 12 500 N counterweight sit?",opts:["1.1 m","2.2 m","3.5 m","7.7 m"],a:1,why:"3500 × 7.7 = 26 950 = 12 500 × r → r = 2.16 ≈ 2.2 m.",ar:"عزم الحمل = عزم الثقل."},
{ch:5,q:"A model forearm holds a 12 N ball and its own 12 N weight. The tension is 120 N. The joint force is:",opts:["120 N","96 N","144 N","24 N"],a:1,why:"T − E − 12 − 12 = 0 → E = 96 N.",ar:"قوة المفصل = الشد − الأوزان."},
{ch:5,q:"You may choose any pivot for a torque equation. The best choice is the one that:",opts:["makes the numbers bigger","removes an unknown force from the equation","is at the left end","is at the centre of mass"],a:1,why:"A pivot at a point where an unknown force acts gives that force zero lever arm, so it drops out.",ar:"اختار المحور عند القوة المجهولة عشان تختفي من المعادلة."},
{ch:5,q:"Holding a weight further from your body makes it harder because:",opts:["the mass increases","the lever arm increases","gravity increases","friction increases"],a:1,why:"A longer lever arm gives a bigger torque, so the muscles must pull harder for the same weight.",ar:"المسافة بتزيد فالعزم يزيد، فالعضلة تشد أكتر."}
];

/* ---------- advanced ---------- */
const ADVANCED = [
{lv:"Advanced 1 · Dynamics",q:"A 1200 kg car accelerates from rest to 20 m/s in 8 s on a level road, against a constant resistance of 400 N. Find the driving force of the engine.",
 sol:["Acceleration: a = (v − u) ÷ t = 20 ÷ 8 = 2.5 m/s²","Net force needed: ΣF = m a = 1200 × 2.5 = 3000 N","The engine must also overcome the 400 N of resistance.","Driving force = 3000 + 400 = 3400 N"]},
{lv:"Advanced 2 · Dynamics",q:"Two boxes, 4 kg and 6 kg, are joined by a string and pulled along a frictionless floor by a 50 N force applied to the 6 kg box. Find the acceleration and the tension in the string.",
 sol:["Treat both boxes as one system: total mass = 10 kg.","a = ΣF ÷ m = 50 ÷ 10 = 5 m/s²","Now look at the 4 kg box alone: the only horizontal force is the tension.","T = m a = 4 × 5 = 20 N","Check the 6 kg box: 50 − 20 = 30 N = 6 × 5 ✓"]},
{lv:"Advanced 3 · Lifts",q:"A 60 kg worker stands on a scale inside a lift. The scale reads 480 N. Find the acceleration of the lift and describe its motion.",
 sol:["The reading is the normal force: N = 480 N, while the true weight is 60 × 9.8 = 588 N.","N is smaller, so the acceleration is downward.","N = m(g − a) → 480 = 60(9.8 − a)","8 = 9.8 − a → a = 1.8 m/s² downward","The lift is accelerating downward: speeding up while going down, or slowing down while going up."]},
{lv:"Advanced 4 · Biomechanics",q:"A 250 N weight is held in the hand with the arm at 105° to the biceps. The forearm and hand weigh 20 N at 0.15 m from the elbow, and the biceps attaches 0.05 m from the elbow. Find the force the biceps must exert.",
 sol:["Torque of the biceps: τ = 0.05 × F × sin 105° = 0.0483 F","Torque of the forearm's weight: 0.15 × 20 = 3.0 N·m","Torque of the load: 0.35 × 250 = 87.5 N·m","Balance: 0.0483 F = 3.0 + 87.5 = 90.5","F = 90.5 ÷ 0.0483 ≈ 1874 N, about 1885 N with the rounded sine"]},
{lv:"Advanced 5 · Biomechanics",q:"A uniform 8 m beam of weight 200 N rests on two supports, one at each end. A 600 N load is placed 2 m from the left support. Find the force each support carries.",
 sol:["Take torques about the left support: that support then has zero lever arm.","Beam weight acts at 4 m: 200 × 4 = 800 N·m (c.w)","Load acts at 2 m: 600 × 2 = 1200 N·m (c.w)","Right support at 8 m: R × 8 (c.c.w)","8R = 800 + 1200 = 2000 → R = 250 N","Total load = 800 N, so the left support carries 800 − 250 = 550 N"]},
{lv:"Advanced 6 · Biomechanics",q:"A 12 500 N counterweight balances a crane carrying a 3500 N load at 7.7 m. The load is then moved to 12 m from the tower. How far must the counterweight move to keep the crane balanced?",
 sol:["New load torque: 12 × 3500 = 42 000 N·m","Counterweight torque must equal it: 12 500 × r = 42 000","r = 42 000 ÷ 12 500 = 3.36 m","It must move outward from 2.2 m to about 3.4 m from the tower."]}
];

/* ---------- state ---------- */
const KEY="aseel-physics-v1";
let saved={};
try{ saved = JSON.parse(localStorage.getItem(KEY)||"{}"); }catch(e){ saved={}; }
const state = Object.assign({done:[], best:{}, mistakes:[]}, saved);
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){} }

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const n=document.createElement(tag); if(cls) n.className=cls; if(html!=null) n.innerHTML=html; return n; };
function show(view){
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active", v.id==="view-"+view));
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active", t.dataset.view===view));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.getElementById("tabs").addEventListener("click",e=>{
  const t=e.target.closest(".tab"); if(t) { if(t.dataset.view==="review") renderReview(); if(t.dataset.view==="practice") renderPracticeHome(); show(t.dataset.view); }
});
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-goto]");
  if(g){ const v=g.dataset.goto; if(v==="review") renderReview(); if(v==="practice") renderPracticeHome(); show(v); }
});

/* ---------- home ---------- */
function renderHome(){
  const done=state.done.length, pct=Math.round(done/LESSONS.length*100);
  const qb=Object.keys(state.best).length;
  const best=Object.values(state.best).length?Math.max(...Object.values(state.best)):0;
  $("#home-stats").innerHTML=
    `<div><span>Lessons read</span><b>${done} / ${LESSONS.length}</b></div>
     <div><span>Progress</span><b>${pct}%</b></div>
     <div><span>Best score</span><b>${best} / ${QUESTIONS.length}</b></div>
     <div><span>To review</span><b>${state.mistakes.length}</b></div>`;
}

/* ---------- lessons ---------- */
function renderLessonList(){
  const box=$("#lesson-list"); box.innerHTML=""; $("#lesson-body").innerHTML="";
  const head=el("div"); head.innerHTML=`<h2 style="margin-bottom:4px">Lessons</h2><p class="small" style="margin-bottom:16px">Chapter 4 has 9 lessons, Chapter 5 has 7. Each one is short on purpose.</p>`;
  box.appendChild(head);
  [4,5].forEach(ch=>{
    const g=el("div","grid g2");
    g.style.marginBottom="18px";
    LESSONS.filter(l=>l.ch===ch).forEach(l=>{
      const c=el("div","card clickable"+(ch===5?" ch5":""));
      c.innerHTML=`<div class="tag">${l.tag}</div><h3>${l.title}</h3>
        <p class="small" style="margin:6px 0 0">${l.en[0].slice(0,96)}…</p>
        <p class="small" style="margin:8px 0 0;color:${state.done.includes(l.id)?"#12603c":"#6b7c93"}">${state.done.includes(l.id)?"✓ read":"not read yet"}</p>`;
      c.onclick=()=>openLesson(l.id);
      g.appendChild(c);
    });
    box.appendChild(g);
  });
}
function openLesson(id){
  const l=LESSONS.find(x=>x.id===id); if(!l) return;
  if(!state.done.includes(id)){ state.done.push(id); save(); }
  const body=$("#lesson-body");
  body.innerHTML=`<div class="card${l.ch===5?" ch5":""}" style="margin-bottom:16px">
    <div class="lesson-head"><button class="back" id="back-lessons">← All lessons</button><span class="small">${l.tag}</span></div>
    <h2>${l.title}</h2>
    ${l.en.map(p=>`<p class="en" style="margin-top:10px">${p}</p>`).join("")}
    <div class="formula">${l.formula}<span class="note">${l.fnote}</span></div>
    <div class="ar">${l.ar}</div>
    <div class="ex">
      <div class="lab">Worked example</div>
      <p style="margin:0 0 6px"><b>${l.ex.q}</b></p>
      <ol class="steps">${l.ex.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
      <div class="ans">${l.ex.ans}</div>
    </div>
    <div class="btn-row">
      <button class="btn" data-goto="practice">Practise this</button>
      <button class="btn ghost" id="next-lesson">Next lesson</button>
    </div>
  </div>`;
  $("#lesson-list").innerHTML="";
  $("#back-lessons").onclick=()=>{ renderLessonList(); renderHome(); };
  const i=LESSONS.findIndex(x=>x.id===id);
  const nx=LESSONS[i+1];
  const nb=$("#next-lesson");
  if(nx){ nb.onclick=()=>openLesson(nx.id); } else { nb.disabled=true; nb.textContent="Last lesson"; }
  window.scrollTo({top:0,behavior:"smooth"});
}

/* ---------- practice ---------- */
let run=null;
function renderPracticeHome(){
  const body=$("#practice-body");
  const best=Object.values(state.best).length?Math.max(...Object.values(state.best)):0;
  body.innerHTML=`<div class="card">
    <h2>Practice with instant correction</h2>
    <p class="small" style="margin-top:8px">24 questions across both chapters. Each one is marked the moment you choose, with the reason and a short Arabic note. You get 60 seconds per question.</p>
    <div class="readout" style="margin-top:6px">
      <div><span>Questions</span><b>${QUESTIONS.length}</b></div>
      <div><span>Best score</span><b>${best} / ${QUESTIONS.length}</b></div>
      <div><span>To review</span><b>${state.mistakes.length}</b></div>
    </div>
    <div class="btn-row">
      <button class="btn" id="start-all">Start all 24</button>
      <button class="btn ghost" id="start-c4">Chapter 4 only</button>
      <button class="btn ghost" id="start-c5">Chapter 5 only</button>
    </div>
  </div>`;
  $("#start-all").onclick=()=>startRun(QUESTIONS.map((_,i)=>i));
  $("#start-c4").onclick=()=>startRun(QUESTIONS.map((q,i)=>q.ch===4?i:-1).filter(i=>i>=0));
  $("#start-c5").onclick=()=>startRun(QUESTIONS.map((q,i)=>q.ch===5?i:-1).filter(i=>i>=0));
}
function startRun(ids){
  run={ids, i:0, score:0, answered:false, t:60, timer:null};
  renderQuestion();
  show("practice");
}
function stopTimer(){ if(run&&run.timer){ clearInterval(run.timer); run.timer=null; } }
function renderQuestion(){
  stopTimer();
  const body=$("#practice-body");
  if(run.i>=run.ids.length) return renderResult();
  const qi=run.ids[run.i], q=QUESTIONS[qi];
  run.answered=false; run.t=60;
  body.innerHTML=`<div class="card${q.ch===5?" ch5":""}">
    <div class="qbar">
      <span class="small">Question ${run.i+1} of ${run.ids.length} · Chapter ${q.ch}</span>
      <span class="timer" id="timer">0:60</span>
    </div>
    <div class="progressline"><i id="pl" style="width:${(run.i/run.ids.length)*100}%"></i></div>
    <h3 style="margin-top:14px;font-size:19px;line-height:1.45">${q.q}</h3>
    <div class="opts" id="opts"></div>
    <div id="fb"></div>
  </div>`;
  const opts=$("#opts");
  q.opts.forEach((o,idx)=>{
    const b=el("button","opt",o);
    b.onclick=()=>answer(idx);
    opts.appendChild(b);
  });
  run.timer=setInterval(()=>{
    run.t--;
    const tEl=$("#timer"); if(!tEl) return;
    tEl.textContent="0:"+String(Math.max(run.t,0)).padStart(2,"0");
    if(run.t<=10) tEl.classList.add("warn");
    if(run.t<=0){ stopTimer(); if(!run.answered) answer(-1); }
  },1000);
}
function answer(idx){
  if(run.answered) return;
  run.answered=true; stopTimer();
  const qi=run.ids[run.i], q=QUESTIONS[qi];
  const btns=[...document.querySelectorAll("#opts .opt")];
  btns.forEach((b,i)=>{ b.disabled=true; if(i===q.a) b.classList.add("correct"); if(i===idx&&idx!==q.a) b.classList.add("wrong"); });
  const ok = idx===q.a;
  if(ok) run.score++;
  else {
    const rec={qi, chosen:idx, timedOut:idx===-1};
    if(!state.mistakes.some(m=>m.qi===qi)) state.mistakes.push(rec);
    save();
  }
  $("#fb").innerHTML=`<div class="fb ${ok?"ok":"no"}">
      <b>${ok?"Correct":"Not quite"}${idx===-1?" — time is up":""}</b>
      ${ok?"":`The answer is <b style="display:inline">${q.opts[q.a]}</b>. `}${q.why}
      <div class="ar" style="margin-top:8px">${q.ar}</div>
    </div>
    <div class="btn-row"><button class="btn" id="nextq">${run.i+1>=run.ids.length?"See result":"Next question"}</button></div>`;
  $("#nextq").onclick=()=>{ run.i++; renderQuestion(); window.scrollTo({top:0,behavior:"smooth"}); };
}
function renderResult(){
  const body=$("#practice-body");
  const total=run.ids.length, score=run.score, pct=Math.round(score/total*100);
  const prev=state.best[total]||0;
  if(score>prev) state.best[total]=score;
  save(); renderHome();
  const msg = pct>=90?"Both chapters are solid.":pct>=70?"Good — review the misses and go again.":"Go back to the lessons you missed, then retry.";
  body.innerHTML=`<div class="card">
    <h2>${score} / ${total}</h2>
    <p class="small">${msg}</p>
    <div class="readout"><div><span>Score</span><b>${pct}%</b></div><div><span>Best for this set</span><b>${Math.max(prev,score)}</b></div><div><span>To review</span><b>${state.mistakes.length}</b></div></div>
    <div class="btn-row">
      <button class="btn" id="again">Try again</button>
      <button class="btn ghost" id="to-review">Review my mistakes</button>
      <button class="btn ghost" data-goto="lessons">Back to lessons</button>
    </div>
  </div>`;
  $("#again").onclick=()=>{ renderPracticeHome(); };
  $("#to-review").onclick=()=>{ renderReview(); show("review"); };
}

/* ---------- review ---------- */
function renderReview(){
  const body=$("#review-body");
  if(!state.mistakes.length){
    body.innerHTML=`<div class="card"><h3>Nothing to review</h3><p class="small" style="margin:8px 0 0">Every question you miss lands here with the reason, so you can redo only what cost you marks.</p><div class="btn-row"><button class="btn" data-goto="practice">Go to practice</button></div></div>`;
    return;
  }
  body.innerHTML="";
  state.mistakes.forEach((m,k)=>{
    const q=QUESTIONS[m.qi];
    const d=el("div","miss");
    d.innerHTML=`<div class="q">${q.q}</div>
      <div class="your">Your answer: ${m.timedOut?"time ran out":q.opts[m.chosen]}</div>
      <div class="right">Correct: ${q.opts[q.a]}</div>
      <p class="small" style="margin:8px 0 0">${q.why}</p>
      <div class="ar">${q.ar}</div>
      <div class="btn-row"><button class="btn ghost" data-clear="${k}">Got it — remove</button></div>`;
    body.appendChild(d);
  });
  body.querySelectorAll("[data-clear]").forEach(b=>b.onclick=()=>{
    state.mistakes.splice(Number(b.dataset.clear),1); save(); renderReview(); renderHome();
  });
}

/* ---------- advanced ---------- */
function renderAdvanced(){
  const body=$("#advanced-body"); body.innerHTML="";
  ADVANCED.forEach((a,i)=>{
    const d=el("div","adv");
    d.innerHTML=`<div class="lv">${a.lv}</div>
      <h3 style="margin:6px 0 8px;font-size:17.5px;line-height:1.45">${a.q}</h3>
      <button class="btn ghost" data-sol="${i}">Show the solution</button>
      <div class="solution" id="sol-${i}">
        <ol class="steps">${a.sol.map(s=>`<li>${s}</li>`).join("")}</ol>
      </div>`;
    body.appendChild(d);
  });
  body.querySelectorAll("[data-sol]").forEach(b=>b.onclick=()=>{
    const s=$("#sol-"+b.dataset.sol);
    s.classList.toggle("open");
    b.textContent = s.classList.contains("open") ? "Hide the solution" : "Show the solution";
  });
}

/* ---------- labs ---------- */
const deg = r => r*180/Math.PI, rad = d => d*Math.PI/180;

function lab1(){
  const f1=+$("#l1-f1").value, f2=+$("#l1-f2").value, ang=+$("#l1-a").value;
  $("#l1-f1v").textContent=f1; $("#l1-f2v").textContent=f2; $("#l1-av").textContent=ang;
  const r=Math.sqrt(f1*f1+f2*f2+2*f1*f2*Math.cos(rad(ang)));
  const dir = f1===0&&f2===0 ? 0 : deg(Math.atan2(f2*Math.sin(rad(ang)), f1+f2*Math.cos(rad(ang))));
  $("#l1-r").textContent=r.toFixed(1)+" N";
  $("#l1-d").textContent=Math.abs(dir).toFixed(1)+"°";
  $("#l1-t").textContent = ang===90?"right angle":ang===0?"same direction":ang===180?"opposite":(ang<90?"acute":">90° apart");
  const S=4.0, cx=80, cy=225;
  const x1=f1*S, y1=0, x2=f2*S*Math.cos(rad(ang)), y2=-f2*S*Math.sin(rad(ang));
  const xr=x1+x2, yr=y1+y2;
  $("#l1-svg").innerHTML=`<svg class="diagram" viewBox="0 0 620 270">
    <line x1="20" y1="${cy}" x2="600" y2="${cy}" stroke="#e3e9f1"/>
    <line x1="${cx}" y1="20" x2="${cx}" y2="240" stroke="#e3e9f1"/>
    <line x1="${cx}" y1="${cy}" x2="${cx+x2}" y2="${cy+y2}" stroke="#6d28d9" stroke-width="3"/>
    <line x1="${cx}" y1="${cy}" x2="${cx+x1}" y2="${cy+y1}" stroke="#0f766e" stroke-width="3"/>
    <line x1="${cx}" y1="${cy}" x2="${cx+xr}" y2="${cy+yr}" stroke="#b45309" stroke-width="4"/>
    <text x="${cx+x1+6}" y="${cy-8}" font-size="13" fill="#0f766e">F₁ ${f1} N</text>
    <text x="${cx+x2+6}" y="${cy+y2-6}" font-size="13" fill="#6d28d9">F₂ ${f2} N</text>
    <text x="${cx+xr+6}" y="${cy+yr+16}" font-size="14" fill="#b45309" font-weight="700">ΣF ${r.toFixed(1)} N</text>
    <circle cx="${cx}" cy="${cy}" r="4" fill="#0f2137"/>
  </svg>`;
}

function lab2(){
  const f=+$("#l2-f").value, r=+$("#l2-r").value/100, ang=+$("#l2-a").value;
  $("#l2-fv").textContent=f; $("#l2-rv").textContent=r.toFixed(2); $("#l2-av").textContent=ang;
  const t=r*f*Math.sin(rad(ang));
  $("#l2-t").textContent=t.toFixed(1)+" N·m";
  $("#l2-p").textContent=(f*Math.sin(rad(ang))).toFixed(1)+" N";
  $("#l2-l").textContent=(r*Math.sin(rad(ang))).toFixed(2)+" m";
  const cx=80, cy=185, L=Math.max(r*700,40), ax=cx+L, ay=cy;
  const fx=f*1.5*Math.cos(rad(ang)), fy=-f*1.5*Math.sin(rad(ang));
  $("#l2-svg").innerHTML=`<svg class="diagram" viewBox="0 0 620 240">
    <line x1="40" y1="215" x2="590" y2="215" stroke="#e3e9f1"/>
    <line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="#0f2137" stroke-width="7" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="7" fill="#0f2137"/>
    <line x1="${ax}" y1="${ay}" x2="${ax+fx}" y2="${ay+fy}" stroke="#b45309" stroke-width="4"/>
    <text x="${ax+fx+6}" y="${ay+fy}" font-size="13" fill="#b45309">F ${f} N</text>
    <text x="${cx+L/2-20}" y="${cy+26}" font-size="13" fill="#6b7c93">r = ${r.toFixed(2)} m</text>
    <text x="${cx-64}" y="${cy+4}" font-size="13" fill="#0f2137">pivot</text>
  </svg>`;
}

function lab3(){
  const load=+$("#l3-l").value, arm=+$("#l3-r").value/100;
  $("#l3-lv").textContent=load; $("#l3-rv").textContent=arm.toFixed(2);
  const lt=load*arm, T=lt/0.05, J=T-load, ratio=(arm/0.05);
  $("#l3-lt").textContent=lt.toFixed(0)+" N·m";
  $("#l3-m").textContent=T.toFixed(0)+" N";
  $("#l3-j").textContent=J.toFixed(0)+" N";
  $("#l3-x").textContent="×"+ratio.toFixed(1);
  const cx=80, cy=150, L=Math.max(arm*900,60);
  $("#l3-svg").innerHTML=`<svg class="diagram" viewBox="0 0 620 230">
    <line x1="${cx}" y1="${cy}" x2="${cx+L}" y2="${cy}" stroke="#0f2137" stroke-width="7" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="7" fill="#0f2137"/>
    <line x1="${cx+45}" y1="${cy}" x2="${cx+45}" y2="${cy-80}" stroke="#0f766e" stroke-width="4"/>
    <text x="${cx+52}" y="${cy-84}" font-size="13" fill="#0f766e">muscle ${T.toFixed(0)} N</text>
    <line x1="${cx+L}" y1="${cy}" x2="${cx+L}" y2="${cy+50}" stroke="#b45309" stroke-width="4"/>
    <circle cx="${cx+L}" cy="${cy+64}" r="14" fill="#fdf6ec" stroke="#b45309"/>
    <text x="${cx+L-30}" y="${cy+100}" font-size="13" fill="#b45309">${load} N</text>
    <text x="${cx+50}" y="${cy+26}" font-size="12" fill="#6b7c93">0.05 m</text>
    <text x="${cx+L-40}" y="${cy-14}" font-size="12" fill="#6b7c93">${arm.toFixed(2)} m</text>
  </svg>`;
}

function lab4(){
  const w1=+$("#l4-w1").value, d1=+$("#l4-d1").value/10, w2=+$("#l4-w2").value, d2=+$("#l4-d2").value/100;
  $("#l4-w1v").textContent=w1; $("#l4-d1v").textContent=d1.toFixed(1);
  $("#l4-w2v").textContent=w2; $("#l4-d2v").textContent=d2.toFixed(2);
  const t1=w1*d1, t2=w2*d2, diff=t1-t2;
  $("#l4-t1").textContent=t1.toFixed(0)+" N·m";
  $("#l4-t2").textContent=t2.toFixed(0)+" N·m";
  const st=Math.abs(diff)<1?"balanced":(diff>0?"tips left":"tips right");
  $("#l4-s").textContent=st;
  const tilt=Math.max(-9,Math.min(9,diff/120));
  const cx=310, cy=170;
  $("#l4-svg").innerHTML=`<svg class="diagram" viewBox="0 0 620 270">
    <g transform="rotate(${tilt} ${cx} ${cy})">
      <rect x="60" y="${cy-8}" width="500" height="14" rx="4" fill="#e3e9f1" stroke="#94a3b8"/>
      <circle cx="${cx-160}" cy="${cy-26}" r="17" fill="#fdf6ec" stroke="#b45309"/>
      <text x="${cx-186}" y="${cy-52}" font-size="12" fill="#b45309">${w1} N</text>
      <circle cx="${cx+160}" cy="${cy-26}" r="17" fill="#fdf6ec" stroke="#0f766e"/>
      <text x="${cx+134}" y="${cy-52}" font-size="12" fill="#0f766e">${w2} N</text>
      <text x="${cx-170}" y="${cy+34}" font-size="12" fill="#6b7c93">${d1.toFixed(1)} m</text>
      <text x="${cx+130}" y="${cy+34}" font-size="12" fill="#6b7c93">${d2.toFixed(2)} m</text>
    </g>
    <path d="M${cx} ${cy+6} L${cx-26} ${cy+52} H${cx+26} Z" fill="#cbd5e1" stroke="#94a3b8"/>
    <line x1="120" y1="${cy+56}" x2="500" y2="${cy+56}" stroke="#e3e9f1" stroke-width="3"/>
  </svg>`;
}

/* ---------- boot ---------- */
function bindLab(id,fn){
  ["input"].forEach(ev=>{
    document.querySelectorAll("#"+id+" input").forEach(i=>i.addEventListener(ev,fn));
  });
}
bindLab("l1",lab1); bindLab("l2",lab2); bindLab("l3",lab3); bindLab("l4",lab4);
lab1(); lab2(); lab3(); lab4();
renderHome(); renderLessonList(); renderPracticeHome(); renderAdvanced(); renderReview();
