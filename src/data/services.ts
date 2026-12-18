import {
  ActivityIcon, BoneIcon, CrownIcon, HeartPulseIcon, ScanLineIcon, ScissorsIcon,
  ShieldCheckIcon, SmileIcon, SparklesIcon, StethoscopeIcon, type LucideIcon
} from 'lucide-react'
import type { Localized } from 'src/core/types'
import type { ImageKey } from 'src/data/images.ts'

export interface Treatment {
  name: Localized
  text: Localized
}

export interface Service {
  slug: string
  icon: LucideIcon
  image: ImageKey
  /** Featured services get a wide card with a photo. */
  isFeatured?: boolean
  title: Localized
  summary: Localized
  intro: Localized
  treatments: Array<Treatment>
}

/** Compiled from public listings. Confirm with the clinic which treatments are currently offered. */
export const services: Array<Service> = [
  {
    slug: 'general-dentistry',
    icon: StethoscopeIcon,
    image: 'patientTreatment',
    isFeatured: true,
    title: { ka: 'ზოგადი სტომატოლოგია', en: 'General dentistry' },
    summary: {
      ka: 'დათვალიერება, კარიესის მკურნალობა, დაბჟენა და კბილის აღდგენა.',
      en: 'Examinations, caries treatment, fillings and restorations.'
    },
    intro: {
      ka: 'ზოგადი სტომატოლოგია პირის ღრუს ჯანმრთელობის საფუძველია. დათვალიერება პრობლემის ადრეულ ეტაპზე აღმოჩენაში გვეხმარება, როცა მკურნალობა, როგორც წესი, უფრო მარტივია.',
      en: 'General dentistry is the foundation of oral health. An examination helps find problems early, when treatment is usually simpler.'
    },
    treatments: [
      {
        name: { ka: 'სტომატოლოგიური დათვალიერება', en: 'Dental examination' },
        text: { ka: 'კბილებისა და ღრძილების მდგომარეობის შეფასება და შემდეგი ნაბიჯების განხილვა.', en: 'An assessment of your teeth and gums, and a conversation about next steps.' }
      },
      {
        name: { ka: 'კარიესის მკურნალობა', en: 'Caries treatment' },
        text: { ka: 'დაზიანებული ქსოვილის მოცილება, რათა კარიესი უფრო ღრმად არ გავრცელდეს.', en: 'Removal of decayed tissue so that caries does not spread deeper.' }
      },
      {
        name: { ka: 'დაბჟენა', en: 'Fillings' },
        text: { ka: 'კბილის ფორმისა და ფუნქციის აღდგენა საბჟენი მასალით.', en: 'Filling material restores the shape and function of the tooth.' }
      },
      {
        name: { ka: 'კბილის რესტავრაცია', en: 'Restorative dentistry' },
        text: { ka: 'მოტეხილი, გაცვეთილი ან დაზიანებული კბილის აღდგენა.', en: 'Rebuilding a chipped, worn or damaged tooth.' }
      }
    ]
  },
  {
    slug: 'endodontics',
    icon: ActivityIcon,
    image: 'xrayReview',
    title: { ka: 'ენდოდონტია', en: 'Endodontics' },
    summary: {
      ka: 'ფესვის არხების მკურნალობა კბილის შესანარჩუნებლად.',
      en: 'Root canal treatment that aims to keep the natural tooth.'
    },
    intro: {
      ka: 'ენდოდონტია კბილის შიდა ქსოვილს, პულპას, მკურნალობს. მისი მიზანია ანთებული ან ინფიცირებული კბილის შენარჩუნება, როცა ეს შესაძლებელია.',
      en: 'Endodontics treats the pulp, the soft tissue inside a tooth. The aim is to keep an inflamed or infected tooth whenever that is possible.'
    },
    treatments: [
      {
        name: { ka: 'ფესვის არხის მკურნალობა', en: 'Root canal treatment' },
        text: { ka: 'არხების გაწმენდა, დამუშავება და დახშობა, რის შემდეგაც კბილი აღდგება.', en: 'The canals are cleaned, shaped and sealed, and the tooth is then restored.' }
      }
    ]
  },
  {
    slug: 'orthodontics',
    icon: SmileIcon,
    image: 'aligners',
    title: { ka: 'ორთოდონტია', en: 'Orthodontics' },
    summary: {
      ka: 'ბრეკეტები და გამჭვირვალე ელაინერები კბილების გასასწორებლად.',
      en: 'Braces and clear aligners to straighten teeth.'
    },
    intro: {
      ka: 'ორთოდონტიული მკურნალობა კბილების მდებარეობასა და თანკბილვას ასწორებს. რომელი მეთოდი მოგერგებათ, კონსულტაციაზე, დათვალიერების შემდეგ ირკვევა.',
      en: 'Orthodontic treatment corrects the position of the teeth and the bite. Which method suits you is decided at a consultation, after an examination.'
    },
    treatments: [
      {
        name: { ka: 'ბრეკეტები', en: 'Braces' },
        text: { ka: 'კბილებზე დამაგრებული სისტემა, რომელიც მათ თანდათან ასწორებს.', en: 'A fixed system that gradually moves teeth into position.' }
      },
      {
        name: { ka: 'გამჭვირვალე ელაინერები', en: 'Clear aligners' },
        text: { ka: 'მოსახსნელი გამჭვირვალე კაპები, რომლებიც ეტაპობრივად იცვლება.', en: 'Removable transparent trays, changed in stages.' }
      }
    ]
  },
  {
    slug: 'implantology',
    icon: BoneIcon,
    image: 'implantModel',
    title: { ka: 'იმპლანტოლოგია', en: 'Implantology' },
    summary: {
      ka: 'დაკარგული კბილის ჩანაცვლება იმპლანტით და ძვლის აუგმენტაცია.',
      en: 'Dental implants to replace missing teeth, and bone grafting.'
    },
    intro: {
      ka: 'იმპლანტი კბილის ფესვს ანაცვლებს და გვირგვინის საყრდენად იქცევა. მკურნალობა ეტაპობრივია და მისი დაგეგმვა ინდივიდუალურ შეფასებას მოითხოვს.',
      en: 'An implant takes the place of a tooth root and supports a crown. Treatment happens in stages and is planned around an individual assessment.'
    },
    treatments: [
      {
        name: { ka: 'კბილის იმპლანტაცია', en: 'Dental implants' },
        text: { ka: 'ყბის ძვალში იმპლანტის ჩადგმა, რომელზეც მოგვიანებით გვირგვინი მაგრდება.', en: 'An implant is placed in the jawbone and later fitted with a crown.' }
      },
      {
        name: { ka: 'ძვლის აუგმენტაცია', en: 'Bone grafting' },
        text: { ka: 'ძვლის მოცულობის გაზრდა, როცა იმპლანტისთვის საკმარისი საყრდენი არ არის.', en: 'Adds bone volume where there is not enough to support an implant.' }
      }
    ]
  },
  {
    slug: 'aesthetic-dentistry',
    icon: SparklesIcon,
    image: 'smile',
    title: { ka: 'ესთეტიკური სტომატოლოგია', en: 'Aesthetic dentistry' },
    summary: {
      ka: 'კბილების გათეთრება, ვინირები და ლუმინირები.',
      en: 'Teeth whitening, veneers and Lumineers.'
    },
    intro: {
      ka: 'ესთეტიკური სტომატოლოგია კბილების ფერსა და ფორმაზე მუშაობს. კარგი შედეგი ჯანმრთელი კბილებითა და ღრძილებით იწყება, ამიტომ პირველი ნაბიჯი დათვალიერებაა.',
      en: 'Aesthetic dentistry works with the colour and shape of teeth. Good results start with healthy teeth and gums, so the first step is an examination.'
    },
    treatments: [
      {
        name: { ka: 'კბილების გათეთრება', en: 'Teeth whitening' },
        text: { ka: 'კბილის ბუნებრივი ფერის გაღიავება.', en: 'Lightens the natural shade of the teeth.' }
      },
      {
        name: { ka: 'ვინირები', en: 'Veneers' },
        text: { ka: 'თხელი ფირფიტები, რომლებიც კბილის წინა ზედაპირს ფარავს.', en: 'Thin shells that cover the front surface of a tooth.' }
      },
      {
        name: { ka: 'ლუმინირები', en: 'Lumineers' },
        text: { ka: 'განსაკუთრებით თხელი ვინირების სახეობა.', en: 'A particularly thin type of veneer.' }
      }
    ]
  },
  {
    slug: 'prosthetic-dentistry',
    icon: CrownIcon,
    image: 'prostheticModel',
    title: { ka: 'პროთეზირება', en: 'Prosthetic dentistry' },
    summary: {
      ka: 'გვირგვინები, პროთეზები და კბილების ორთოპედიული აღდგენა.',
      en: 'Crowns, dentures and prosthetic restoration.'
    },
    intro: {
      ka: 'პროთეზირება ძლიერ დაზიანებულ ან დაკარგულ კბილებს აღადგენს, რათა ღეჭვა და საუბარი კვლავ კომფორტული იყოს.',
      en: 'Prosthetic dentistry restores badly damaged or missing teeth, so that chewing and speaking feel comfortable again.'
    },
    treatments: [
      {
        name: { ka: 'გვირგვინები', en: 'Crowns' },
        text: { ka: 'დაზიანებული კბილის მთლიანად დამფარავი კონსტრუქცია.', en: 'A cap that covers the whole of a damaged tooth.' }
      },
      {
        name: { ka: 'მოსახსნელი პროთეზები', en: 'Dentures' },
        text: { ka: 'რამდენიმე ან ყველა დაკარგული კბილის ჩანაცვლება.', en: 'Replace several or all missing teeth.' }
      },
      {
        name: { ka: 'ორთოპედიული აღდგენა', en: 'Prosthetic restoration' },
        text: { ka: 'კბილთა მწკრივის ფორმისა და ფუნქციის აღდგენა ინდივიდუალური გეგმით.', en: 'Restores the form and function of the dental arch to an individual plan.' }
      }
    ]
  },
  {
    slug: 'oral-surgery',
    icon: ScissorsIcon,
    image: 'equipment',
    title: { ka: 'ქირურგიული სტომატოლოგია', en: 'Oral surgery' },
    summary: {
      ka: 'კბილის ამოღება, ქირურგიული მკურნალობა და ლაგამის პლასტიკა.',
      en: 'Tooth extraction, surgical dentistry and frenuloplasty.'
    },
    intro: {
      ka: 'ქირურგიული ჩარევა მაშინ განიხილება, როცა სხვა მკურნალობა საკმარისი არ არის. ექიმი წინასწარ განგიმარტავთ პროცედურის მიმდინარეობასა და შემდგომ მოვლას.',
      en: 'Surgery is considered when other treatment is not enough. Your dentist will explain the procedure and the aftercare beforehand.'
    },
    treatments: [
      {
        name: { ka: 'კბილის ამოღება', en: 'Tooth extraction' },
        text: { ka: 'კბილის მოცილება, როცა მისი შენარჩუნება შეუძლებელია.', en: 'Removal of a tooth that cannot be saved.' }
      },
      {
        name: { ka: 'ქირურგიული სტომატოლოგია', en: 'Surgical dentistry' },
        text: { ka: 'პირის ღრუს ქსოვილებზე ჩატარებული ქირურგიული პროცედურები.', en: 'Surgical procedures on the tissues of the mouth.' }
      },
      {
        name: { ka: 'ლაგამის პლასტიკა', en: 'Frenuloplasty' },
        text: { ka: 'ტუჩის ან ენის ლაგამის კორექცია.', en: 'Correction of the lip or tongue frenulum.' }
      }
    ]
  },
  {
    slug: 'periodontology',
    icon: HeartPulseIcon,
    image: 'treatment',
    title: { ka: 'პაროდონტოლოგია', en: 'Periodontology' },
    summary: {
      ka: 'ღრძილების დაავადებებისა და პაროდონტიტის მკურნალობა.',
      en: 'Treatment of gum disease and periodontitis.'
    },
    intro: {
      ka: 'პაროდონტოლოგია კბილის გარშემო არსებულ ქსოვილებს უვლის. ღრძილების სისხლდენა ან შეშუპება ექიმთან ვიზიტის საკმარისი მიზეზია.',
      en: 'Periodontology looks after the tissues that surround the teeth. Bleeding or swollen gums are reason enough to see a dentist.'
    },
    treatments: [
      {
        name: { ka: 'ღრძილების მკურნალობა', en: 'Gum treatment' },
        text: { ka: 'ანთების გამომწვევი ნადების მოცილება და ღრძილების მოვლა.', en: 'Removes the plaque that causes inflammation and cares for the gums.' }
      },
      {
        name: { ka: 'პაროდონტიტის მკურნალობა', en: 'Periodontitis treatment' },
        text: { ka: 'კბილის საყრდენი ქსოვილების დაავადების კონტროლი და შემდგომი მეთვალყურეობა.', en: 'Controls disease in the tissues supporting the teeth, with follow-up care.' }
      }
    ]
  },
  {
    slug: 'preventive-care',
    icon: ShieldCheckIcon,
    image: 'preventive',
    isFeatured: true,
    title: { ka: 'პრევენცია და ჰიგიენა', en: 'Preventive care' },
    summary: {
      ka: 'პროფესიული ჰიგიენა და კბილების წმენდა ყოველდღიური მოვლის დასამატებლად.',
      en: 'Professional hygiene and dental cleaning to support your daily routine.'
    },
    intro: {
      ka: 'სახლში მოვლას პროფესიული წმენდა ავსებს: ის იმ ნადებს აცილებს, რომელსაც ჯაგრისი ვერ სწვდება. რა სიხშირით დაგჭირდებათ ვიზიტი, ექიმი გირჩევთ.',
      en: 'Professional cleaning complements care at home by removing the build-up a toothbrush cannot reach. Your dentist will advise how often to visit.'
    },
    treatments: [
      {
        name: { ka: 'პირის ღრუს პროფესიული ჰიგიენა', en: 'Professional oral hygiene' },
        text: { ka: 'ქვებისა და ნადების მოცილება და მოვლის რეკომენდაციები.', en: 'Removes tartar and plaque, with advice on care at home.' }
      },
      {
        name: { ka: 'კბილების წმენდა', en: 'Dental cleaning' },
        text: { ka: 'კბილის ზედაპირის გასუფთავება და გაპრიალება.', en: 'Cleans and polishes the surface of the teeth.' }
      }
    ]
  },
  {
    slug: 'additional-treatments',
    icon: ScanLineIcon,
    image: 'imaging',
    title: { ka: 'დამატებითი სერვისები', en: 'Additional treatments' },
    summary: {
      ka: 'რენტგენოგრაფია, სედაცია და ორთოპედიული სტომატოლოგია.',
      en: 'Radiography, sedation and orthopaedic dentistry.'
    },
    intro: {
      ka: 'ეს სერვისები დიაგნოსტიკასა და მკურნალობას ავსებს. საჭიროებას ექიმი თქვენი მდგომარეობის მიხედვით განსაზღვრავს.',
      en: 'These services support diagnosis and treatment. Your dentist decides whether they are needed in your case.'
    },
    treatments: [
      {
        name: { ka: 'რენტგენოგრაფია', en: 'Radiography' },
        text: { ka: 'კბილებისა და ძვლის გამოსახულება დიაგნოსტიკისა და დაგეგმვისთვის.', en: 'Images of the teeth and bone for diagnosis and planning.' }
      },
      {
        name: { ka: 'სედაცია', en: 'Sedation' },
        text: { ka: 'მედიკამენტური მოდუნება პროცედურის დროს, ექიმის შეფასების შემდეგ.', en: 'Medication that helps you relax during a procedure, following a medical assessment.' }
      },
      {
        name: { ka: 'ორთოპედიული სტომატოლოგია', en: 'Orthopaedic dentistry' },
        text: { ka: 'კბილების ფუნქციის აღდგენა ორთოპედიული კონსტრუქციებით.', en: 'Restores the function of the teeth with prosthetic constructions.' }
      }
    ]
  }
]
