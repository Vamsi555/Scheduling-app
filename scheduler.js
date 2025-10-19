const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const SHIFTS = ["morning", "afternoon", "evening"];
const MAX_DAYS = 5;
const MIN_PER_SHIFT = 2;
const MAX_PER_SHIFT = 4;

// Employee preferences setup
const EMPLOYEES = [
  { name: "Luke", prefs: { Monday: ["morning", "afternoon", "evening"], Tuesday: ["afternoon", "morning", "evening"], Wednesday: ["morning", "evening", "afternoon"], Thursday: ["afternoon", "evening", "morning"], Friday: ["evening", "morning", "afternoon"], Saturday: ["morning", "afternoon", "evening"], Sunday: ["morning", "evening", "afternoon"] }},
  { name: "Veronicah", prefs: Object.fromEntries(DAYS.map(d => [d, ["afternoon", "morning", "evening"]])) },
  { name: "Brandon", prefs: Object.fromEntries(DAYS.map(d => [d, ["evening", "morning", "afternoon"]])) },
  { name: "Cynthia", prefs: Object.fromEntries(DAYS.map(d => [d, ["morning", "afternoon", "evening"]])) },
  { name: "Peter", prefs: Object.fromEntries(DAYS.map(d => [d, ["afternoon", "evening", "morning"]])) },
  { name: "Ruth", prefs: Object.fromEntries(DAYS.map(d => [d, ["evening", "afternoon", "morning"]])) },
  { name: "Mohammed", prefs: Object.fromEntries(DAYS.map(d => [d, ["morning", "evening", "afternoon"]])) },
  { name: "Naomi", prefs: Object.fromEntries(DAYS.map(d => [d, ["afternoon", "morning", "evening"]])) },
  { name: "Liam", prefs: Object.fromEntries(DAYS.map(d => [d, ["evening", "morning", "afternoon"]])) },
  { name: "Sofia", prefs: Object.fromEntries(DAYS.map(d => [d, ["morning", "afternoon", "evening"]])) },
];

// Helper functions
// Builds an empty schedule with days and shifts
function createEmptySchedule() {
  const schedule = {};
  for (const day of DAYS) {
    schedule[day] = {};
    for (const shift of SHIFTS) schedule[day][shift] = [];
  }
  return schedule;
}

function canWork(name, day, assigned, worked) {
  return !assigned[day].has(name) && worked[name] < MAX_DAYS;
}

// Core scheduling logic
function assignShifts(employees, rng) {
  const schedule = createEmptySchedule();
  const assigned = Object.fromEntries(DAYS.map(d => [d, new Set()]));
  const worked = Object.fromEntries(employees.map(e => [e.name, 0]));

  for (const day of DAYS) {
    for (const emp of employees) {
      const name = emp.name;
      if (worked[name] >= MAX_DAYS) continue;

      let placed = false;
      for (const pref of emp.prefs[day]) {
        if (canWork(name, day, assigned, worked) && schedule[day][pref].length < MAX_PER_SHIFT) {
          schedule[day][pref].push(name);
          assigned[day].add(name);
          worked[name]++;
          placed = true;
          break;
        }
      }

      // If no preferred shift available, assign to any available one
      if (!placed) {
        for (const shift of SHIFTS) {
          if (canWork(name, day, assigned, worked) && schedule[day][shift].length < MAX_PER_SHIFT) {
            schedule[day][shift].push(name);
            assigned[day].add(name);
            worked[name]++;
            break;
          }
        }
      }
    }
  }
  return { schedule, assigned, worked };
}

// Fill empty shifts (backfilling logic)
function fillMissingShifts(employees, schedule, assigned, worked, rng) {
  const allNames = employees.map(e => e.name);
  for (const day of DAYS) {
    for (const shift of SHIFTS) {
      while (schedule[day][shift].length < MIN_PER_SHIFT) {
        const available = allNames.filter(n => canWork(n, day, assigned, worked));
        if (!available.length) break;
        const randomPick = available[Math.floor(rng() * available.length)];
        schedule[day][shift].push(randomPick);
        assigned[day].add(randomPick);
        worked[randomPick]++;
      }
    }
  }
}

// Printing the final schedule
function printSchedule(schedule) {
  console.log("\nFINAL WEEKLY SCHEDULE (JavaScript Version)\n");
  for (const day of DAYS) {
    console.log(`${day}:`);
    for (const shift of SHIFTS) {
      const names = schedule[day][shift];
      console.log(`  ${shift[0].toUpperCase() + shift.slice(1)}: ${names.length ? names.join(", ") : "No one assigned"}`);
    }
    console.log("");
  }
}

// Main program
function main() {
  const rng = Math.random; // random generator
  const { schedule, assigned, worked } = assignShifts(EMPLOYEES, rng);
  fillMissingShifts(EMPLOYEES, schedule, assigned, worked, rng);
  printSchedule(schedule);
}

main();
