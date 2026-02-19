export interface LegalService {
    id: string;
    name: string;
    description: string;
    price: string;
    rating: number;
    badge: string;
    features: string[];
    icon: string; // SVG path or emoji symbol
}

export const legalServices: LegalService[] = [
    {
        id: 'criminal-defense',
        name: 'Criminal Defense',
        description: 'Unwavering representation in the face of prosecution. Every argument refined, every precedent weaponized in your favor.',
        price: 'From $2,500',
        rating: 4.9,
        badge: 'MOST SOUGHT',
        features: ['Trial Strategy', 'Evidence Analysis', 'Jury Consultation'],
        icon: '⚖️'
    },
    {
        id: 'civil-litigation',
        name: 'Civil Litigation',
        description: 'Precision-crafted legal arguments delivered with the gravity of a gavel. We do not settle — we prevail.',
        price: 'From $1,800',
        rating: 5.0,
        badge: 'HIGHEST RATED',
        features: ['Discovery', 'Depositions', 'Motion Practice'],
        icon: '📜'
    },
    {
        id: 'appellate',
        name: 'Appellate Review',
        description: 'When the verdict must be challenged. We dissect trial records with surgical precision and argue before the highest courts.',
        price: 'From $3,200',
        rating: 4.8,
        badge: 'SPECIALIZED',
        features: ['Brief Writing', 'Oral Arguments', 'Record Analysis'],
        icon: '🏛️'
    }
];

export interface PillarHighlight {
    title: string;
    description: string;
    position: 'left' | 'right';
    quote?: string;
}

export const pillars: PillarHighlight[] = [
    {
        title: 'Ironclad Arguments',
        description: 'Every case we take is built on an unshakeable foundation of evidence, precedent, and unrelenting preparation.',
        position: 'left',
        quote: '"The law is reason, free from passion."'
    },
    {
        title: 'Unwavering Ethics',
        description: 'Our chambers operate under the strictest code of legal ethics. Your truth is protected with absolute discretion.',
        position: 'right',
        quote: '"Justice delayed is justice denied."'
    },
    {
        title: 'Trial-Hardened Veterans',
        description: 'Decades of courtroom experience distilled into every strategy, every motion, every word spoken before the bench.',
        position: 'left',
        quote: '"The scales of justice never lie still."'
    },
    {
        title: 'Verdict-Focused',
        description: 'We measure success in verdicts, not billable hours. Every resource deployed toward a singular outcome: your victory.',
        position: 'right',
        quote: '"Injustice anywhere is a threat to justice everywhere."'
    }
];
