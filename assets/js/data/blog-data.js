/* PART 4: assets/js/data/blog-data.js
   window.DAK_POSTS: six articles, newest first. Read by blog.js and blog-details.js (and Part 1's home journal strip). */
(function () {
  'use strict';
  window.DAK_POSTS = [
    {
      slug: 'know-the-signs-of-stroke',
      title: 'Know the Signs of Stroke: Act in Minutes',
      category: 'Stroke',
      date: '2026-11-14',
      dateLabel: '14 Nov 2026',
      readTime: '5 min read',
      excerpt: 'Face, arms, speech, time: a simple check that gets a stroke patient to treatment while it still works.',
      cover: 'assets/img/blog/know-the-signs-of-stroke.svg',
      takeaways: [
        'Sudden face droop, arm weakness or slurred speech means call 999 at once.',
        'Note the time symptoms began; it decides which treatments are possible.',
        'Never wait to see if it passes, and never drive yourself.'
      ],
      body: [
        { type: 'p', text: 'A stroke happens when blood flow to part of the brain is blocked or a blood vessel bleeds. Brain cells are lost with every minute that passes, so speed matters more than anything else you can do. The good news is that the warning signs are easy to remember.' },
        { type: 'h2', text: 'The FAST check' },
        { type: 'ul', items: [
          'Face: ask the person to smile. Does one side droop?',
          'Arms: ask them to raise both arms. Does one drift down or feel weak?',
          'Speech: is it slurred, confused, or hard to understand?',
          'Time: if you see any one of these, call 999 now.'
        ] },
        { type: 'p', text: 'Other sudden signs include loss of vision in one eye, double vision, a severe headache unlike any before, dizziness with loss of balance, or numbness on one side of the body.' },
        { type: 'h2', text: 'Why minutes matter' },
        { type: 'p', text: 'When a stroke is caused by a clot, medicine that dissolves it works best within about four and a half hours of the first symptom. For some patients with a large blocked vessel, a procedure to remove the clot can help for longer, but only a scan at a hospital can decide that. This is why the exact time the symptoms started is the most useful fact you can give the emergency team.' },
        { type: 'callout', text: 'Do not give food, water or tablets, including aspirin, before a scan. Some strokes are caused by bleeding, and aspirin can make them worse.' },
        { type: 'h2', text: 'What to do while you wait' },
        { type: 'ul', items: [
          'Call 999 or go straight to the nearest emergency department that has a CT scanner.',
          'Lay the person down with the head slightly raised and loosen tight clothing.',
          'Write down the time symptoms began and the medicines they take.',
          'Stay with them and keep them calm.'
        ] },
        { type: 'h2', text: 'A mini-stroke is still an emergency' },
        { type: 'p', text: 'Sometimes the symptoms vanish within minutes or hours. This is a transient ischaemic attack, or TIA. It is a warning that a full stroke may follow in the coming days, so it needs urgent assessment even if the person feels completely well again.' },
        { type: 'h2', text: 'Lowering your risk' },
        { type: 'p', text: 'High blood pressure is the biggest cause of stroke in Bangladesh. Have your pressure checked regularly, control diabetes and cholesterol, stop smoking and chewing tobacco such as jorda, and ask a doctor to check for an irregular heartbeat if you are over 60. Take preventive medicines exactly as prescribed, even when you feel well.' }
      ],
      related: ['migraine-or-tension-headache', 'first-seizure-what-next']
    },
    {
      slug: 'migraine-or-tension-headache',
      title: 'Migraine or Tension Headache? How to Tell',
      category: 'Headache',
      date: '2026-10-29',
      dateLabel: '29 Oct 2026',
      readTime: '4 min read',
      excerpt: 'Two common headaches feel different and are treated differently, so knowing which one you have matters.',
      cover: 'assets/img/blog/migraine-or-tension-headache.svg',
      takeaways: [
        'Migraine throbs, often on one side, with nausea or sensitivity to light.',
        'Tension headache feels like a tight band and rarely stops daily life.',
        'Taking painkillers on most days can make headaches worse.'
      ],
      body: [
        { type: 'p', text: 'Almost everyone has a headache now and then. Two types account for most of them, and they respond to different care. Telling them apart is the first step towards relief that lasts.' },
        { type: 'h2', text: 'What migraine feels like' },
        { type: 'p', text: 'Migraine is a throbbing or pulsing pain, usually on one side of the head, that builds over an hour or so and can last from four hours to three days. Most people also feel sick, and light, noise or strong smells become hard to bear. Walking up the stairs often makes it worse, so people prefer to lie down in a dark, quiet room.' },
        { type: 'p', text: 'Between attacks most people feel completely normal, which is one clue that separates migraine from headaches caused by other conditions.' },
        { type: 'p', text: 'About one in four people with migraine notice an aura before the pain: flashing lights, zigzag lines or blurred patches in vision that fade within an hour.' },
        { type: 'h2', text: 'What tension headache feels like' },
        { type: 'p', text: 'Tension headache is a dull, steady pressure on both sides, like a tight band around the head or a weight on the neck and shoulders. It is usually mild to moderate, there is no vomiting, and you can carry on with your day. Stress, long hours at a screen, poor sleep and skipped meals are common triggers.' },
        { type: 'h2', text: 'Common migraine triggers' },
        { type: 'ul', items: [
          'Missed meals or long fasts, including during Ramadan',
          'Too little or irregular sleep',
          'Strong sunlight, heat and dehydration',
          'Stress, and the let-down that follows it',
          'Hormonal changes around periods'
        ] },
        { type: 'h2', text: 'Keep a simple diary' },
        { type: 'p', text: 'For a month, write down when each headache starts, how long it lasts, what you ate, how you slept and which medicine you took. A diary often shows the pattern in minutes and helps your neurologist choose the right treatment.' },
        { type: 'callout', text: 'If you take painkillers on more than about ten days a month, tell your doctor. Frequent use can cause a rebound headache that keeps the cycle going.' },
        { type: 'h2', text: 'When to seek urgent care' },
        { type: 'p', text: 'Go to an emergency department if a headache comes on suddenly and is the worst of your life, or comes with weakness, confusion, trouble speaking, a stiff neck with fever, fainting, or follows a blow to the head. A new headache after the age of 50 also needs a prompt check.' }
      ],
      related: ['know-the-signs-of-stroke', 'sleep-and-brain-health']
    },
    {
      slug: 'first-seizure-what-next',
      title: 'After a First Seizure: What Happens Next',
      category: 'Epilepsy',
      date: '2026-10-16',
      dateLabel: '16 Oct 2026',
      readTime: '6 min read',
      excerpt: 'One seizure does not always mean epilepsy; here is what the assessment looks for and what to do in the moment.',
      cover: 'assets/img/blog/first-seizure-what-next.svg',
      takeaways: [
        'A single seizure does not automatically mean epilepsy.',
        'See a neurologist within days; an EEG and often a brain scan help find the cause.',
        'Call 999 if a seizure lasts more than five minutes.'
      ],
      body: [
        { type: 'p', text: 'Watching someone have a seizure, or having one yourself, is frightening. Most seizures stop on their own within a few minutes. What matters next is finding out why it happened.' },
        { type: 'h2', text: 'What to do during a seizure' },
        { type: 'ul', items: [
          'Stay calm and note the time it started.',
          'Clear the space around the person and cushion their head.',
          'Once the shaking stops, roll them onto their side.',
          'Do not hold them down and never put anything in their mouth.',
          'Stay until they are fully awake.'
        ] },
        { type: 'callout', text: 'Call 999 if the seizure lasts more than five minutes, if another follows without recovery in between, if there is an injury or breathing difficulty, or if it is the first ever seizure.' },
        { type: 'h2', text: 'One seizure is not always epilepsy' },
        { type: 'p', text: 'Epilepsy means a tendency to have repeated seizures. A single seizure can be triggered by a fever, very low blood sugar, severe sleep loss, alcohol or drug withdrawal, an infection of the brain, or a head injury. Fainting and some heart rhythm problems can also look like seizures, which is why a careful history from anyone who saw it is so useful.' },
        { type: 'h2', text: 'What the assessment includes' },
        { type: 'p', text: 'Your neurologist will ask exactly what happened before, during and after the episode. Common tests are blood tests, an EEG to record the brain\'s electrical activity, and an MRI or CT scan to look for a structural cause. A normal EEG does not rule out epilepsy, and sometimes the test is repeated.' },
        { type: 'h2', text: 'Starting medicine' },
        { type: 'p', text: 'Treatment is not always started after one seizure. If the tests show a high chance of another, daily medicine can prevent most seizures, and many people live seizure-free for years. Take it at the same time every day and never stop suddenly without advice.' },
        { type: 'p', text: 'Side effects such as drowsiness or dizziness are common in the first weeks and often settle. Tell your doctor about them rather than skipping doses; a small change in dose or timing usually helps.' },
        { type: 'h2', text: 'Everyday safety until you are reviewed' },
        { type: 'ul', items: [
          'Do not drive or swim alone, and avoid heights and open flames.',
          'Take showers instead of baths.',
          'Keep regular sleep hours and avoid missed meals.',
          'Tell a family member or colleague what to do if it happens again.'
        ] },
        { type: 'p', text: 'Bring any video of the episode to your appointment. A short clip filmed by a relative can tell a neurologist more than any description.' }
      ],
      related: ['sleep-and-brain-health', 'know-the-signs-of-stroke']
    },
    {
      slug: 'sleep-and-brain-health',
      title: 'Why Sleep Protects Your Brain',
      category: 'Lifestyle',
      date: '2026-10-02',
      dateLabel: '2 Oct 2026',
      readTime: '4 min read',
      excerpt: 'Deep sleep is when the brain files memories and clears waste, so protecting it is protecting your mind.',
      cover: 'assets/img/blog/sleep-and-brain-health.svg',
      takeaways: [
        'Most adults need seven to nine hours of sleep.',
        'Poor sleep affects memory, mood and headache and seizure control.',
        'Loud snoring with daytime sleepiness should be checked.'
      ],
      body: [
        { type: 'p', text: 'Sleep is not time lost. While you rest, the brain sorts the day\'s memories, resets its chemical balance and clears waste that builds up while you are awake. Research links long-term poor sleep with a higher risk of memory problems, low mood and stroke.' },
        { type: 'h2', text: 'What poor sleep does' },
        { type: 'p', text: 'After a bad night, attention, reaction time and decision-making all slip. Over months, short sleep is tied to high blood pressure and diabetes, both of which raise stroke risk. For people with migraine or epilepsy, missed sleep is one of the most common triggers for an attack, so a steady routine is part of treatment.' },
        { type: 'p', text: 'Shift work, late-night phone use and long commutes squeeze sleep for many people in Dhaka and other cities. Even one extra hour in bed on most nights can sharpen focus, and short daytime naps of twenty minutes can help without spoiling night sleep.' },
        { type: 'h2', text: 'Habits that help' },
        { type: 'ul', items: [
          'Go to bed and wake up at the same time, including weekends.',
          'Stop screens an hour before bed; keep the phone away from the pillow.',
          'Avoid tea, coffee and cola after mid-afternoon.',
          'Keep the room dark, cool and quiet; a fan helps in warm weather.',
          'Finish heavy meals at least two hours before sleep.',
          'Get daylight and a short walk in the morning.'
        ] },
        { type: 'h2', text: 'When it may be more than habit' },
        { type: 'p', text: 'Loud snoring with pauses in breathing, waking with a headache, or falling asleep during the day can point to sleep apnoea, which strains the heart and brain and is treatable. Acting out dreams, with shouting or kicking in sleep, and an irresistible urge to move the legs at night also deserve a medical opinion.' },
        { type: 'callout', text: 'Sleeping tablets are not a long-term fix. Ask your doctor before starting or stopping any sleep medicine, as some can cause confusion and falls.' },
        { type: 'h2', text: 'When to see a doctor' },
        { type: 'p', text: 'See a doctor if trouble sleeping lasts more than three weeks despite good habits, or if it comes with low mood, memory trouble or daytime drowsiness that affects work or driving. Treating the cause of poor sleep often improves the headaches, mood and concentration that came with it.' }
      ],
      related: ['migraine-or-tension-headache', 'forgetfulness-or-dementia']
    },
    {
      slug: 'tremor-when-to-worry',
      title: 'Hand Tremor: When to See a Neurologist',
      category: 'Movement',
      date: '2026-09-18',
      dateLabel: '18 Sep 2026',
      readTime: '5 min read',
      excerpt: 'Not every shaky hand is Parkinson\'s. Here is how the common kinds differ and when to get checked.',
      cover: 'assets/img/blog/tremor-when-to-worry.svg',
      takeaways: [
        'Most tremors are not Parkinson\'s disease.',
        'Shaking at rest points one way; shaking when using the hand points another.',
        'Early assessment makes treatment simpler and more effective.'
      ],
      body: [
        { type: 'p', text: 'A trembling hand worries people, and Parkinson\'s disease is the first fear. In truth, most tremors have other causes, and many can be treated well. What matters is the pattern.' },
        { type: 'h2', text: 'Common causes' },
        { type: 'p', text: 'Physiological tremor is a fine shake that everyone has and that grows with tiredness, anxiety, caffeine or some medicines. Essential tremor is the most common tremor disorder: it appears when you hold a cup, write or pour, often runs in families, and may affect the head or voice. An overactive thyroid and certain drugs can also cause shaking.' },
        { type: 'h2', text: 'Tremor in Parkinson\'s disease' },
        { type: 'p', text: 'The Parkinson\'s tremor usually shows up when the hand is resting, such as in the lap, and settles when you reach for something. It often starts on one side. Alongside it, people notice slower movement, smaller handwriting, stiffness, a softer voice, less arm swing when walking, and sometimes loss of smell or acting out dreams.' },
        { type: 'p', text: 'These features usually build slowly over months. Because they are easy to put down to age or tiredness, many people wait years before a check, yet earlier treatment helps movement, balance and independence.' },
        { type: 'h2', text: 'Quick comparison' },
        { type: 'ul', items: [
          'Shakes while resting and eases with use: more typical of Parkinson\'s.',
          'Shakes while holding a cup or writing: more typical of essential tremor.',
          'Appears suddenly, with weakness or speech trouble: seek emergency care.'
        ] },
        { type: 'h2', text: 'When to book a visit' },
        { type: 'ul', items: [
          'The tremor is getting worse or spreading.',
          'It interferes with eating, writing or work.',
          'It comes with slowness, stiffness, balance problems or falls.',
          'It started after a new medicine.'
        ] },
        { type: 'callout', text: 'A sudden tremor together with weakness, facial droop or slurred speech may be a stroke. Call 999.' },
        { type: 'h2', text: 'What the visit involves' },
        { type: 'p', text: 'Diagnosis rests mostly on a careful history and examination, watching how the hands move at rest, in posture and during tasks. Blood tests, and sometimes a brain scan, rule out other causes. Treatment is matched to the type: medicine, therapy and simple aids can make daily tasks easier. Bring a list of all your medicines, and a short phone video of the tremor can help. Most people leave with a clear name for the problem, a plan, and often real relief from the worry itself.' }
      ],
      related: ['forgetfulness-or-dementia', 'sleep-and-brain-health']
    },
    {
      slug: 'forgetfulness-or-dementia',
      title: 'Forgetfulness or Dementia? Spotting the Difference',
      category: 'Memory',
      date: '2026-08-30',
      dateLabel: '30 Aug 2026',
      readTime: '5 min read',
      excerpt: 'Misplaced keys are normal. Knowing which changes deserve a check helps families act early and calmly.',
      cover: 'assets/img/blog/forgetfulness-or-dementia.svg',
      takeaways: [
        'Occasional forgetting is part of normal ageing.',
        'Getting lost in familiar places or repeating questions needs assessment.',
        'Some memory loss is reversible, so an early check is worthwhile.'
      ],
      body: [
        { type: 'p', text: 'Everyone forgets a name or walks into a room and loses the reason. This becomes a concern only when the changes are new, steady, and begin to disrupt daily life. Families often notice first.' },
        { type: 'h2', text: 'Usually normal' },
        { type: 'ul', items: [
          'Forgetting a name but remembering it later',
          'Misplacing glasses or keys now and then',
          'Needing a reminder for an appointment',
          'Being slower to learn a new gadget'
        ] },
        { type: 'h2', text: 'Worth a medical check' },
        { type: 'ul', items: [
          'Asking the same question again and again within a short time',
          'Getting lost on a familiar route',
          'Trouble managing money, bills or medicines that were once easy',
          'Forgetting recent conversations while remembering old ones well',
          'Changes in mood, suspicion or behaviour that are out of character',
          'Difficulty finding everyday words'
        ] },
        { type: 'h2', text: 'Not all memory loss is dementia' },
        { type: 'p', text: 'Low vitamin B12, an underactive thyroid, depression, poor sleep, some medicines, infections and hearing loss can all cloud memory. Many of these can be corrected, which is why a full assessment is better than assuming the worst. Dementia itself is a group of conditions, of which Alzheimer\'s disease is the most common, and vascular causes linked to blood pressure and diabetes are also frequent.' },
        { type: 'p', text: 'Mild memory trouble that is noticeable but does not yet stop daily tasks is called mild cognitive impairment. Some people stay stable for years, and some progress, so a baseline assessment and a repeat visit later give the clearest picture.' },
        { type: 'h2', text: 'What an assessment involves' },
        { type: 'p', text: 'A neurologist talks with the patient and a close family member, carries out short memory and thinking tests, examines the nervous system, and arranges blood tests and a brain scan where needed. Treatment can ease symptoms and support independence for longer, though it cannot cure the underlying disease.' },
        { type: 'callout', text: 'Sudden confusion, or memory loss after a head injury, is an emergency. Seek care immediately.' },
        { type: 'h2', text: 'Protecting your memory' },
        { type: 'p', text: 'Keep blood pressure and diabetes under control, stay physically active, sleep well, remain socially connected, correct hearing loss, and keep learning. If you are worried about a parent, go with them to the appointment and bring examples of what you have noticed. Approach the conversation with patience: the aim is support, not blame, and an early answer, whatever it is, makes planning easier for everyone.' }
      ],
      related: ['sleep-and-brain-health', 'tremor-when-to-worry']
    }
  ];
})();
