export interface AreaOfCare {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  approach: string;
  outcomes: string[];
}

export const DOCTOR_CONFIG = {
  name: "Dr. Sairaj Tawde",
  qualification: "BHMS, MD (Homeopathy)",
  experience: "12+ Years of Practice",
  clinicName: "Dr. Tawde's Homeopathic Clinic & Integrative Care",
  location: "Bandra West, Mumbai",
  address: "Suite 402, Waterfield Road, Bandra West, Mumbai, Maharashtra 400050",
  phone: "+91 98200 12345",
  whatsapp: "+91 98200 12345",
  email: "consultations@drsairajtawde.com",
  openingHours: "Mon – Sat: 10:00 AM – 07:00 PM | Sun: By Prior Appointment",
  socialLinks: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  bio: "Dr. Sairaj Tawde provides individualised homeopathic consultations with an emphasis on understanding each patient's unique health history, physiological concerns, and overall wellbeing.",
  trustHighlights: [
    { label: "Years of Clinical Practice", value: "12+" },
    { label: "Professional Qualification", value: "BHMS, MD" },
    { label: "Based in", value: "Bandra West, Mumbai" },
  ],
  areasOfCare: [
    {
      id: "chronic-health",
      title: "Chronic Health",
      subtitle: "Long-term wellness restoration",
      description:
        "Addressing complex, persistent health challenges through deep individual case analysis and targeted constitutional homeopathy.",
      approach:
        "We evaluate full clinical history, metabolic patterns, lifestyle stressors, and previous treatments to identify underlying constitutional sensitivities.",
      outcomes: [
        "Sustained symptom mitigation",
        "Improved vitality and resilience",
        "Gradual reduction in acute flare-ups",
      ],
    },
    {
      id: "womens-health",
      title: "Women's Health",
      subtitle: "Hormonal balance & life transitions",
      description:
        "Gentle, supportive homeopathic care across reproductive milestones, hormonal shifts, and physiological transitions.",
      approach:
        "Focusing on natural hormonal rhythm, metabolic harmony, and emotional equilibrium without disruptive intervention.",
      outcomes: [
        "Balanced menstrual cycles",
        "Smoother perimenopause & menopause transitions",
        "Restored energy and mood balance",
      ],
    },
    {
      id: "childrens-health",
      title: "Children's Health",
      subtitle: "Gentle care for developing immune systems",
      description:
        "Non-invasive homeopathic support for pediatric recurring sensitivities, sleep rhythm, and developmental vitality.",
      approach:
        "Tailored micro-doses suitable for children, focusing on building long-term natural resilience in a calm clinical environment.",
      outcomes: [
        "Enhanced natural immune strength",
        "Calm digestive & nervous systems",
        "Gentle relief for childhood sensitivities",
      ],
    },
    {
      id: "skin-allergy",
      title: "Skin & Allergy Concerns",
      subtitle: "Dermatological & immune harmony",
      description:
        "Understanding cutaneous manifestations as expressions of systemic immune balance.",
      approach:
        "Rather than suppressing surface symptoms, we focus on internal balance, detoxification pathways, and inflammatory modulation.",
      outcomes: [
        "Calmer skin barrier function",
        "Reduced environmental reactivity",
        "Longer periods of healthy skin clarity",
      ],
    },
    {
      id: "digestive-health",
      title: "Digestive Health",
      subtitle: "Gut health & metabolic comfort",
      description:
        "Restoring gut-microbiome signaling, digestive ease, and nutrient absorption through individual remedy selection.",
      approach:
        "Analyzing dietary patterns, stress response in the gut axis, and specific digestive discomfort triggers.",
      outcomes: [
        "Reduced bloating & abdominal distress",
        "Optimized bowel regularity",
        "Improved energy post-meals",
      ],
    },
    {
      id: "lifestyle-wellbeing",
      title: "Lifestyle & Wellbeing",
      subtitle: "Stress resilience & vital energy",
      description:
        "Holistic care for burnout, restorative sleep quality, and chronic stress adaptation.",
      approach:
        "Synthesizing homeopathic constitutional support with practical sleep hygiene and nervous system regulation.",
      outcomes: [
        "Deeper, restorative sleep",
        "Enhanced mental clarity under stress",
        "Sustained daily vitality",
      ],
    },
  ] as AreaOfCare[],
  journeySteps: [
    {
      number: "01",
      title: "BOOK",
      description:
        "Select a suitable time for your initial comprehensive consultation via our private portal or WhatsApp.",
    },
    {
      number: "02",
      title: "CONSULT",
      description:
        "A 60–90 minute deep-dive clinical interview exploring full personal health history, symptoms, and lifestyle.",
    },
    {
      number: "03",
      title: "PERSONALISED APPROACH",
      description:
        "Receiving your custom homeopathic remedy prescription, dosage schedule, and tailored recommendations.",
    },
    {
      number: "04",
      title: "FOLLOW-UP",
      description:
        "Structured review at 4–6 week intervals to monitor progress, adjust remedies, and maintain optimal wellbeing.",
    },
  ],
  testimonial: {
    quote:
      "Dr. Tawde’s patient-centred approach created an atmosphere of genuine understanding. His remedy selection brought a noticeable change to my health that had eluded me for years.",
    author: "Private Patient",
    location: "Mumbai, India",
  },
};
