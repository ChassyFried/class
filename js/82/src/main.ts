

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
`;

interface Employee {
  first: string;
  last: string;
}

function Work(employee: Employee, job: string) {
  console.log(`${employee.first} ${employee.last} is a/an ${job}`);
}

const e1: Employee = {
  first: "John",
  last: "Smith",
}

Work(e1, "Accountant");


function Cook(name: string, food: string) {
  console.log(`${name} cooks ${food}`);

}

Cook("John", "Potatoes");


type Workout = "Jogging" | "Swimming" | "Weight-Lifting";

class Exercise {
  constructor(
    public name: string,
    public workout: Workout
  ) { }
}

const workout1 = new Exercise("John", "Jogging");
console.log(`${workout1.name} likes to work out by ${workout1.workout}`);