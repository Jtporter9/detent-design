# FileDrop

An outlined area to drop files into, with a list of what was picked.

## You provide
- `onFilesChange(files)`: called with the whole list after every change. Uploading is your job; this component only collects files.
- `label` ("Drop files here"), `browseLabel` and `hint`. Put the accepted types and any size limit in the `hint`.
- `accept`: as on a file input (".pdf,.png" or "image/*"). Dropped files are checked against it too.
- `multiple` (true). With `multiple={false}` a new file replaces the old one.
- `defaultFiles`: files already there. Plain `{ name, size }` objects work. `disabled` turns it off.

## Rules
- Files are told apart by name: adding one that is already listed does nothing.
- A file of the wrong type is not added, and a line under the area names it and says what is accepted.
- Do not say "Uploaded" until your server has the file. Show real progress with `Progress`, failures with a Toast.
- Check type and size on the server as well. `accept` is a convenience, not a guard.

## Keyboard
The area is one Tab stop. Space or Enter opens the file picker. Each file has a remove button; after removing one, focus moves to the next file, or back to the area when the list is empty.

## Motion
While files are held over the area its key rises 4px on `--dt-spring-snap` and the area turns `primary-soft`. New rows rise 6px over `--dt-dur-move`; when one is removed the rest glide up on `--dt-spring-glide`. No height is animated, and all of it stops under reduced motion.

## Where the idea came from
The key that rises to meet the file is the physical control idea kept from Uiverse; the closing gap is the spring state change kept from Animate UI. Fields and hints follow shadcn/ui. Written from scratch; no code copied.
