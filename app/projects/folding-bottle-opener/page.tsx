import CaseStudy, {type Study} from '@/components/case-study';
export const metadata={"title": "Folding Bottle Opener", "description": "A folding lever for opening twist caps."};
const s:Study={
  "title": "Folding Bottle Opener",
  "project": "opener",
  "subheading": "A folding lever for opening twist caps.",
  "number": "04",
  "period": "December 2026",
  "role": "Solo project",
  "hero": 1,
  "heroAlt": "Folding handle and socket assembly",
  "intro": "A folding lever for opening twist caps.",
  "tags": [
    "Autodesk Inventor",
    "3D printing",
    "Tolerancing",
    "Cost analysis"
  ],
  "metrics": [
    {
      "value": "14.08 N",
      "label": "Average applied force",
      "note": "Measured on the original prototype"
    },
    {
      "value": "2 N·m",
      "label": "Opening torque",
      "note": "Test requirement"
    },
    {
      "value": "20 g",
      "label": "Prototype mass",
      "note": "Before the folding redesign"
    }
  ],
  "challenge": "A long handle gives the user more leverage, but takes up more room in a pocket. I wanted to keep that leverage while making the opener easier to carry.",
  "contributions": [
    {
      "title": "Socket design",
      "text": "I modelled a tapered socket with flexible sections and internal ribs to grip the cap."
    },
    {
      "title": "Prototype testing",
      "text": "I tested the printed opener at 2 N·m and compared the force, mass and size with the class results."
    },
    {
      "title": "Manufacturing documentation",
      "text": "I prepared assembly and toleranced part drawings in Inventor and estimated production costs."
    }
  ],
  "steps": [
    {
      "title": "Test the fixed handle",
      "text": "I measured how much force it took to turn the cap and examined how the angle of the applied load affected the reading."
    },
    {
      "title": "Fold the handle for storage",
      "text": "I split the design into a socket head, handle, hinge pin and sliding sleeve. The sleeve slides over the joint to hold the handle open during use."
    }
  ],
  "results": "The original 20 g prototype required 14.08 N on average, about 3.6% below the class average. I developed the folding version in CAD after those tests.",
  "lesson": "The hinge adds a new load path. My next test would check for play in the joint and sleeve movement under repeated torque.",
  "groups": [
    {
      "title": "CAD development",
      "description": "Select a view to enlarge it.",
      "items": [
        {
          "n": 1,
          "title": "Folding handle and socket assembly"
        },
        {
          "n": 2,
          "title": "Exploded view of the folding mechanism"
        },
        {
          "n": 3,
          "title": "Folded configuration"
        },
        {
          "n": 4,
          "title": "Original fixed-handle prototype in CAD"
        }
      ]
    }
  ],
  "other": {
    "href": "/projects/autofetch",
    "title": "AutoFetch"
  }
};
export default function Page(){return <CaseStudy s={s}/>}