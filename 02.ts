const program =
  "ogogbrrrbgovgrorgbvvgrrgvbbgggrrgvorrvorvvgoggrbbovgrgvobgboooovbvrgoogvbbvgrrrrbovoorgbovrbvvrbvrorbboovbgrggogrbovbgvrrrrobvovvrvgrvvgbgbggggvbgvbrggoorbvrbvrvgrvoggvbggorbbgroborvrovrvvorvrgogvorgobgggoogggvggrorvbgrvrorgggbvvgbrvbbgoorbvrovvorrorboboooggooovvorborggbboobrroobvbbvvorgggrogrorgovbvbvvroborbrboororbvrgoborvgovorrgvvvgororrbrovbbrvvrbrgoggvvrvvbrbrggrrgvvobggrggvgrororoggbvrbororvgvvovvvvvrrrgvovbvrgbgrggvovogbvgvgrbrorbgogrorrgvbggbgrvgbrgggobggrggrrrgvbobvvrgobgvgobbgrgrrbvbovrorbbvbobvvoboogovvgrobbborovogbggobvrvvgrvogooorrbvrgrorrbvgbgvvbrbrrrrvgvbbovvrbborrrbgrgovrggrvovrvrggvoovboovbvvrbvgrgggovvogrborrvogogbooggvrbbrrovgvgrgogrgbbrvrrrovgvobbvrorrgrvrrovvrvvogbgbgvbroovogobgvrgoggggrbrgrbovobvvgvgborvovbvbbbvoroboobgogorrrbvrvgrvgrvvgvogvogvrgvvgrrorvogvgvgrggrrggvrvvvrvggrrborgrogoroorgrborbooggbrvoorobbvboogrvrvbvobogobbvvgorrvgvvogboroovrbogrvovroggbrbbooroovggvvgroorvgrgboogogorobrggvbgvbvoorbbrvrbvrvgvgrbgvbbovbgvggbrogvgbgbrbovorgvggggrgvvvvrrvroovgvvoogorrgoovoroorrrboogvrobvggorvogrggogoovorvvbbvgrvgrbbrovoororrvvbobvgbvgoogogorbbobgvbbb";

const pattern = "roygbv";

const calculateDistance = (program: string, rearrange = false): number => {
  let programToUse = program;
  if (rearrange) {
    const freqMap = new Map<string, number>();

    for (const step of program) {
      const freq = freqMap.get(step) ?? 0;

      freqMap.set(step, freq + 1);
    }

    const sortedPattern = [...freqMap.entries()].sort((a, b) => {
      return pattern.indexOf(b[0]) - pattern.indexOf(a[0]);
    });
    let rearranged = "";

    for (const [s, f] of sortedPattern) {
      if (s === "r") {
        rearranged = s.repeat(f) + rearranged;
      } else {
        rearranged = rearranged + s.repeat(f);
      }
    }

    programToUse = rearranged;
  }
  
  let distance = 0;
  let prev = 0;
  let n = pattern.length;
  for (const step of programToUse) {
    const curr = pattern.indexOf(step);
    let d = (((curr - prev) % n) + n) % n;

    if (d === 0) {
      d = n;
    }

    distance += d;
    prev = curr;
  }

  return distance;
};

console.log(calculateDistance(program, true));
