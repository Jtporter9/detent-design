# Screen reader test

Automated checks find about half of accessibility problems. This is the other half, done by ear. It takes about 40 minutes per device. 1.0 waits until the table is full.

Open the live previews: https://claude.ai/artifact/UXGorA7bd2TFd22AuRWbfp, or run `npm run patterns` and open `patterns-site/index.html`.

**Turn it on.** iPhone: Settings, Accessibility, VoiceOver (or ask Siri "turn on VoiceOver"). Swipe right for the next thing, double tap to press. Mac: Command F5, then Control Option with the arrow keys. Windows: install NVDA from nvaccess.org, then use Tab and the arrow keys.

## The script

Words in quotes are the meaning to listen for. The exact wording differs by device.

| Component | Do this | You should hear |
| --- | --- | --- |
| Button | Press "Save changes" | "Saving", then "Saved", without moving |
| Menu | Open "Invoice actions" and go down the rows | Each row's name; "dimmed" on Send again; "checked" on Pinned |
| Menu switch | Press "Dark theme" | The new state, and the menu stays open |
| Select | Open "Payment terms", choose Net 15 | The label, the current value, then "Net 15, selected". Focus returns to the button |
| Combobox | Type "ut" in City | How many results, then the row you are on |
| Combobox, many | Add and remove a service | "added" and "removed" with its name |
| DatePicker | Open Day, move by week, choose one | The full date of each day, and "unavailable" on closed ones |
| Dialog | Open it, then try to reach the page behind | The title first. You cannot leave until it closes. Focus returns to the button |
| Toast | Cause one | It is read without moving you |
| Tabs | Move between tabs | "tab, 2 of 4, selected" |
| Table | Sort by Due | The column and the direction |
| Chat | Send a message | The reply is read when it arrives, with who said it |
| Slider | Move Deposit | The value with its unit |
| Sign-up | Press Create account with both fields empty | The first field and what is wrong with it |
| Checkout | Turn on "Make requests fail" and pay | "You have not been charged" |

## Results

Write the date and "pass", or what went wrong.

| Component | VoiceOver, iPhone | VoiceOver, Mac | NVDA, Windows |
| --- | --- | --- | --- |
| Button | | | |
| Menu | | | |
| Menu switch | | | |
| Select | | | |
| Combobox | | | |
| Combobox, many | | | |
| DatePicker | | | |
| Dialog | | | |
| Toast | | | |
| Tabs | | | |
| Table | | | |
| Chat | | | |
| Slider | | | |
| Sign-up | | | |
| Checkout | | | |
