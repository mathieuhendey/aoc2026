const operate = (curr: number, press: string, limit = false): number => {
  let res = curr;
  if (Number.isFinite(Number(press))) {
    res = Number(`${res}${press}`);
  } else if (press === "bksp") {
    const strRes = String(res);
    res = Number(strRes.slice(0, -1));
  } else if (press.includes("/")) {
    const divisor = Number(press.slice(1));
    res = Math.floor(res / divisor);
  } else if (press.includes("*")) {
    const multiplicator = Number(press.slice(1));
    res = res * multiplicator;
  } else if (press.includes("->")) {
    const elements = press.split("->");
    const before = elements[0];
    const after = elements[1];
    res = Number(String(res).replaceAll(before, after));
  } else if (press === "oct") {
    res = Number(res.toString(8));
  }

  if (limit) {
    return String(res).length <= 4 ? res : curr;
  }

  return res;
};

const calculate = (
  buttonsString: string,
  maxPresses: number,
  limit: boolean,
): number => {
  const buttons = [...buttonsString.matchAll(/\[(.*?)\]/g)].map((m) => m[1]);
  const set = new Set<number>([0]);
  let layer = [0];

  for (let presses = 0; presses < maxPresses && layer.length > 0; presses++) {
    const nextLayer: number[] = [];
    for (const v of layer) {
      for (const b of buttons) {
        const next = operate(v, b, limit);
        if (!set.has(next)) {
          set.add(next);
          nextLayer.push(next);
        }
      }
    }
    layer = nextLayer;
  }

  return [...set].reduce((sum, n) => sum + n, 0);
};

const input = "[1->9] [5] [/3] [0->1] [oct] [9] [*7] [bksp] [*9]";
console.log(calculate(input, 3, false));
console.log(calculate(input, Infinity, true));
