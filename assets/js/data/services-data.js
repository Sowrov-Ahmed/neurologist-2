/* PART 2: assets/js/data/services-data.js
   Defines window.DAK_SERVICES (8 services). Plain script, no modules. */
(function () {
  'use strict';
  function svg(p) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6" aria-hidden="true">' + p + '</svg>';
  }
  var FU = "৳ 700 within 30 days";
  var DUR = "15 to 20 minutes";

  window.DAK_SERVICES = [
    {
      slug: "stroke-prevention-recovery",
      name: "Stroke Prevention & Recovery",
      short: "Rapid assessment, risk control and structured recovery",
      fromFee: 1200,
      group: "Brain & Stroke",
      icon: svg('<path d="M3 12h4l2-5 3 10 2-5h7"/>'),
      image: "assets/img/services/stroke-prevention-recovery.svg",
      overview: "Stroke needs fast action and a clear plan afterwards. Dr. Ayesha assesses your risk, brings it under control and guides recovery one step at a time.",
      conditions: ["Ischaemic stroke", "Transient ischaemic attack (mini-stroke)", "Haemorrhagic stroke follow-up", "High blood pressure and stroke risk", "Carotid and blood vessel narrowing", "Post-stroke weakness and speech problems"],
      symptoms: ["Sudden drooping of one side of the face", "Weakness or numbness in one arm or leg", "Slurred speech or trouble finding words", "Sudden loss of vision or severe dizziness", "A sudden, severe headache unlike any before"],
      pathway: [
        { title: "Assessment", text: "A focused history and full neurological examination." },
        { title: "Scans and bloods", text: "Review of your CT, MRI, heart and blood results." },
        { title: "Risk plan", text: "Pressure, sugar, cholesterol and medicines set in writing." },
        { title: "Recovery", text: "Rehabilitation goals, with regular reviews to track progress." }
      ],
      tests: ["Brain CT and MRI review", "Carotid Doppler review", "Blood pressure, sugar and cholesterol review", "ECG and heart rhythm review"],
      visit: { duration: DUR, fee: "৳ 1,200", followUp: FU },
      faqs: [
        { q: "What should I do if I think someone is having a stroke?", a: "Call 999 or go to the nearest emergency department at once. Every minute matters, so do not wait for a chamber visit." },
        { q: "How much can I recover after a stroke?", a: "Many people regain a great deal of movement and speech, especially with early rehabilitation and steady follow-up." },
        { q: "How do I lower the risk of a second stroke?", a: "Keep blood pressure, sugar and cholesterol in range, take preventive medicines every day, stay active and stop smoking." }
      ],
      related: ["memory-cognitive-health", "tele-neurology"]
    },
    {
      slug: "epilepsy-care",
      name: "Epilepsy Care",
      short: "Accurate diagnosis and long-term seizure control",
      fromFee: 1200,
      group: "Seizure & Headache",
      icon: svg('<path d="M2 12h3l2-6 3 12 3-9 2 3h7"/>'),
      image: "assets/img/services/epilepsy-care.svg",
      overview: "The right diagnosis decides the right treatment. Dr. Ayesha confirms the seizure type, chooses the lowest effective medicine and plans daily life around it.",
      conditions: ["Focal and generalised epilepsy", "First unprovoked seizure", "Febrile and childhood seizures", "Epilepsy in pregnancy", "Seizures after stroke or head injury", "Fainting and non-epileptic episodes"],
      symptoms: ["Sudden blank staring or lost time", "Jerking of the arms or legs", "Unexplained falls or loss of awareness", "A strange smell, taste or rising feeling beforehand", "Confusion or deep tiredness after an episode"],
      pathway: [
        { title: "Detailed history", text: "Your account, a witness account and any phone video." },
        { title: "EEG and imaging", text: "Brain wave recording and MRI where it is needed." },
        { title: "Medicine plan", text: "The simplest regimen that controls seizures with few side effects." },
        { title: "Long-term review", text: "Regular checks on control, safety, work and family plans." }
      ],
      tests: ["EEG recording in the chamber", "Sleep-deprived EEG when needed", "MRI brain review", "Blood tests and medicine levels"],
      visit: { duration: DUR, fee: "৳ 1,200", followUp: FU },
      faqs: [
        { q: "Can epilepsy be controlled?", a: "Most people reach good seizure control with the right medicine taken regularly, and many live fully active lives." },
        { q: "Will I need medicine for life?", a: "Some people can reduce treatment after years without seizures. This is decided together, and you should never stop medicine on your own." },
        { q: "Is it safe to work, travel or swim?", a: "It depends on how well your seizures are controlled. Dr. Ayesha gives clear advice for work, travel, water and heights." }
      ],
      related: ["eeg-nerve-conduction-tests", "tele-neurology"]
    },
    {
      slug: "headache-migraine-clinic",
      name: "Headache & Migraine Clinic",
      short: "Find the trigger, break the cycle",
      fromFee: 1200,
      group: "Seizure & Headache",
      icon: svg('<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'),
      image: "assets/img/services/headache-migraine-clinic.svg",
      overview: "Most headaches follow a pattern, and finding it is half the cure. Dr. Ayesha separates migraine from tension and warning-sign headaches, then builds a plan you can live with.",
      conditions: ["Migraine with and without aura", "Tension-type headache", "Cluster headache", "Medication-overuse headache", "Chronic daily headache", "Headache after head injury"],
      symptoms: ["Throbbing pain on one side of the head", "Nausea, or sensitivity to light and sound", "Zigzag lines or flashes before the pain", "Headache on most days of the month", "Pain that wakes you from sleep"],
      pathway: [
        { title: "Headache history", text: "Timing, triggers, sleep, food and your pain diary." },
        { title: "Examination", text: "A neurological check, including a screen for warning signs." },
        { title: "Treatment plan", text: "Attack medicine, prevention and trigger control in plain steps." },
        { title: "Fine-tuning", text: "Review at four to six weeks and adjust to how you respond." }
      ],
      tests: ["Full neurological examination", "Headache diary review", "Blood pressure and eye check", "MRI brain when warning signs are present"],
      visit: { duration: DUR, fee: "৳ 1,200", followUp: FU },
      faqs: [
        { q: "Do I need a scan for migraine?", a: "Usually not. A scan is advised when there are warning signs, such as a new pattern after 50 or weakness with the pain." },
        { q: "How does a headache diary help?", a: "It shows triggers, timing and how well treatment works, which often points to the cause faster than tests do." },
        { q: "Can migraine be prevented?", a: "Yes. Regular sleep, trigger control and, when needed, a daily preventive medicine can cut attacks sharply." }
      ],
      related: ["tele-neurology", "stroke-prevention-recovery"]
    },
    {
      slug: "movement-disorders",
      name: "Movement Disorders",
      short: "Tremor, stiffness and balance care for Parkinson's and beyond",
      fromFee: 1200,
      group: "Movement & Memory",
      icon: svg('<path d="M8 12V5.5a1.5 1.5 0 013 0V11M11 10V4.5a1.5 1.5 0 013 0V10M14 10V6a1.5 1.5 0 013 0v7c0 4-2 7-6 7s-5-2-6-5l-1-3a1.5 1.5 0 012.6-1.2L8 13"/>'),
      image: "assets/img/services/movement-disorders.svg",
      overview: "Tremor, slowness and stiffness can often be eased well once the cause is clear. Dr. Ayesha treats Parkinson's disease and related conditions with medicine, exercise and family guidance.",
      conditions: ["Parkinson's disease", "Essential tremor", "Dystonia", "Restless legs syndrome", "Gait and balance disorders", "Drug-induced movement problems"],
      symptoms: ["A hand that shakes at rest or when holding a cup", "Slow movement, small handwriting or shuffling steps", "Stiff arms or legs", "Poor balance or repeated falls", "Involuntary twisting or jerking movements"],
      pathway: [
        { title: "Movement exam", text: "Observation of tremor, walking, tone and reflexes." },
        { title: "Diagnosis", text: "A clear name for the problem and a baseline to measure against." },
        { title: "Treatment", text: "Medicines timed to your day, with exercise and physiotherapy advice." },
        { title: "Regular tuning", text: "Doses and goals adjusted as your needs change." }
      ],
      tests: ["Gait and balance assessment", "Medicine response review", "Blood tests for reversible causes", "MRI brain when the picture is unclear"],
      visit: { duration: DUR, fee: "৳ 1,200", followUp: FU },
      faqs: [
        { q: "Is every tremor Parkinson's disease?", a: "No. Essential tremor, thyroid problems, anxiety and some medicines also cause tremor, and the treatment differs for each." },
        { q: "Can Parkinson's disease be treated?", a: "Yes. Medicine, exercise and physiotherapy keep symptoms controlled for many years." },
        { q: "Should a family member come to the visit?", a: "It helps a great deal. Family often notice slowness and changes that the patient does not." }
      ],
      related: ["memory-cognitive-health", "tele-neurology"]
    },
    {
      slug: "memory-cognitive-health",
      name: "Memory & Cognitive Health",
      short: "Early detection and steady support for patients and families",
      fromFee: 1200,
      group: "Movement & Memory",
      icon: svg('<circle cx="6" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="17" r="2"/><path d="M8 7h8M7.2 8.8l3.8 6.4M16.8 8.8l-3.8 6.4"/>'),
      image: "assets/img/services/memory-cognitive-health.svg",
      overview: "Not every lapse is dementia, and some causes can be reversed. Dr. Ayesha looks at memory, mood and daily function together with the family, then plans care for home.",
      conditions: ["Mild cognitive impairment", "Alzheimer's disease", "Vascular dementia", "Lewy body and frontotemporal dementia", "Reversible causes such as B12 or thyroid problems", "Memory change after stroke or head injury"],
      symptoms: ["Repeating questions or stories", "Misplacing things in unusual places", "Trouble with names, bills or familiar routes", "Changes in mood, sleep or personality", "Difficulty following a conversation or a recipe"],
      pathway: [
        { title: "Family conversation", text: "Time with the patient and a relative who knows the daily picture." },
        { title: "Memory screening", text: "Simple tasks that measure memory, attention and language." },
        { title: "Scans and bloods", text: "A search for treatable causes and for changes on MRI." },
        { title: "Care plan", text: "Medicines, routines and safety steps for the home." }
      ],
      tests: ["Cognitive screening questionnaire", "Blood tests for B12, thyroid and sugar", "MRI brain review", "Review of current medicines"],
      visit: { duration: DUR, fee: "৳ 1,200", followUp: FU },
      faqs: [
        { q: "Is forgetfulness a sign of dementia?", a: "Not always. Stress, poor sleep, low vitamin levels and some medicines all cause forgetfulness, so a proper check is worth doing." },
        { q: "Can memory loss be reversed?", a: "Some causes can, such as B12 or thyroid problems. Others cannot be reversed but can be slowed, and support improves daily life." },
        { q: "Should my parent come alone?", a: "Please bring a family member who sees them every day. Their account is as important as the examination." }
      ],
      related: ["movement-disorders", "stroke-prevention-recovery"]
    },
    {
      slug: "neuropathy-nerve-pain",
      name: "Neuropathy & Nerve Pain",
      short: "Relief for numbness, tingling and burning pain",
      fromFee: 1200,
      group: "Nerves & Testing",
      icon: svg('<path d="M3 18c4 0 4-12 9-12s5 12 9 12"/><circle cx="12" cy="6" r="1.2"/>'),
      image: "assets/img/services/neuropathy-nerve-pain.svg",
      overview: "Nerve symptoms have a cause worth finding, from diabetes to a trapped nerve. Dr. Ayesha maps where the problem lies, treats the cause and eases the pain.",
      conditions: ["Diabetic neuropathy", "Carpal tunnel and other nerve entrapments", "Sciatica and radiculopathy", "Vitamin deficiency neuropathy", "Guillain-Barré syndrome follow-up", "Trigeminal neuralgia"],
      symptoms: ["Tingling or pins and needles in hands and feet", "Burning pain that is worse at night", "Numbness or loss of feeling in the toes", "Weak grip or a dragging foot", "Electric-shock pain in the face or limbs"],
      pathway: [
        { title: "Symptom mapping", text: "Where, when and how the nerve symptoms appear." },
        { title: "Nerve studies", text: "NCS/EMG in the chamber when the cause is unclear." },
        { title: "Cause and treatment", text: "Sugar, vitamin and pressure problems treated at the source." },
        { title: "Pain control", text: "Targeted medicines and follow-up to bring relief." }
      ],
      tests: ["NCS/EMG nerve conduction study", "Blood sugar, B12 and thyroid levels", "Foot and sensation examination", "Spine MRI review where needed"],
      visit: { duration: DUR, fee: "৳ 1,200", followUp: FU },
      faqs: [
        { q: "Can damaged nerves recover?", a: "Often, yes, when the cause is treated early. Recovery is slow, so steady follow-up matters." },
        { q: "Is an NCS/EMG painful?", a: "You feel brief tingling and mild discomfort. The study takes about 30 to 45 minutes." },
        { q: "Why do my feet burn at night?", a: "Damaged small nerve fibres fire more at rest. Treating the cause and adding nerve-pain medicine usually helps." }
      ],
      related: ["eeg-nerve-conduction-tests", "tele-neurology"]
    },
    {
      slug: "eeg-nerve-conduction-tests",
      name: "EEG & Nerve Conduction Tests",
      short: "In-chamber brain and nerve testing, reported fast",
      fromFee: 2000,
      group: "Nerves & Testing",
      icon: svg('<rect x="3" y="4" width="18" height="13" rx="1"/><path d="M6 11h3l1.5-3 2 6 1.5-3H18M9 21h6"/>'),
      image: "assets/img/services/eeg-nerve-conduction-tests.svg",
      overview: "Testing is done in the chamber, so you meet the doctor and get your result in one visit. Dr. Ayesha reads every recording herself and explains what it means.",
      conditions: ["Epilepsy and seizure work-up", "Unexplained blackouts and spells", "Carpal tunnel and nerve entrapment", "Peripheral neuropathy", "Radiculopathy", "Muscle weakness and wasting"],
      symptoms: ["Blackouts or spells with no clear cause", "Tingling or numbness that will not settle", "Weakness in a hand, arm or leg", "Muscle cramps or visible wasting", "Neck or back pain that spreads down a limb"],
      pathway: [
        { title: "Booking", text: "Choose the study with your visit so the equipment is ready." },
        { title: "Recording", text: "Painless electrodes or fine needles, with the process explained." },
        { title: "Reading", text: "Dr. Ayesha reviews the full recording herself." },
        { title: "Report and plan", text: "A written report and a clear next step, usually the same visit." }
      ],
      tests: ["EEG, ৳ 2,000", "NCS/EMG, ৳ 4,000", "Sleep-deprived EEG on request", "Outside report review, ৳ 500"],
      visit: { duration: "30 to 60 minutes", fee: "৳ 2,000", followUp: FU },
      faqs: [
        { q: "How should I prepare for an EEG?", a: "Wash your hair the night before, avoid oil or gel, eat normally and take usual medicines unless told otherwise." },
        { q: "Can I have the study on the same day as my visit?", a: "Often, yes. Tell the chamber when you book so the equipment and time are reserved." },
        { q: "How soon will I get the report?", a: "Reports are usually ready within two working days, and urgent recordings are read the same day." }
      ],
      related: ["epilepsy-care", "neuropathy-nerve-pain"]
    },
    {
      slug: "tele-neurology",
      name: "Tele-Neurology",
      short: "Specialist review by video, prescriptions sent digitally",
      fromFee: 1000,
      group: "Online",
      icon: svg('<rect x="4" y="5" width="16" height="11" rx="1"/><path d="M2 20h20M9 11h1.5l1-2 1.5 4 1-2H15"/>'),
      image: "assets/img/services/tele-neurology.svg",
      overview: "A specialist consultation from home, on Friday evenings. Dr. Ayesha reviews your history and reports on video and sends the prescription to you digitally.",
      conditions: ["Follow-up reviews", "Medicine adjustments", "Review of outside scans and reports", "Second opinions", "Headache and migraine review", "Stroke and epilepsy follow-up"],
      symptoms: ["You cannot travel to a chamber", "You live outside Dhaka or Sylhet", "You have a recent scan or report to discuss", "You have medicine questions between visits", "You are caring for a parent in another city"],
      pathway: [
        { title: "Book a slot", text: "Pick a Friday evening slot between 8:00 PM and 10:00 PM." },
        { title: "Send reports", text: "Share scans and reports on WhatsApp before the call." },
        { title: "Video visit", text: "A private call, with the link sent by SMS and email." },
        { title: "Digital prescription", text: "Your prescription and advice sent straight after the call." }
      ],
      tests: ["Review of MRI, CT and EEG reports", "Review of blood test results", "Medicine list review", "Home blood pressure and seizure diary review"],
      visit: { duration: DUR, fee: "৳ 1,000", followUp: FU },
      faqs: [
        { q: "When are video consultations held?", a: "Every Friday from 8:00 PM to 10:00 PM. The link comes by SMS and email once you book." },
        { q: "Can I have a first consultation online?", a: "For many problems, yes. If an examination is needed, Dr. Ayesha will advise a chamber visit." },
        { q: "How do I receive my prescription?", a: "It is sent digitally by email or WhatsApp straight after the consultation." }
      ],
      related: ["headache-migraine-clinic", "epilepsy-care"]
    }
  ];
})();
