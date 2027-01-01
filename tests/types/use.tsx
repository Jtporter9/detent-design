// The public types, used the way a project would.
import { Button, Chat, Combobox, LabelRows, Menu, Select, accents, motion, type ButtonProps } from '@pixelpeaklabs/detent';
const props: ButtonProps = { variant: 'primary', size: 'lg' };
// @ts-expect-error there is no such variant
const bad: ButtonProps = { variant: 'shiny' };
export const all = <><Button {...props}>Go</Button><Menu trigger={<Button>Open</Button>} items={[{ id: 'a', label: 'A', control: 'switch', checked: true }]} /><Select options={[{ value: 'a', label: 'A' }]} /><Combobox options={[]} multiple /><Chat messages={[{ id: 1, from: 'them', kind: 'plain', text: 'Hi' }]} /><LabelRows items={[{ label: '9:00', text: 'Start' }]} />{accents[0]}{motion.press.scale}{String(bad)}</>;
