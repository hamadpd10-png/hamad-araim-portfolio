import CaseStudy, {type Study} from '@/components/case-study';
export const metadata={"title": "Line-Drawing Robot", "description": "A tracked robot that draws two separate lines."};
const s:Study={
  "title": "Line-Drawing Robot",
  "project": "robot",
  "subheading": "A tracked robot that draws two separate lines.",
  "number": "03",
  "period": "December 2026",
  "role": "Solo project",
  "hero": 1,
  "heroAlt": "Assembled robot with the marker carriage raised",
  "intro": "A tracked robot that draws two separate lines.",
  "tags": [
    "SOLIDWORKS",
    "Arduino",
    "3D printing",
    "Motor testing",
    "DFMA"
  ],
  "metrics": [
    {
      "value": "100%",
      "label": "Functional test score",
      "note": "All five requirements met"
    },
    {
      "value": "248 g",
      "label": "Prototype mass",
      "note": "13.4% below the class average"
    },
    {
      "value": "178 mm",
      "label": "Maximum dimension",
      "note": "Measured during testing"
    }
  ],
  "challenge": "I needed the robot to move across paper without leaving a mark between strokes. The sequence called for 12 cm of travel, a 25 cm line, a 10 cm gap and a second 10 cm line.",
  "contributions": [
    {
      "title": "Tracked drivetrain",
      "text": "I designed the chassis in SOLIDWORKS and paired a geared DC motor with a belt-driven track on each side."
    },
    {
      "title": "Marker lift",
      "text": "I used a servo and a rack and pinion to turn rotary motion into vertical travel at the marker holder."
    },
    {
      "title": "Motion control",
      "text": "I programmed an Arduino Uno to coordinate the drive motor and marker lift after a button press."
    }
  ],
  "steps": [
    {
      "title": "Size the drive",
      "text": "I measured motor speed under load and compared the available torque with my drivetrain calculations."
    },
    {
      "title": "Test the drawing sequence",
      "text": "I assembled the printed chassis, wired the motor shield and checked the marker contact and unmarked travel on paper."
    }
  ],
  "results": "The robot passed all five functional checks. I also estimated CAD $400.39 per device including parts, materials and labour.",
  "lesson": "Passing the sequence and hitting the target lengths are separate checks. I would measure each stroke and gap over repeated runs to quantify variation.",
  "groups": [
    {
      "title": "Prototype photos",
      "description": "Select a view to enlarge it.",
      "items": [
        {
          "n": 1,
          "title": "Assembled robot with the marker carriage raised"
        },
        {
          "n": 2,
          "title": "Top view of the electronics and motor layout"
        },
        {
          "n": 3,
          "title": "Front view of the rack and pinion"
        },
        {
          "n": 4,
          "title": "Side view of the track and drive gears"
        }
      ]
    }
  ],
  "other": {
    "href": "/projects/folding-bottle-opener",
    "title": "Folding Bottle Opener"
  }
};
export default function Page(){return <CaseStudy s={s}/>}