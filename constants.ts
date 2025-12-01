import { LegalRight, FundamentalDuty, LawTopic } from './types';

export const FUNDAMENTAL_RIGHTS: LegalRight[] = [
  {
    id: 'r1',
    title: 'Right to Equality',
    article: 'Articles 14-18',
    description: 'Guarantees equal treatment before the law and prohibits discrimination on grounds of religion, race, caste, sex, or place of birth.',
    example: 'A government office cannot reject your job application just because of your gender or caste.',
    icon: 'Scale'
  },
  {
    id: 'r2',
    title: 'Right to Freedom',
    article: 'Articles 19-22',
    description: 'Includes freedom of speech, assembly, association, movement, residence, and profession.',
    example: 'You can criticize government policies peacefully without fear of arrest (with reasonable restrictions).',
    icon: 'Mic'
  },
  {
    id: 'r3',
    title: 'Right Against Exploitation',
    article: 'Articles 23-24',
    description: 'Prohibits human trafficking, forced labor, and employment of children in hazardous jobs.',
    example: 'It is illegal for a factory to employ children under 14 years of age.',
    icon: 'ShieldAlert'
  },
  {
    id: 'r4',
    title: 'Right to Freedom of Religion',
    article: 'Articles 25-28',
    description: 'Freedom to profess, practice, and propagate any religion.',
    example: 'You are free to visit a temple, mosque, church, or gurudwara of your choice.',
    icon: 'Heart'
  },
  {
    id: 'r5',
    title: 'Cultural & Educational Rights',
    article: 'Articles 29-30',
    description: 'Protects the interests of minorities and allows them to establish educational institutions.',
    example: 'Linguistic minorities can set up schools to teach in their own language.',
    icon: 'BookOpen'
  },
  {
    id: 'r6',
    title: 'Right to Constitutional Remedies',
    article: 'Article 32',
    description: 'Allows citizens to approach the Supreme Court if their fundamental rights are violated.',
    example: 'If police detain you illegally, you can file a petition in court for your release.',
    icon: 'Gavel'
  }
];

export const FUNDAMENTAL_DUTIES: FundamentalDuty[] = [
  {
    id: 'd1',
    title: 'Respect the Constitution',
    description: 'Abide by the Constitution and respect its ideals, the National Flag, and the National Anthem.',
    example: 'Standing up for the National Anthem when played officially.'
  },
  {
    id: 'd2',
    title: 'Cherish Freedom Struggle',
    description: 'Cherish and follow the noble ideals which inspired our national struggle for freedom.',
    example: 'Promoting peace and non-violence in daily life.'
  },
  {
    id: 'd3',
    title: 'Protect Sovereignty',
    description: 'Uphold and protect the sovereignty, unity, and integrity of India.',
    example: 'Not participating in activities that threaten the unity of the country.'
  },
  {
    id: 'd4',
    title: 'Defend the Country',
    description: 'Defend the country and render national service when called upon to do so.',
    example: 'Helping during national emergencies or disasters.'
  },
  {
    id: 'd5',
    title: 'Promote Harmony',
    description: 'Promote harmony and the spirit of common brotherhood amongst all people.',
    example: 'Treating neighbors of different religions with respect and friendship.'
  }
];

export const MAJOR_LAWS: LawTopic[] = [
  {
    id: 'l1',
    title: 'First Information Report (FIR)',
    actName: 'Code of Criminal Procedure (CrPC) / BNSS',
    simplifiedExplanation: 'An FIR is the first step to setting the criminal justice in motion. It is a written document prepared by police when they receive information about a cognizable offence.',
    keyPoints: [
      'Police MUST register an FIR for cognizable offences.',
      'You are entitled to a free copy of the FIR.',
      'If police refuse, you can send the info to the Superintendent of Police by post.'
    ]
  },
  {
    id: 'l2',
    title: 'Consumer Rights',
    actName: 'Consumer Protection Act, 2019',
    simplifiedExplanation: 'Protects buyers from unfair trade practices, defective goods, and poor services.',
    keyPoints: [
      'Right to safety and information.',
      'Right to choose and be heard.',
      'Right to seek redressal against unfair trade practices.'
    ]
  },
  {
    id: 'l3',
    title: 'Protection from Arrest',
    actName: 'Article 22 & CrPC',
    simplifiedExplanation: 'Safeguards for a person who is arrested or detained.',
    keyPoints: [
      'Right to be informed of the grounds of arrest.',
      'Right to consult a lawyer.',
      'Must be produced before a magistrate within 24 hours.'
    ]
  },
  {
    id: 'l4',
    title: 'Right to Information',
    actName: 'RTI Act, 2005',
    simplifiedExplanation: 'Allows citizens to request information from public authorities to promote transparency.',
    keyPoints: [
      'Any citizen can request info.',
      'Authority must reply within 30 days.',
      'Nominal fee applies (except for BPL).'
    ]
  }
];

export const HELPLINES = [
  { name: 'Police', number: '100 / 112' },
  { name: 'Ambulance', number: '102 / 108' },
  { name: 'Fire', number: '101' },
  { name: 'Women Helpline', number: '1091' },
  { name: 'Cyber Crime', number: '1930' },
  { name: 'Child Helpline', number: '1098' },
  { name: 'Consumer Helpline', number: '1800-11-4000' }
];