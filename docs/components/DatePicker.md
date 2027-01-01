# DatePicker

A button that opens a month to pick one day from, with `Calendar` and `TimeSlots` to use on their own.

## You provide
- `label`, `hint`, `error`, `placeholder`, `name`, `disabled`: as in Select.
- `value` or `defaultValue`, and `onValueChange`. A date is always a string like "2026-03-14", so time zones cannot shift it.
- `min`, `max`, and `isDisabled(date)` for days that are closed or full. `weekStart`: 0 for Sunday, 1 for Monday. `locale`, and `format` as `Intl.DateTimeFormat` options.
- `Calendar` takes the same date props and shows the month on the page.
- `TimeSlots`: `label`, `slots` (a list of strings or `{ value, label?, disabled? }`), `value`, `onValueChange`, `emptyText`.

## Rules
- For days near today. For a birthday or a passport date, use a Field: nobody should page back forty years.
- For booking, show `Calendar` and `TimeSlots` side by side instead of hiding them behind a button.
- Say what is limited in `hint` ("Weekdays, up to the end of June"). Closed days are struck through, not only faded.
- When the day changes, load its slots and clear the picked time.

## Keyboard
Enter or Down opens. Arrows move by a day and a week, Home and End to the ends of the week, Page Up and Page Down by month, with Shift by year. Enter picks, Escape closes. In TimeSlots the arrows move and pick.

## Motion
A new month slides in from the side you are heading on `--dt-spring-glide`. A pressed day squeezes. With reduced motion the month just changes.

## Where the idea came from
The month grid and its keys follow the ARIA date picker pattern. The need came from client booking forms. The grid's behaviour comes from React Aria, which also names the days and months in the reader's language.
