// name|level|minutes|benefit|steps
const raw={
Yoga:`Mountain Pose|Beginner|2|Improves posture|Stand tall; ground your feet; relax shoulders
Tree Pose|Beginner|2|Builds balance|Stand on one leg; place foot on calf or thigh; join palms
Warrior I|Beginner|3|Strengthens legs|Step one foot back; bend front knee; raise arms
Warrior II|Beginner|3|Opens hips|Take a wide stance; bend front knee; stretch arms sideways
Warrior III|Advanced|2|Trains balance|Shift to one leg; hinge forward; extend back leg
Triangle Pose|Beginner|2|Stretches sides|Widen legs; reach to shin; raise other arm
Downward Dog|Beginner|3|Stretches back and hamstrings|Start on all fours; lift hips; press heels down
Cobra Pose|Beginner|2|Strengthens spine|Lie face down; palms under shoulders; lift chest gently
Child's Pose|Beginner|3|Relaxes back|Kneel; sit on heels; fold forward
Cat-Cow|Beginner|3|Mobilizes spine|Start on all fours; arch and look up; round and tuck chin
Bridge Pose|Beginner|2|Strengthens glutes|Lie on back; bend knees; lift hips
Chair Pose|Beginner|2|Builds thighs|Feet together; sit back; raise arms
Boat Pose|Intermediate|2|Strengthens core|Sit; lean back; lift legs
Camel Pose|Intermediate|2|Opens chest|Kneel; support lower back; arch gently
Pigeon Pose|Intermediate|3|Releases hips|Bring shin forward; extend back leg; fold
Crow Pose|Advanced|1|Builds arm balance|Squat; knees on upper arms; lean forward
Headstand|Advanced|1|Builds control|Learn with a teacher; use forearms; lift slowly
Corpse Pose|Beginner|5|Deep rest|Lie flat; relax limbs; breathe naturally
Surya Namaskar|Intermediate|10|Full body warm-up|Prayer pose; raise arms; fold; lunge; plank; lower; cobra; downward dog; lunge; fold; rise; prayer`,
Strength:`Squat|Beginner|5|Strengthens legs|Feet shoulder width; sit back; drive up
Push-up|Intermediate|5|Builds chest and arms|Hands under shoulders; keep body straight; lower and press
Knee Push-up|Beginner|5|Easier upper body work|Knees down; brace core; lower and press
Plank|Beginner|2|Core stability|Elbows under shoulders; straight body; breathe
Side Plank|Intermediate|2|Works obliques|Lie on side; prop on elbow; lift hips
Lunges|Beginner|5|Leg strength|Step forward; bend both knees; push back
Glute Bridge|Beginner|4|Activates glutes|Lie down; bend knees; raise hips
Mountain Climbers|Intermediate|3|Cardio and core|Start in plank; drive knees; alternate
Jumping Jacks|Beginner|3|Raises heart rate|Jump feet out; arms up; return
Burpees|Advanced|4|Full body power|Squat; jump to plank; return and jump
High Knees|Beginner|3|Cardio|Stand tall; run in place; lift knees
Crunches|Beginner|4|Abdominal strength|Lie down; support head; curl shoulders
Leg Raises|Intermediate|3|Lower abs|Lie flat; lift legs; lower slowly
Superman|Beginner|3|Back strength|Lie face down; lift arms and legs; hold
Wall Sit|Beginner|2|Leg endurance|Back to wall; slide down; hold
Tricep Dips|Intermediate|4|Arm strength|Hands on sturdy chair; bend elbows; press up
Calf Raises|Beginner|3|Stronger calves|Stand; rise on toes; lower
Bird Dog|Beginner|3|Spine control|All fours; extend opposite arm and leg; switch`,
Stretching:`Neck Rolls|Beginner|2|Eases neck tension|Sit tall; roll gently; switch sides
Shoulder Stretch|Beginner|2|Frees shoulders|Cross one arm; hold; switch
Hamstring Stretch|Beginner|3|Flexibility|Extend one leg; hinge forward; hold
Quad Stretch|Beginner|2|Loosens thighs|Stand; pull heel to glute; switch
Hip Flexor Stretch|Beginner|3|Counters sitting|Half kneel; tuck pelvis; shift forward
Spinal Twist|Beginner|3|Back mobility|Sit; cross one leg; rotate gently
Butterfly Stretch|Beginner|3|Opens inner thighs|Sit; join soles; relax knees`,
Breathing:`Anulom Vilom|Beginner|5|Calms the mind|Close right nostril; inhale left; switch and exhale
Kapalbhati|Intermediate|3|Energizes|Sit tall; exhale sharply; inhale passively. Avoid if pregnant or with high blood pressure
Bhramari|Beginner|3|Reduces stress|Close ears; inhale; hum while exhaling
Box Breathing|Beginner|4|Focus|Inhale 4; hold 4; exhale 4; hold 4
Belly Breathing|Beginner|5|Relaxation|Hand on belly; inhale to expand; exhale slowly
Ujjayi|Intermediate|5|Steady attention|Narrow throat; inhale softly; exhale softly`,
Meditation:`Mindfulness|Beginner|10|Present awareness|Sit; watch breath; return when distracted
Body Scan|Beginner|10|Releases tension|Lie down; notice toes; move up slowly
Loving Kindness|Beginner|8|Compassion|Picture someone; wish them well; include yourself
Mantra Meditation|Beginner|10|Concentration|Choose a word; repeat softly; rest in silence
Candle Gazing|Intermediate|5|Focus|Place candle safely; gaze gently; close eyes`};
export const exercises=Object.entries(raw).flatMap(([cat,s])=>s.split('\n').map(l=>{const [name,level,min,benefit,steps]=l.split('|');return {cat,name,level,min:+min,benefit,steps:steps.split('; ')}}));
export const tips=['Warm up for five minutes first.','Exhale during the effort.','Stop if you feel sharp pain.','Sleep 7 to 9 hours to recover.','Stand up and stretch every hour.'];
export const diet=['Include protein such as dal, paneer, eggs or curd.','Fill half your plate with vegetables.','Drink water regularly.','Choose whole fruit over juice.','Prefer roasted snacks to fried ones.'];
