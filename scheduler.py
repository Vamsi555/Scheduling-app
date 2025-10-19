#!/usr/bin/env python3

import random
from collections import Counter

# Core configuration parameters
DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
SHIFT_TYPES = ["morning", "afternoon", "evening"]
MAX_DAYS_PER_EMPLOYEE = 5
MIN_PEOPLE_PER_SHIFT = 2
MAX_PEOPLE_PER_SHIFT = 4

# Employee setup
EMPLOYEES = [
    {"name": "Luke", "preferences": {day: ["morning", "afternoon", "evening"] for day in DAYS_OF_WEEK}},
    {"name": "Veronicah", "preferences": {day: ["afternoon", "morning", "evening"] for day in DAYS_OF_WEEK}},
    {"name": "Brandon", "preferences": {day: ["evening", "morning", "afternoon"] for day in DAYS_OF_WEEK}},
    {"name": "Cynthia", "preferences": {day: ["morning", "afternoon", "evening"] for day in DAYS_OF_WEEK}},
    {"name": "Peter", "preferences": {day: ["afternoon", "evening", "morning"] for day in DAYS_OF_WEEK}},
    {"name": "Ruth", "preferences": {day: ["evening", "afternoon", "morning"] for day in DAYS_OF_WEEK}},
    {"name": "Mohammed", "preferences": {day: ["morning", "evening", "afternoon"] for day in DAYS_OF_WEEK}},
    {"name": "Naomi", "preferences": {day: ["afternoon", "morning", "evening"] for day in DAYS_OF_WEEK}},
    {"name": "Liam", "preferences": {day: ["evening", "morning", "afternoon"] for day in DAYS_OF_WEEK}},
    {"name": "Sofia", "preferences": {day: ["morning", "afternoon", "evening"] for day in DAYS_OF_WEEK}},
]

# Helper Functions
def initialize_schedule():
    """Creates an empty weekly structure for all shifts."""
    return {day: {shift: [] for shift in SHIFT_TYPES} for day in DAYS_OF_WEEK}

def can_work(employee_name, day, assigned_today, work_counter):
    """Checks if an employee can still be assigned that day."""
    if employee_name in assigned_today[day]:
        return False
    if work_counter[employee_name] >= MAX_DAYS_PER_EMPLOYEE:
        return False
    return True

def assign_shifts(employees, rng):
    """Assigns shifts using preferences while respecting constraints."""
    schedule = initialize_schedule()
    assigned_today = {day: set() for day in DAYS_OF_WEEK}
    work_counter = Counter()

    for day in DAYS_OF_WEEK:
        for emp in employees:
            name = emp["name"]
            prefs = emp["preferences"].get(day, SHIFT_TYPES[:])
            if work_counter[name] >= MAX_DAYS_PER_EMPLOYEE:
                continue
            placed = False
            for pref in prefs:
                if can_work(name, day, assigned_today, work_counter) and len(schedule[day][pref]) < MAX_PEOPLE_PER_SHIFT:
                    schedule[day][pref].append(name)
                    assigned_today[day].add(name)
                    work_counter[name] += 1
                    placed = True
                    break
            if not placed:
                for alt_shift in SHIFT_TYPES:
                    if can_work(name, day, assigned_today, work_counter) and len(schedule[day][alt_shift]) < MAX_PEOPLE_PER_SHIFT:
                        schedule[day][alt_shift].append(name)
                        assigned_today[day].add(name)
                        work_counter[name] += 1
                        break
    return schedule, assigned_today, work_counter

def fill_missing_shifts(schedule, assigned_today, work_counter, rng):
    """Ensures at least 2 employees per shift."""
    all_names = [e["name"] for e in EMPLOYEES]
    for day in DAYS_OF_WEEK:
        for shift in SHIFT_TYPES:
            while len(schedule[day][shift]) < MIN_PEOPLE_PER_SHIFT:
                possible = [n for n in all_names if can_work(n, day, assigned_today, work_counter)]
                if not possible:
                    break
                selected = rng.choice(possible)
                schedule[day][shift].append(selected)
                assigned_today[day].add(selected)
                work_counter[selected] += 1

def print_final_schedule(schedule):
    """Prints the final weekly schedule."""
    print("\nFINAL WEEKLY SCHEDULE\n")
    for day in DAYS_OF_WEEK:
        print(f"{day}:")
        for shift in SHIFT_TYPES:
            people = ", ".join(schedule[day][shift]) if schedule[day][shift] else "No one assigned"
            print(f"  {shift.title():<10}: {people}")
        print("")

# Main Program
if __name__ == "__main__":
    rng = random.Random(23)
    schedule, assigned_today, work_counter = assign_shifts(EMPLOYEES, rng)
    fill_missing_shifts(schedule, assigned_today, work_counter, rng)
    print_final_schedule(schedule)
    input("\nPress Enter to exit...")
